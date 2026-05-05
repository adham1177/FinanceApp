import axios from 'axios';
import { CompanyProfile, CompanySearch } from './company';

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