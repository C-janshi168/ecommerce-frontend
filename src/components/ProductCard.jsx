import { useContext } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

const ProductCard = ({ product }) => {

  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();

  // Buy Now Function
  const handleBuyNow = () => {
    addToCart(product);   // add item to cart
    navigate("/checkout"); // go to checkout page
  };

  return (
    <div className="card">

      <img src={product.image} />
      <h4>{product.title}</h4>
      <p>₹ {product.price}</p>

      {/* Add to Cart */}
      <button
        className="btn"
        onClick={() => addToCart(product)}
      >
        Add to Cart
      </button>

      {/* Buy Now */}
      <button
        className="btn"
        style={{ marginLeft: "10px", background: "green" }}
        onClick={handleBuyNow}
      >
        Buy Now
      </button>

    </div>
  );
};

export default ProductCard;