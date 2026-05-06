import React, { useEffect, useState } from 'react'
import { CompanyTenK } from '../../company';
import { getTenK } from '../../apis';
import TenKFinderItem from '../TenKFinderItem/TenKFinderItem';
import Spinner from '../Spinner/Spinner';

interface Props {
    ticker: string;
}

const TenKFinder = ({ticker}: Props) => {
    const [companyData, setCompanyData] = useState<CompanyTenK[]>();
    useEffect(()=>{
        const getTenKData = async()=>{
            const result = await getTenK(ticker);
            if (typeof result === 'string') {
                setCompanyData([]);
            } else {
                setCompanyData(result.data);
            }
        }
        getTenKData();
    }, [])
  return (
    <div className="inline-flex rounded-md shadow-sm m-4 space-x-4">
        {companyData ? companyData?.slice(0, 5).map((tenK) => {
            return <TenKFinderItem key={tenK.fillingDate} tenK={tenK} ></TenKFinderItem>
        }) : (<Spinner></Spinner>)}
        </div>
  )
}

export default TenKFinder