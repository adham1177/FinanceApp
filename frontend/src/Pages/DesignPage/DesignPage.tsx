import React from 'react'
import Table from '../../Components/Table/Table'
import RatioList from '../../Components/RatioList/RatioList'

type Props = {}

const sampleData = [
  { label: "Sample", value: 123 }
]

const tableConfig = [
  {
    label: "Label",
    render: (item: any) => item.label,
  },
  {
    label: "Value",
    render: (item: any) => item.value,
  }
]

const DesignPage = (props: Props) => {
  return (
    <>
    <h1>Bourse Design Page</h1>
    <RatioList data={sampleData[0]} config={tableConfig}></RatioList>
    <Table data={sampleData} config={tableConfig}></Table>
    </>
  )
}

export default DesignPage
