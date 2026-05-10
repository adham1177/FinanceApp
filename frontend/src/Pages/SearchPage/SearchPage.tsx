import React, { useState, ChangeEvent, SyntheticEvent, useEffect } from 'react'
import Navbar from '../../Components/Navbar/Navbar';
import Search from '../../Components/Search/Search';
import ListPortfolio from '../../Components/Portfolio/ListPortfolio/ListPortfolio';
import CardList from '../../Components/CardList/CardList';
import { CompanySearch } from '../../company';
import { searchCompanies } from '../../apis';
import { PortfolioGet } from '../../Models/Portfolio';
import { portfolioAddAPI, portfolioDeleteAPI, portfolioGetAPI } from '../../Services/PortfolioService';
import { toast } from 'react-toastify';

interface Props {}


const SearchPage = (props: Props) => {
    const [search, setSearch] = useState<string>("");
 const [portolioValues, setPortfolioValues] = useState<PortfolioGet[]>([]);
 const [searchResult, setSearchResult] = useState<CompanySearch[]>([]);
 const [serverError, setServerError] = useState<string>("");

  const handleSearchChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        setSearch(e.target.value);
        console.log(e);
    }

  useEffect(() => {
    getPorfolio();
  }, [])


  const getPorfolio = () => {
    portfolioGetAPI()
    .then((res) => {
      if (res?.data) {
        setPortfolioValues(res?.data);
      }
    }).catch((e) => {
      toast.warning("Could not get portfolio values!")
    })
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
    portfolioAddAPI(e.target[0].value)
    .then((res) => {
      if (res?.status === 201){
        toast.success("Stock added to portfolio!")
        getPorfolio();
      }
    }).catch((e) => {
      toast.warning("Could not crate portfolio item")
    })
  }
  const onPortfolioDelete = (e: any) => {
      e.preventDefault();
      portfolioDeleteAPI(e.target[0].value)
      .then((res) => {
        if (res?.status === 200){
          toast.success("Stock deleted from portfolio!");
          getPorfolio();
        }
      })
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