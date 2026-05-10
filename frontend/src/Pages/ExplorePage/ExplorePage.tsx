import React, { useEffect, useState, SyntheticEvent, ChangeEvent } from 'react';
import { Link } from 'react-router-dom';
import { EgxStockListItem, CompanySearch } from '../../company';
import { getStockList, getSectors, searchCompanies } from '../../apis';
import { portfolioAddAPI, portfolioDeleteAPI, portfolioGetAPI } from '../../Services/PortfolioService';
import { PortfolioGet } from '../../Models/Portfolio';
import { useAuth } from '../../Context/useAuth';
import { toast } from 'react-toastify';
import Spinner from '../../Components/Spinner/Spinner';
import ListPortfolio from '../../Components/Portfolio/ListPortfolio/ListPortfolio';

const ExplorePage = () => {
    const { isLoggedIn } = useAuth();
    const [stocks, setStocks] = useState<EgxStockListItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [totalCount, setTotalCount] = useState(0);
    const [sectors, setSectors] = useState<string[]>([]);

    const [selectedSector, setSelectedSector] = useState<string>("");
    const [shariahOnly, setShariahOnly] = useState(false);
    const [stockType, setStockType] = useState<string>("");

    const [search, setSearch] = useState("");
    const [searchResults, setSearchResults] = useState<CompanySearch[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    const [portfolioValues, setPortfolioValues] = useState<PortfolioGet[]>([]);
    const [portfolioSymbols, setPortfolioSymbols] = useState<Set<string>>(new Set());

    const pageSize = 12;

    useEffect(() => {
        getSectors().then((res) => {
            if (typeof res !== 'string' && res?.data) {
                setSectors(res.data);
            }
        });
    }, []);

    useEffect(() => {
        if (isLoggedIn()) getPortfolio();
    // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    useEffect(() => {
        if (isSearching) return;
        setLoading(true);
        getStockList(page, pageSize, shariahOnly || undefined, selectedSector || undefined, stockType || undefined)
            .then((res) => {
                if (typeof res !== 'string' && res?.data) {
                    setStocks(res.data.items);
                    setTotalPages(res.data.totalPages);
                    setTotalCount(res.data.totalCount);
                }
                setLoading(false);
            });
    }, [page, selectedSector, shariahOnly, stockType, isSearching]);

    const getPortfolio = () => {
        portfolioGetAPI().then((res) => {
            if (res?.data) {
                setPortfolioValues(res.data);
                setPortfolioSymbols(new Set(res.data.map(p => p.symbol.toUpperCase())));
            }
        }).catch(() => {
            toast.warning("Could not get portfolio values!");
        });
    };

    const onPortfolioCreate = (e: any) => {
        e.preventDefault();
        const symbol = e.target[0].value;
        portfolioAddAPI(symbol).then((res) => {
            if (res?.status === 201) {
                toast.success("Stock added to portfolio!");
                getPortfolio();
            }
        }).catch(() => {
            toast.warning("Could not add to portfolio");
        });
    };

    const onPortfolioDelete = (e: any) => {
        e.preventDefault();
        portfolioDeleteAPI(e.target[0].value).then((res) => {
            if (res?.status === 200) {
                toast.success("Stock removed from portfolio!");
                getPortfolio();
            }
        });
    };

    const handleSearch = async (e: SyntheticEvent) => {
        e.preventDefault();
        if (!search.trim()) {
            setIsSearching(false);
            setSearchResults([]);
            return;
        }
        setLoading(true);
        const result = await searchCompanies(search);
        if (typeof result !== 'string' && result?.data) {
            setSearchResults(result.data);
            setIsSearching(true);
        }
        setLoading(false);
    };

    const clearSearch = () => {
        setSearch("");
        setIsSearching(false);
        setSearchResults([]);
    };

    const onSectorChange = (value: string) => { setSelectedSector(value); setPage(1); };
    const onShariahChange = (value: boolean) => { setShariahOnly(value); setPage(1); };
    const onStockTypeChange = (value: string) => { setStockType(value); setPage(1); };
    const isInPortfolio = (symbol: string) => portfolioSymbols.has(symbol.toUpperCase());

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {isLoggedIn() && portfolioValues.length > 0 && (
                <ListPortfolio portfolioValues={portfolioValues} onPortfolioDelete={onPortfolioDelete} />
            )}

            <div className="mb-6">
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Explore EGX</h1>
                <p className="text-gray-500 dark:text-gray-400 mt-1">Browse and search all stocks and equity funds on the Egyptian Exchange</p>
            </div>

            <form onSubmit={handleSearch} className="mb-6">
                <div className="flex gap-2">
                    <input
                        className="flex-1 p-3 border-2 border-gray-200 dark:border-gray-700 rounded-lg bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100 placeholder-gray-400 dark:placeholder-gray-500 focus:outline-none focus:border-blue-500"
                        placeholder="Search by name, symbol, or Arabic name..."
                        value={search}
                        onChange={(e: ChangeEvent<HTMLInputElement>) => setSearch(e.target.value)}
                    />
                    <button type="submit" className="px-6 py-3 font-bold text-white bg-blue-600 rounded-lg hover:bg-blue-700">
                        Search
                    </button>
                    {isSearching && (
                        <button type="button" onClick={clearSearch} className="px-4 py-3 font-medium text-gray-600 dark:text-gray-300 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600">
                            Clear
                        </button>
                    )}
                </div>
            </form>

            {!isSearching && (
                <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 mb-6">
                    <div className="flex flex-wrap gap-4 items-center">
                        <div className="flex flex-col">
                            <label className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-1">Sector</label>
                            <select value={selectedSector} onChange={(e) => onSectorChange(e.target.value)} className="border dark:border-gray-600 rounded px-3 py-2 text-sm min-w-[180px] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                                <option value="">All Sectors</option>
                                {sectors.map(s => <option key={s} value={s}>{s}</option>)}
                            </select>
                        </div>
                        <div className="flex flex-col">
                            <label className="text-xs text-gray-500 dark:text-gray-400 uppercase mb-1">Type</label>
                            <select value={stockType} onChange={(e) => onStockTypeChange(e.target.value)} className="border dark:border-gray-600 rounded px-3 py-2 text-sm min-w-[140px] bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100">
                                <option value="">All Types</option>
                                <option value="Stock">Stocks</option>
                                <option value="Fund">Equity Funds</option>
                            </select>
                        </div>
                        <div className="flex items-end">
                            <label className="flex items-center gap-2 cursor-pointer py-2">
                                <input type="checkbox" checked={shariahOnly} onChange={(e) => onShariahChange(e.target.checked)} className="w-4 h-4" />
                                <span className="text-sm font-medium dark:text-gray-300">Shariah Compliant Only ☪</span>
                            </label>
                        </div>
                        <div className="ml-auto text-sm text-gray-500 dark:text-gray-400">{totalCount} results</div>
                    </div>
                </div>
            )}

            {loading ? (
                <div className="flex justify-center py-20"><Spinner /></div>
            ) : isSearching ? (
                searchResults.length === 0 ? (
                    <div className="text-center py-20 text-gray-500 dark:text-gray-400">No results found for "{search}"</div>
                ) : (
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                        {searchResults.map((stock) => (
                            <StockCard key={stock.symbol} symbol={stock.symbol} nameEn={stock.nameEn} nameAr={stock.nameAr} sector={stock.sector} isShariahCompliant={stock.isShariahCompliant} inPortfolio={isInPortfolio(stock.symbol)} onAdd={onPortfolioCreate} showAdd={isLoggedIn()} />
                        ))}
                    </div>
                )
            ) : stocks.length === 0 ? (
                <div className="text-center py-20 text-gray-500 dark:text-gray-400">No stocks found matching your filters.</div>
            ) : (
                <>
                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
                        {stocks.map((stock) => (
                            <StockCard key={stock.symbol} symbol={stock.symbol} nameEn={stock.nameEn} nameAr={stock.nameAr} sector={stock.sector} isShariahCompliant={stock.isShariahCompliant} inPortfolio={isInPortfolio(stock.symbol)} onAdd={onPortfolioCreate} showAdd={isLoggedIn()} />
                        ))}
                    </div>
                    <div className="flex items-center justify-center gap-2">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1} className="px-4 py-2 text-sm font-medium rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed dark:text-gray-300">Previous</button>
                        {generatePageNumbers(page, totalPages).map((p, i) => (
                            p === -1 ? (
                                <span key={`ellipsis-${i}`} className="px-2 text-gray-400">...</span>
                            ) : (
                                <button key={p} onClick={() => setPage(p)} className={`px-3 py-2 text-sm font-medium rounded ${page === p ? 'bg-blue-600 text-white' : 'bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 dark:text-gray-300'}`}>{p}</button>
                            )
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages} className="px-4 py-2 text-sm font-medium rounded bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 disabled:opacity-50 disabled:cursor-not-allowed dark:text-gray-300">Next</button>
                    </div>
                </>
            )}
        </div>
    );
};

interface StockCardProps {
    symbol: string; nameEn: string; nameAr: string; sector: string; isShariahCompliant: boolean; inPortfolio: boolean; onAdd: (e: SyntheticEvent) => void; showAdd: boolean;
}

const StockCard = ({ symbol, nameEn, nameAr, sector, isShariahCompliant, inPortfolio, onAdd, showAdd }: StockCardProps) => {
    return (
        <div className="bg-white dark:bg-gray-800 shadow rounded-lg p-4 border border-gray-100 dark:border-gray-700 flex flex-col justify-between">
            <Link to={`/company/${symbol}`} className="hover:opacity-80">
                <div className="flex items-center justify-between mb-2">
                    <span className="font-bold text-blue-700 dark:text-blue-400">{symbol}</span>
                    {isShariahCompliant && <span className="text-green-700 dark:text-green-400 text-sm">☪</span>}
                </div>
                <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">{nameEn}</p>
                <p className="text-sm text-gray-500 dark:text-gray-400 truncate" dir="rtl">{nameAr}</p>
                <p className="text-xs text-gray-400 dark:text-gray-500 mt-2">{sector}</p>
            </Link>
            {showAdd && (
                <div className="mt-3 pt-3 border-t dark:border-gray-700">
                    {inPortfolio ? (
                        <span className="text-xs text-green-600 dark:text-green-400 font-medium">✓ In Portfolio</span>
                    ) : (
                        <form onSubmit={onAdd}>
                            <input readOnly hidden value={symbol} />
                            <button type="submit" className="w-full text-sm py-1.5 px-3 text-white bg-blue-600 rounded hover:bg-blue-700">+ Add to Portfolio</button>
                        </form>
                    )}
                </div>
            )}
        </div>
    );
};

function generatePageNumbers(current: number, total: number): number[] {
    if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
    const pages: number[] = [1];
    if (current > 3) pages.push(-1);
    for (let i = Math.max(2, current - 1); i <= Math.min(total - 1, current + 1); i++) pages.push(i);
    if (current < total - 2) pages.push(-1);
    pages.push(total);
    return pages;
}

export default ExplorePage;
