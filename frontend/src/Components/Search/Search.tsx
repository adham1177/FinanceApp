import React, { ChangeEvent, useState, MouseEvent } from 'react'

interface Props {
  onSearchSubmit: (e: React.FormEvent<HTMLFormElement>) => void;
  search: string | undefined;
  handleSearchChange: (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => void;
}

const Search : React.FC<Props> = ({onSearchSubmit, search, handleSearchChange}: Props) => {
  return (

   <>
   <form onSubmit={onSearchSubmit}>
    <input value={search} onChange={handleSearchChange} />

   </form>
   </>
  )
}

export default Search