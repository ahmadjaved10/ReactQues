import React, { useState } from "react";

const Checkout = () => {
  const [address, setAddress] = useState("");
  const [paymentConfirmed, setPaymentConfirmed] = useState(false);

  const handleCheckout = () => {
    if (address.trim()) {
      setPaymentConfirmed(true);
    }
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>
      {paymentConfirmed ? (
        <p>Payment confirmed. Thank you for your order!</p>
      ) : (
        <>
          <div>
            <label>Address: </label>
            <input
              type="text"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter your address"
              style={{ width: "100%", marginBottom: "10px", padding: "5px" }}
            />
          </div>
          <button onClick={handleCheckout}>Confirm Payment</button>
        </>
      )}
    </div>
  );
};

export default Checkout;
