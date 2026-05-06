import axios from 'axios';
import { CompanyBalanceSheet, CompanyCashFlow, CompanyIncomeStatement, CompanyKeyMetrics, CompanyProfile, CompanySearch, CompanyTenK } from './company';
import { mockSearchResults, mockProfiles, mockKeyMetrics, mockIncomeStatements, mockBalanceSheets, mockCashFlows, mockTenK } from './mockData';

// ┌─────────────────────────────────────────────────────────┐
// │  Toggle this to switch between mock and real API data   │
// │  Set to false when you want to test with real API       │
// └─────────────────────────────────────────────────────────┘
const USE_MOCK = true;

interface SearchResponse{
    data: CompanySearch[];
}

export const searchCompanies = async (query: string) => {
    if (USE_MOCK) {
        const filtered = mockSearchResults.filter(
            (c) => c.symbol.toLowerCase().includes(query.toLowerCase()) ||
                   c.name.toLowerCase().includes(query.toLowerCase())
        );
        return { data: filtered };
    }
    try {
        const data = await axios.get<SearchResponse>(`https://financialmodelingprep.com/stable/search-symbol?query=${query}&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }
}


export const getCompanyProfile = async (query: string) => {
    if (USE_MOCK) {
        const profile = mockProfiles[query.toUpperCase()] || mockProfiles["TSLA"];
        return { data: profile };
    }
    try {
        const data = await axios.get<CompanyProfile[]>(`https://financialmodelingprep.com/stable/profile?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }


}

export const getKeyMetrics = async (query: string) => {
    if (USE_MOCK) {
        return { data: mockKeyMetrics };
    }
    try {
        const data = await axios.get<CompanyKeyMetrics[]>(`https://financialmodelingprep.com/stable/ratios-ttm?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }


}


export const getIncomeStatement = async (query: string) => {
    if (USE_MOCK) {
        return { data: mockIncomeStatements };
    }
    try {
        const data = await axios.get<CompanyIncomeStatement[]>(`https://financialmodelingprep.com/stable/income-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }


}

export const getBalanceSheet = async (query: string) => {
    if (USE_MOCK) {
        return { data: mockBalanceSheets };
    }
    try {
        const data = await axios.get<CompanyBalanceSheet[]>(`https://financialmodelingprep.com/stable/balance-sheet-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }


}

export const getCashFlowStatement = async (query: string) => {
    if (USE_MOCK) {
        return { data: mockCashFlows };
    }
    try {
        const data = await axios.get<CompanyCashFlow[]>(`https://financialmodelingprep.com/stable/cash-flow-statement?symbol=${query}&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }


}


export const getTenK = async (query: string) => {
    if (USE_MOCK) {
        return { data: mockTenK };
    }
    try {
        const data = await axios.get<CompanyTenK[]>(`https://financialmodelingprep.com/stable/sec-filings-search/symbol?symbol=${query}&to=2026-05-05&apikey=${process.env.REACT_APP_API_KEY}`);
        return data;
    } catch (error) {
        if (axios.AxiosError.isError(error)) {
            console.error('Axios error:', error.message);
            return error.message;
        }
        else {
            console.error('Unexpected error:', error);
            return 'An unexpected error occurred';
        }
    }


}
