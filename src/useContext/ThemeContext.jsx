import React, {  createContext } from 'react'

export const themeContext = createContext()

export function themeProvider({children}){

    const [data, setData] = useState("products");
    const obj = () => {
      setData("logged out");
    };

    return(
        <themeContext.Provider value={{data,obj}}>
            {children}
        </themeContext.Provider>
    )
}