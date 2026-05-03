import React, { ChangeEvent, useState, MouseEvent } from 'react'

type Props = {}

const Search : React.FC<Props> = (props: Props) => {
    const [search, setSearch] = useState<string>("");

    const handleChange = (e: ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
        setSearch(e.target.value);
        console.log(e);
    }

    const onClick = (e: MouseEvent<HTMLButtonElement, globalThis.MouseEvent>) => {
        console.log(e);
    }
  return (

    <div>
        <input
            type="text"
            placeholder="Search..."
            value={search}
            onChange={(e) => handleChange(e)}
        />
        <button onClick={(e) => onClick(e)}>Search</button>
    </div>
  )
}

export default Search