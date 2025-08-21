import React, { useContext } from 'react'
import { themeContext } from '../useContext/ThemeContext'

const Cart = () => {
    const dat = useContext(themeContext)
  return (
    <div>{dat.name}</div>
  )
}

export default Cart