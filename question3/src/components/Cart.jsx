import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { removeFromCart, updateQuantity } from "../redux/cartSlice";

const Cart = () => {
  const cart = useSelector((state) => state.cart);
  const dispatch = useDispatch();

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
                onChange={(e) => dispatch(updateQuantity({ id: item.id, quantity: +e.target.value }))}
                style={{ width: "50px", marginLeft: "5px" }}
              />
              <button onClick={() => dispatch(removeFromCart(item.id))} style={{ marginLeft: "10px" }}>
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
