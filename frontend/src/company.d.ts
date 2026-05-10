export interface CompanySearch {
  symbol: string;
  nameEn: string;
  nameAr: string;
  sector: string;
  isShariahCompliant: boolean;
  currentPrice: number | null;
  currency: string;
}

export interface CompanyProfile {
  symbol: string;
  nameEn: string;
  nameAr: string;
  sector: string;
  isShariahCompliant: boolean;

  price: number | null;
  previousClose: number | null;
  change: number | null;
  changePercent: number | null;
  dayHigh: number | null;
  dayLow: number | null;

  marketCap: number | null;
  volume: number | null;
  avgVolume3Month: number | null;
  sharesOutstanding: number | null;

  peRatio: number | null;
  pbRatio: number | null;
  earningsPerShare: number | null;
  bookValue: number | null;

  dividendRate: number | null;
  dividendYield: number | null;

  fiftyTwoWeekHigh: number | null;
  fiftyTwoWeekLow: number | null;
  fiftyDayAverage: number | null;
  twoHundredDayAverage: number | null;

  currency: string;
  exchange: string;
}

export interface EgxStockListItem {
  symbol: string;
  nameEn: string;
  nameAr: string;
  sector: string;
  isShariahCompliant: boolean;
}

export interface HistoricalPrice {
  date: string;
  open: number;
  high: number;
  low: number;
  close: number;
  volume: number;
}

export interface PaginatedResponse<T> {
  items: T[];
  totalCount: number;
  pageNumber: number;
  pageSize: number;
  totalPages: number;
}
