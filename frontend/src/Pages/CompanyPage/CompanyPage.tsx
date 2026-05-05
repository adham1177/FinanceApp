import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom';
import { CompanyProfile } from '../../company';
import { getCompanyProfile } from '../../apis';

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
            <h1>{company.companyName}</h1>
        </div>
    ) : (
        <h1>Company not found</h1>
    )}
    </>
  )
}

export default CompanyPage