import axios from 'axios';
import { CompanyProfile, CompanySearch, EgxStockListItem, HistoricalPrice, PaginatedResponse } from './company';
import { API_URL } from './config';

const API_BASE = `${API_URL}/egx`;

export const searchCompanies = async (query: string) => {
    try {
        const data = await axios.get<CompanySearch[]>(`${API_BASE}/search?q=${query}`);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return error.message;
        }
        return 'An unexpected error occurred';
    }
}

export const getStockList = async (
    page: number = 1,
    pageSize: number = 12,
    shariahOnly?: boolean,
    sector?: string,
    stockType?: string
) => {
    try {
        let url = `${API_BASE}/stocks?pageNumber=${page}&pageSize=${pageSize}`;
        if (shariahOnly) url += `&shariahOnly=true`;
        if (sector) url += `&sector=${encodeURIComponent(sector)}`;
        if (stockType) url += `&stockType=${encodeURIComponent(stockType)}`;
        const data = await axios.get<PaginatedResponse<EgxStockListItem>>(url);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return error.message;
        }
        return 'An unexpected error occurred';
    }
}

export const getSectors = async () => {
    try {
        const data = await axios.get<string[]>(`${API_BASE}/sectors`);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return error.message;
        }
        return 'An unexpected error occurred';
    }
}

export const getCompanyProfile = async (symbol: string) => {
    try {
        const data = await axios.get<CompanyProfile>(`${API_BASE}/stocks/${symbol}/profile`);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return error.message;
        }
        return 'An unexpected error occurred';
    }
}

export const getHistoricalPrices = async (symbol: string, range: string = "1mo", interval: string = "1d") => {
    try {
        const data = await axios.get<HistoricalPrice[]>(`${API_BASE}/stocks/${symbol}/historical?range=${range}&interval=${interval}`);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return error.message;
        }
        return 'An unexpected error occurred';
    }
}

export const getBatchQuotes = async (symbols: string[]) => {
    try {
        const data = await axios.post<CompanyProfile[]>(`${API_BASE}/stocks/batch-quotes`, symbols);
        return data;
    } catch (error) {
        if (axios.isAxiosError(error)) {
            return error.message;
        }
        return 'An unexpected error occurred';
    }
}
