import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { CompanyProfile } from '../../company';
import { getCompanyProfile } from '../../apis';
import Navbar from '../../Components/Navbar/Navbar';
import Sidebar from '../../Components/Sidebar/Sidebar';
import CompanyDashboard from '../../Components/CompanyDashboard/CompanyDashboard';
import Tile from '../../Components/Tile/Tile';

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
          <CompanyDashboard >
            <Tile title="Company Name" subTitle={company.companyName} />
          </CompanyDashboard>

        </div>
        </div>
    ) : (
        <h1>Company not found</h1>
    )}
    </>
  )
}

export default CompanyPage