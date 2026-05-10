import React, { SyntheticEvent } from "react";
import DeletePortfolio from "../DeletePortfolio/DeletePortfolio";
import { Link } from "react-router";
import { PortfolioGet } from "../../../Models/Portfolio";
import { CompanyProfile } from "../../../company";

interface Props {
  portfolioValue: PortfolioGet;
  quote?: CompanyProfile;
  onPortfolioDelete: (e: SyntheticEvent) => void;
}

const CardPortfolio = ({ portfolioValue, quote, onPortfolioDelete }: Props) => {
  const change = quote?.change ?? 0;
  const changePercent = quote?.changePercent ?? 0;
  const isPositive = change >= 0;
  const changeColor = isPositive ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400";
  const changeBg = isPositive ? "bg-green-50 dark:bg-green-950/30" : "bg-red-50 dark:bg-red-950/30";

  return (
    <div className={`flex flex-col w-full p-6 space-y-3 rounded-lg shadow-lg md:w-72 border border-gray-100 dark:border-gray-700 ${changeBg}`}>
      <div className="flex items-center justify-between">
        <Link to={`/company/${portfolioValue.symbol}`} className="text-lg font-bold hover:text-blue-600 dark:hover:text-blue-400 text-gray-900 dark:text-white">
          {portfolioValue.symbol}
        </Link>
        {quote?.isShariahCompliant && <span className="text-sm">☪</span>}
      </div>

      {quote?.nameEn && (
        <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{quote.nameEn}</p>
      )}

      {quote?.price != null ? (
        <>
          <div className="flex items-baseline justify-between">
            <span className="text-2xl font-bold text-gray-900 dark:text-white">{quote.price.toFixed(2)}</span>
            <span className="text-xs text-gray-500 dark:text-gray-400">{quote.currency}</span>
          </div>
          <div className={`flex items-center gap-2 ${changeColor}`}>
            <span className="font-semibold">
              {isPositive ? "▲" : "▼"} {Math.abs(change).toFixed(2)}
            </span>
            <span className="text-sm">
              ({Math.abs(changePercent).toFixed(2)}%)
            </span>
          </div>
        </>
      ) : (
        <p className="text-sm text-gray-400 dark:text-gray-500">Loading...</p>
      )}

      <DeletePortfolio
        portfolioValue={portfolioValue.symbol}
        onPortfolioDelete={onPortfolioDelete}
      />
    </div>
  );
};

export default CardPortfolio;
