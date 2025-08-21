import React, { createContext, useState } from 'react'

export const cartContext = createContext()

export function CartProvider ({children}) {

    const cartProvide = ()=>{
        const [items,setItems] = useState([])

        const addItems = (item)=> { setItems([...items, item])}
    }
  return (
    <div></div>
  )
}

export default CartProvider