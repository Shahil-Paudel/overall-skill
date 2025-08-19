import React from 'react'
import { useParams } from 'react-router-dom'

const SingleProductPage = () => {
    // const params = useParams()//yo react -riuter-dom batai dini feature ho
    // console.log(params)
    const {id} =  useParams()
  return (
    <div>SingleProductPage: {id} </div>
  )
}

export default SingleProductPage