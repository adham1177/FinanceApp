import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { CompanyProfile } from '../../company';
import { getCompanyProfile } from '../../apis';
import Navbar from '../../Components/Navbar/Navbar';
import Sidebar from '../../Components/Sidebar/Sidebar';
import CompanyDashboard from '../../Components/CompanyDashboard/CompanyDashboard';
import Tile from '../../Components/Tile/Tile';
import Spinner from '../../Components/Spinner/Spinner';
import TenKFinder from '../../Components/TenKFinder/TenKFinder';

interface Props {}

const CompanyPage = (props: Props) => {
    //https://localhost:3000/company/AAPL
    let {ticker} = useParams();
    const [company, setCompany] = useState<CompanyProfile>();

    useEffect(() => {
        const getProfileInit = async () => {
            const result = await getCompanyProfile(ticker!);
            if (typeof result !== 'string' && result?.data) {
                setCompany(result.data[0]);
            } else {
                setCompany(undefined);
            }
        };

        getProfileInit();
    }, []);

  return (
    <>
    {company ? (
        <div>
            <div className="w-full relative flex ct-docs-disable-sidebar-content overflow-x-hidden">

          <Sidebar />
          <CompanyDashboard ticker={ticker!} >
            <Tile title="Company Name" subTitle={company.companyName} />
            <Tile title="Price" subTitle={"$" + company.price.toFixed(2)} />
            <Tile title="Sector" subTitle={company.sector} />
            <Tile title="Actively Trading" subTitle={company.isActivelyTrading.toString()} />
            <TenKFinder ticker={company.symbol}></TenKFinder>
            <p className="bg-white shadow rounded text-medium text-gray-900 p-3 mt-1 m-4">
                {company.description} 
            </p>
          </CompanyDashboard>

        </div>
        </div>
    ) : (
        <Spinner></Spinner>
    )}
    </>
  )
}

export default CompanyPage