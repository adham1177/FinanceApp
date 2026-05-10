import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { HistoricalPrice } from '../../company';
import { getHistoricalPrices } from '../../apis';
import { useTheme } from '../../Context/useTheme';
import Spinner from '../Spinner/Spinner';

interface Props {
    symbol: string;
}

const RANGES = [
    { label: "1W", range: "5d", interval: "1h" },
    { label: "1M", range: "1mo", interval: "1d" },
    { label: "3M", range: "3mo", interval: "1d" },
    { label: "6M", range: "6mo", interval: "1wk" },
    { label: "1Y", range: "1y", interval: "1wk" },
    { label: "5Y", range: "5y", interval: "1mo" },
];

const StockChart = ({ symbol }: Props) => {
    const { theme } = useTheme();
    const [data, setData] = useState<HistoricalPrice[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeRange, setActiveRange] = useState("1mo");

    const fetchData = async (range: string, interval: string) => {
        setLoading(true);
        const result = await getHistoricalPrices(symbol, range, interval);
        if (typeof result !== 'string' && result?.data) {
            setData(result.data);
        }
        setLoading(false);
    };

    useEffect(() => {
        const selected = RANGES.find(r => r.range === activeRange) || RANGES[1];
        fetchData(selected.range, selected.interval);
    }, [symbol, activeRange]);

    const formatDate = (dateStr: string) => {
        const date = new Date(dateStr);
        if (activeRange === "5d") return date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
        if (activeRange === "1mo" || activeRange === "3mo") return date.toLocaleDateString([], { month: 'short', day: 'numeric' });
        return date.toLocaleDateString([], { month: 'short', year: '2-digit' });
    };

    const priceChange = data.length >= 2 ? data[data.length - 1].close - data[0].close : 0;
    const isPositive = priceChange >= 0;
    const isDark = theme === "dark";
    const gridColor = isDark ? "#374151" : "#f0f0f0";
    const tickColor = isDark ? "#9ca3af" : "#6b7280";

    return (
        <div className="w-full mt-6">
            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">Price History</h3>
                    <div className="flex gap-1">
                        {RANGES.map(r => (
                            <button
                                key={r.range}
                                onClick={() => setActiveRange(r.range)}
                                className={`px-3 py-1 text-xs font-medium rounded ${
                                    activeRange === r.range
                                        ? 'bg-blue-600 text-white'
                                        : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                                }`}
                            >
                                {r.label}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="h-64 flex items-center justify-center"><Spinner /></div>
                ) : data.length === 0 ? (
                    <div className="h-64 flex items-center justify-center text-gray-500 dark:text-gray-400">No data available</div>
                ) : (
                    <ResponsiveContainer width="100%" height={300}>
                        <AreaChart data={data} margin={{ top: 5, right: 20, left: 10, bottom: 5 }}>
                            <defs>
                                <linearGradient id="colorPrice" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0.3} />
                                    <stop offset="95%" stopColor={isPositive ? "#10b981" : "#ef4444"} stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
                            <XAxis dataKey="date" tickFormatter={formatDate} tick={{ fontSize: 11, fill: tickColor }} interval="preserveStartEnd" />
                            <YAxis domain={['auto', 'auto']} tick={{ fontSize: 11, fill: tickColor }} tickFormatter={(v) => v.toFixed(1)} />
                            <Tooltip
                                labelFormatter={(label) => new Date(label).toLocaleDateString()}
                                formatter={(value: number) => [value.toFixed(2) + " EGP", "Price"]}
                                contentStyle={{ backgroundColor: isDark ? "#1f2937" : "#fff", border: `1px solid ${isDark ? "#374151" : "#e5e7eb"}`, borderRadius: "8px", color: isDark ? "#f3f4f6" : "#111827" }}
                                labelStyle={{ color: isDark ? "#9ca3af" : "#6b7280" }}
                            />
                            <Area type="monotone" dataKey="close" stroke={isPositive ? "#10b981" : "#ef4444"} strokeWidth={2} fill="url(#colorPrice)" />
                        </AreaChart>
                    </ResponsiveContainer>
                )}
            </div>
        </div>
    );
};

export default StockChart;
