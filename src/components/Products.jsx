import React, { useContext } from 'react'
import { themeContext } from '../useContext/ThemeContext'

const Products = ({items}) => {
  const value = useContext(themeContext)
  console.log(value.data);
  return (
    <div>
        <div>
            <h1 className='text-4xl font-bold'>{data ? data : ""}</h1>
        </div>
        <button onClick={obj}>logout</button>
    </div>
  )
}

export default Products