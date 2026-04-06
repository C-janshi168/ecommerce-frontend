import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const Checkout = () => {

  const { cart } = useContext(CartContext);
  const navigate = useNavigate();

  // Form state
  const [name, setName] = useState("");
  const [card, setCard] = useState("");

  // Calculate total
  const total = cart.reduce((sum, item) => sum + item.price, 0);

  // Fake payment submit
  const handlePayment = (e) => {
    e.preventDefault();

    // simple validation
    if (!name || !card) {
      alert("Please fill all fields");
      return;
    }

    // redirect to success page
    navigate("/success");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Checkout</h2>

      {/* Order Summary */}
      <h3>Order Summary</h3>
      {cart.map(item => (
        <p key={item.id}>
          {item.title} - ₹{item.price}
        </p>
      ))}

      <h3>Total: ₹ {total.toFixed(2)}</h3>

      {/* Fake Payment Form */}
      <form onSubmit={handlePayment} style={{ marginTop: "20px" }}>
        
        <div>
          <label>Name on Card</label><br />
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </div>

        <div style={{ marginTop: "10px" }}>
          <label>Card Number</label><br />
          <input
            type="text"
            value={card}
            onChange={(e) => setCard(e.target.value)}
          />
        </div>

        <button
          type="submit"
          style={{ marginTop: "15px" }}
          className="btn"
        >
          Pay Now
        </button>

      </form>

    </div>
  );
};

export default Checkout;