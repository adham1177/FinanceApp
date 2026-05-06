import axios from 'axios';
import { CompanyBalanceSheet, CompanyCashFlow, CompanyIncomeStatement, CompanyKeyMetrics, CompanyProfile, CompanySearch } from './company';

interface SearchResponse{
    data: CompanySearch[];
}
export const searchCompanies = async (query: string) => {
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

