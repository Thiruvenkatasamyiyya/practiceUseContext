import React, { useContext, useState } from "react";
import Products from "./components/Products.jsx";
import { themeContext, themeProvider } from "./useContext/ThemeContext.jsx";
import Cart from "./components/Cart.jsx";

const App = () => {


  return (
    <themeProvider>
     <Products/>

    </themeProvider>
  );
};

export default App;
