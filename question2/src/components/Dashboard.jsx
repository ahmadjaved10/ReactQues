import React from "react";
import { useStore } from "../store/useStore";

const Dashboard = () => {
  const { cart } = useStore();

  const totalCartValue = cart.reduce((total, item) => total + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard</h2>
      <p>Total Cart Value: ${totalCartValue.toFixed(2)}</p>
      <p>Total Items in Cart: {cart.length}</p>
    </div>
  );
};

export default Dashboard;
