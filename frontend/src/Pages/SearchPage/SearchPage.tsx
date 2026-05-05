import React, { useState, ChangeEvent, SyntheticEvent } from 'react'
import Navbar from '../../Components/Navbar/Navbar';
import Search from '../../Components/Search/Search';
import ListPortfolio from '../../Components/Portfolio/ListPortfolio/ListPortfolio';
import CardList from '../../Components/CardList/CardList';
import { CompanySearch } from '../../company';
import { searchCompanies } from '../../apis';

interface Props {}


const SearchPage = (props: Props) => {
    const [search, setSearch] = useState<string>("");
 const [portolioValues, setPortfolioValues] = useState<string[]>([]);
 const [searchResult, setSearchResult] = useState<CompanySearch[]>([]);
 const [serverError, setServerError] = useState<string>("");

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        setSearch(e.target.value);
        console.log(e);
    }

  const onSearchSubmit = async (e: SyntheticEvent) => {
        e.preventDefault();
        const result = await searchCompanies(search);
        if (typeof result === 'string') {
            console.error('Error:', result);
            setServerError(result);
        }
        else if (Array.isArray(result.data)) {
            setSearchResult(result.data);
            setServerError("");
        }

        console.log(searchResult);
    } 

  const onPortfolioCreate = (e: any) => {
    e.preventDefault();
    const exists = portolioValues.find((value) => value === e.target[0].value);
    if (!exists) {
      const updatedPortfolio = [...portolioValues, e.target[0].value];
      setPortfolioValues(updatedPortfolio);
    }
  }
  const onPortfolioDelete = (e: any) => {
      e.preventDefault();
      const updatedPortfolio = portolioValues.filter((value) => value !== e.target[0].value);
      setPortfolioValues(updatedPortfolio);
    }
  return (
    <div className="App">
      <Search onSearchSubmit={onSearchSubmit} handleSearchChange={handleSearchChange} search={search} />
      <ListPortfolio portfolioValues={portolioValues} onPortfolioDelete={onPortfolioDelete} />
      {serverError && <h1>{serverError}</h1>}
      <CardList searchResults={searchResult} onPortfolioCreate={onPortfolioCreate} />
    </div>
  )
}

export default SearchPage