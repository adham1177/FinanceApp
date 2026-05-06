import React, { useEffect } from 'react'
import { CompanyKeyMetrics } from '../../company';
import { useOutletContext } from 'react-router-dom';
import { getKeyMetrics } from '../../apis';
import RatioList from '../RatioList/RatioList';
import Spinner from '../Spinner/Spinner';

type Props = {}

const tableConfig = [
  {
    label: "Enterprise Value",
    render: (company: CompanyKeyMetrics) => company.enterpriseValueTTM,
    subTitle: "Total value of a company including debt and equity",
  },
  {
    label: "Current Ratio",
    render: (company: CompanyKeyMetrics) => company.currentRatioTTM,
    subTitle: "Measures the companies ability to pay short term debt obligations",
  },
  {
    label: "Net Profit Margin",
    render: (company: CompanyKeyMetrics) => company.netProfitMarginTTM,
    subTitle: "Percentage of revenue that remains as profit after all expenses",
  },
  {
    label: "Asset Turnover",
    render: (company: CompanyKeyMetrics) => company.assetTurnoverTTM,
    subTitle: "Measures how effectively a company uses its assets to generate revenue",
  },
  {
    label: "Free Cashflow Per Share",
    render: (company: CompanyKeyMetrics) => company.freeCashFlowPerShareTTM,
    subTitle: "Free cash flow available per individual share",
  },
  {
    label: "Book Value Per Share",
    render: (company: CompanyKeyMetrics) => company.bookValuePerShareTTM,
    subTitle: "Book value per share indicates a firm's net asset value (total assets - total liabilities) on per share basis",
  },
  {
    label: "Dividend Yield",
    render: (company: CompanyKeyMetrics) => company.dividendYieldTTM,
    subTitle: "Shows how much a company pays each year relative to stock price",
  },
  {
    label: "Capex Per Share",
    render: (company: CompanyKeyMetrics) => company.capexPerShareTTM,
    subTitle: "Capex is used by a company to aquire, upgrade, and maintain physical assets",
  },
  {
    label: "Price To Book Ratio",
    render: (company: CompanyKeyMetrics) => company.priceToBookRatioTTM,
    subTitle: "Compares a company's market value to its book value",
  },
  {
    label: "PE Ratio",
    render: (company: CompanyKeyMetrics) => company.priceToEarningsRatioTTM,
    subTitle: "Ratio of company's share price to its earnings per share",
  },
];

const CopmanyProfile = (props: Props) => {
    const ticker = useOutletContext<string>();
    const [companyData, setCompanyData] = React.useState<CompanyKeyMetrics>();
    useEffect(() => {
        const getCompanyKeyMetrics = async () => {
            const value = await getKeyMetrics(ticker);
            if (typeof value !== 'string') {
                setCompanyData(value.data[0]);
            }
        };
        getCompanyKeyMetrics();
    }, []);

  return (
    <>
    {companyData ? (
        <RatioList data={companyData} config={tableConfig}></RatioList>
    ) : (
        <Spinner></Spinner>
    )}
    </>
  )
}

export default CopmanyProfile