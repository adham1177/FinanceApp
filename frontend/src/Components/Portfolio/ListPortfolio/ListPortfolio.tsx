import React from 'react'
import CardPortfolio from '../CardPortfolio/CardPortfolio';

interface Props {
    portfolioValues: string[];
    onPortfolioDelete: (e: React.FormEvent<HTMLFormElement>) => void;
}

const ListPortfolio = ({portfolioValues, onPortfolioDelete}: Props) => {
  return (
    <>
    <h3>Portfolio</h3>
    <ul>
        {portfolioValues.map((portfolioValue)=>{
            return <CardPortfolio portfolioValue={portfolioValue} onPortfolioDelete={onPortfolioDelete} />
        })}
    </ul>
    </>
  )
}

export default ListPortfolio