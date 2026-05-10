import React, { SyntheticEvent, useEffect, useState } from "react";
import CardPortfolio from "../CardPortfolio/CardPortfolio";
import { PortfolioGet } from "../../../Models/Portfolio";
import { CompanyProfile } from "../../../company";
import { getBatchQuotes } from "../../../apis";

interface Props {
  portfolioValues: PortfolioGet[];
  onPortfolioDelete: (e: SyntheticEvent) => void;
}

const ListPortfolio = ({ portfolioValues, onPortfolioDelete }: Props) => {
  const [quotes, setQuotes] = useState<Map<string, CompanyProfile>>(new Map());

  useEffect(() => {
    if (portfolioValues.length === 0) return;
    const symbols = portfolioValues.map(p => p.symbol);
    getBatchQuotes(symbols).then((res) => {
      if (typeof res !== 'string' && res?.data) {
        const map = new Map<string, CompanyProfile>();
        res.data.forEach(q => map.set(q.symbol.toUpperCase(), q));
        setQuotes(map);
      }
    });
  }, [portfolioValues]);

  return (
    <section id="portfolio" className="mb-8">
      <h2 className="mb-3 mt-3 text-3xl font-semibold text-center md:text-4xl text-gray-900 dark:text-white">
        My Portfolio
      </h2>
      <div className="relative flex flex-col items-center max-w-5xl mx-auto space-y-4 px-4 mb-5 md:px-6 md:space-y-0 md:space-x-4 md:flex-row md:flex-wrap md:justify-center">
        {portfolioValues.length > 0 ? (
          portfolioValues.map((portfolioValue) => (
            <CardPortfolio
              key={portfolioValue.symbol}
              portfolioValue={portfolioValue}
              quote={quotes.get(portfolioValue.symbol.toUpperCase())}
              onPortfolioDelete={onPortfolioDelete}
            />
          ))
        ) : (
          <h3 className="mb-3 mt-3 text-xl font-semibold text-center text-gray-500 dark:text-gray-400">
            Your portfolio is empty.
          </h3>
        )}
      </div>
    </section>
  );
};

export default ListPortfolio;
