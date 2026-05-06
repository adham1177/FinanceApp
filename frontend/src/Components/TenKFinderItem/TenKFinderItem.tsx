import React from 'react'
import { CompanyTenK } from '../../company';
import { Link } from 'react-router';

type Props = {
    tenK:CompanyTenK;
}

const TenKFinderItem = ({tenK}: Props) => {
    const fillingData = new Date(tenK.fillingDate).getFullYear();

  return (
    <a href={tenK.finalLink} target="_blank" rel="noopener noreferrer" className="inline-flex items-center p-2 text-md text-white bg-lightGreen rounded-md">10K - {tenK.sybmol} - {tenK.fillingDate} </a>
  )
}

export default TenKFinderItem