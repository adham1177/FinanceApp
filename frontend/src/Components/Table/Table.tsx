import React from 'react'

type Props = {
    config: any;
    data: any;
}

const Table = ({config, data}: Props) => {
    const renderedRows = data.map((company : any, index: number)=> {
        return (<tr key={company.date || index}>
           {config.map((val:any, i: number)=>{
            return <td className="p-3" key={i}>
                {val.render(company)}
            </td>
           })}

        </tr>
        )
    })

    const renderedHeaders = config.map((config:any)=>{
        return (
            <th className = "p-a text-left text-xs font-medium text-fray-500 uppercase tracking-wider"
            key={config.label}> 
            {config.label}    
            </th>
        )
    })
  return (
    <div className="bg-white shadow rounded-lg p-4 sm:p-6 xl:p-8">
        <table>
           <thead className="min-w-full divide-y divide=gray-200 m-5">
                <tr>{renderedHeaders}</tr>
            </thead>
            <tbody>
                {renderedRows} 
            </tbody>
        </table>
    </div>
  )
}

export default Table