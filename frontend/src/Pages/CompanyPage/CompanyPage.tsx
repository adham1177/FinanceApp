import React, { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom';
import { CompanyProfile } from '../../company';
import { getCompanyProfile } from '../../apis';
import Spinner from '../../Components/Spinner/Spinner';
import StockComment from '../../Components/StockComment/StockComment';
import StockChart from '../../Components/StockChart/StockChart';

interface Props {}

const formatNumber = (num: number | null | undefined): string => {
    if (num == null) return "N/A";
    if (Math.abs(num) >= 1e9) return (num / 1e9).toFixed(2) + "B";
    if (Math.abs(num) >= 1e6) return (num / 1e6).toFixed(2) + "M";
    if (Math.abs(num) >= 1e3) return (num / 1e3).toFixed(1) + "K";
    return num.toFixed(2);
}

const formatPercent = (num: number | null | undefined): string => {
    if (num == null) return "N/A";
    return (num * 100).toFixed(2) + "%";
}

const val = (num: number | null | undefined, decimals: number = 2): string => {
    if (num == null) return "N/A";
    return num.toFixed(decimals);
}

const CompanyPage = (props: Props) => {
    let { ticker } = useParams();
    const navigate = useNavigate();
    const [company, setCompany] = useState<CompanyProfile>();
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getProfileInit = async () => {
            const result = await getCompanyProfile(ticker!);
            if (typeof result !== 'string' && result?.data) {
                setCompany(result.data);
            }
            setLoading(false);
        };
        getProfileInit();
    }, [ticker]);

    if (loading) return (
        <div className="flex justify-center items-center min-h-[60vh]">
            <Spinner />
        </div>
    );

    if (!company) return (
        <div className="max-w-2xl mx-auto text-center py-20">
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Stock not found</h1>
            <p className="text-gray-500 dark:text-gray-400 mb-6">We couldn't find a stock with the symbol "{ticker}"</p>
            <button onClick={() => navigate("/explore")} className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
                Back to Explore
            </button>
        </div>
    );

    const change = company.change ?? 0;
    const changePercent = company.changePercent ?? 0;
    const isPositive = change >= 0;
    const changeColor = isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400";

    return (
        <div className="max-w-6xl mx-auto px-4 py-6">
            <button
                onClick={() => navigate(-1)}
                className="mb-4 text-sm text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-gray-200 flex items-center gap-1"
            >
                &larr; Back
            </button>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mb-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{company.symbol}</h1>
                            {company.isShariahCompliant && (
                                <span className="px-2 py-0.5 text-xs font-medium bg-green-100 dark:bg-green-900 text-green-800 dark:text-green-300 rounded-full">
                                    ☪ Shariah
                                </span>
                            )}
                        </div>
                        <p className="text-lg text-gray-700 dark:text-gray-300">{company.nameEn}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400" dir="rtl">{company.nameAr}</p>
                        <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">{company.sector}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-3xl font-bold text-gray-900 dark:text-white">
                            {val(company.price)} <span className="text-base font-normal text-gray-500 dark:text-gray-400">{company.currency}</span>
                        </p>
                        <p className={`text-lg font-semibold ${changeColor}`}>
                            {isPositive ? "+" : ""}{val(change)} ({val(changePercent)}%)
                            {isPositive ? " ▲" : " ▼"}
                        </p>
                    </div>
                </div>
            </div>

            <StockChart symbol={ticker!} />

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mt-6">
                <h3 className="text-lg font-bold mb-4 border-b dark:border-gray-700 pb-2 text-gray-900 dark:text-white">Price Summary</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <MetricItem label="Previous Close" value={val(company.previousClose)} />
                    <MetricItem label="Day Range" value={`${val(company.dayLow)} - ${val(company.dayHigh)}`} />
                    <MetricItem label="52-Week Low" value={val(company.fiftyTwoWeekLow)} />
                    <MetricItem label="52-Week High" value={val(company.fiftyTwoWeekHigh)} />
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mt-4">
                <h3 className="text-lg font-bold mb-4 border-b dark:border-gray-700 pb-2 text-gray-900 dark:text-white">Key Metrics</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <MetricItem label="Market Cap" value={formatNumber(company.marketCap)} />
                    <MetricItem label="P/E Ratio" value={val(company.peRatio)} />
                    <MetricItem label="P/B Ratio" value={val(company.pbRatio)} />
                    <MetricItem label="EPS" value={val(company.earningsPerShare)} />
                    <MetricItem label="Book Value" value={val(company.bookValue)} />
                    <MetricItem label="Dividend Yield" value={formatPercent(company.dividendYield)} />
                    <MetricItem label="Dividend Rate" value={`${val(company.dividendRate)} ${company.currency}`} />
                    <MetricItem label="Shares Outstanding" value={formatNumber(company.sharesOutstanding)} />
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-6 mt-4">
                <h3 className="text-lg font-bold mb-4 border-b dark:border-gray-700 pb-2 text-gray-900 dark:text-white">Trading Data</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <MetricItem label="Volume" value={formatNumber(company.volume)} />
                    <MetricItem label="Avg Volume (3M)" value={formatNumber(company.avgVolume3Month)} />
                    <MetricItem label="50-Day Avg" value={val(company.fiftyDayAverage)} />
                    <MetricItem label="200-Day Avg" value={val(company.twoHundredDayAverage)} />
                </div>
            </div>

            <div className="mt-6">
                <StockComment stockSymbol={ticker!} />
            </div>
        </div>
    )
}

const MetricItem = ({ label, value }: { label: string; value: string }) => (
    <div>
        <p className="text-xs text-gray-500 dark:text-gray-400 uppercase">{label}</p>
        <p className="font-bold text-gray-900 dark:text-gray-100">{value}</p>
    </div>
);

export default CompanyPage
