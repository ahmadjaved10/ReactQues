import React from "react";
import ProductList from "./components/ProductList";
import Cart from "./components/Cart";

const App = () => {
  return (
    <div style={{ padding: "20px" }}>
      <h1>Redux Cart</h1>
      <ProductList />
      <Cart />
    </div>
  );
};

export default App;
