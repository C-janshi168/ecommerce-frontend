import { Link } from "react-router-dom";

const Success = () => {
  return (
    <div style={{ textAlign: "center", padding: "40px" }}>
      <h2>Payment Successful 🎉</h2>
      <p>Your order has been placed successfully.</p>

      <Link to="/">
        <button className="btn">Continue Shopping</button>
      </Link>
    </div>
  );
};

export default Success;