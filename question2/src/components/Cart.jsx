import React from "react";
import { useStore } from "../store/useStore";

const Cart = () => {
  const { cart, removeFromCart, updateQuantity } = useStore();

  return (
    <div style={{ padding: "20px" }}>
      <h2>Cart</h2>
      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <ul>
          {cart.map((item) => (
            <li key={item.id} style={{ marginBottom: "10px" }}>
              {item.name} (${item.price}) x
              <input
                type="number"
                value={item.quantity}
                min="1"
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value))}
                style={{ width: "50px", marginLeft: "5px" }}
              />
              <button onClick={() => removeFromCart(item.id)} style={{ marginLeft: "10px" }}>
                Remove
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default Cart;
