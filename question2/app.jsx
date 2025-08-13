import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";
import Checkout from "./components/Checkout";
import Dashboard from "./components/Dashboard";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>E-commerce Platform</h1>
      <ProductList />
      <Cart />
      <Checkout />
      <Dashboard />
    </div>
  );
};

export default App;
