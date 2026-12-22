
import { Plus, Minus } from "lucide-react";
import "./FoodCard.css";

function FoodCard({ food, quantity, onIncrease, onDecrease, onAddToCart }) {
  return (
    <div className="food-card">
      <div className="food-image">
        {food.image ? (
          <img src={food.image} alt={food.name} />
        ) : (
          <span className="image-placeholder">Food image coming soon</span>
        )}
      </div>

      <div className="food-details">
        <p className="food-weight">{food.weight}</p>
        <h3>{food.name}</h3>

        <p className="food-price">
          ₦{food.price.toLocaleString("en-NG")}
        </p>

        <div className="quantity-controls">
          <button onClick={onDecrease} aria-label="Decrease quantity">
            <Minus size={16} />
          </button>

          <span>{quantity}</span>

          <button onClick={onIncrease} aria-label="Increase quantity">
            <Plus size={16} />
          </button>
        </div>

        <button
          className="add-cart-button"
          disabled={quantity === 0}
          onClick={onAddToCart}
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
}

export default FoodCard;
