
import { useState } from "react";
import { ShoppingBasket } from "lucide-react";
import { useCart } from "../Context/CartContext";
import FoodCard from "./FoodCard";
import "./Menu.css";

import chickenBurger from "../assets/images/chicken-burger.jpg";
import jollofRice from "../assets/images/jollof-rice.jpg";
import freshSalad from "../assets/images/fresh-salad.jpg";
import pancakes from "../assets/images/pancakes.jpg";
import grilledChicken from "../assets/images/grilled-chicken.jpg";
import sandwich from "../assets/images/sandwich.jpg";

function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [quantities, setQuantities] = useState({});
  const [showAll, setShowAll] = useState(false);

  const { addToCart, cartCount, searchTerm } = useCart();

  const foods = [
    {
      id: 1,
      name: "Chicken Burger",
      category: "Lunch",
      price: 4500,
      weight: "300g",
      image: chickenBurger,
    },
    {
      id: 2,
      name: "Jollof Rice",
      category: "Lunch",
      price: 3500,
      weight: "400g",
      image: jollofRice,
    },
    {
      id: 3,
      name: "Fresh Salad",
      category: "Dinner",
      price: 2800,
      weight: "250g",
      image: freshSalad,
    },
    {
      id: 4,
      name: "Pancakes",
      category: "Breakfast",
      price: 2500,
      weight: "200g",
      image: pancakes,
    },
    {
      id: 5,
      name: "Grilled Chicken",
      category: "Dinner",
      price: 5000,
      weight: "350g",
      image: grilledChicken,
    },
    {
      id: 6,
      name: "Sandwich",
      category: "Breakfast",
      price: 2200,
      weight: "200g",
      image: sandwich,
    },
  ];

  const categories = ["All", "Breakfast", "Lunch", "Dinner"];

  // Filter food by category and search term
  const filteredFoods = foods.filter((food) => {
    const matchesCategory =
      activeCategory === "All" ||
      food.category === activeCategory;

    const matchesSearch = food.name
      .toLowerCase()
      .includes(searchTerm.toLowerCase().trim());

    return matchesCategory && matchesSearch;
  });

  const displayedFoods = showAll
    ? filteredFoods
    : filteredFoods.slice(0, 4);

  const changeQuantity = (id, amount) => {
    setQuantities((previous) => ({
      ...previous,
      [id]: Math.max(0, (previous[id] || 0) + amount),
    }));
  };

  const handleAddToCart = (food) => {
    addToCart(food, quantities[food.id]);
    setQuantities((previous) => ({
      ...previous,
      [food.id]: 0,
    }));
  };

  return (
    <section className="menu-section" id="menu">
      <div className="menu-heading">
        <p>OUR MENU</p>
        <h2>Our Popular Food Menu</h2>
        <span>
          Explore our delicious meals, prepared fresh for you.
        </span>
      </div>

      <div className="menu-categories">
        {categories.map((category) => (
          <button
            key={category}
            className={
              activeCategory === category
                ? "active-category"
                : ""
            }
            onClick={() => {
              setActiveCategory(category);
              setShowAll(false);
            }}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="menu-cart-count">
        <ShoppingBasket size={19} />
        Cart: {cartCount} items
      </div>

      <div className="food-grid">
        {displayedFoods.length > 0 ? (
          displayedFoods.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              quantity={quantities[food.id] || 0}
              onIncrease={() => changeQuantity(food.id, 1)}
              onDecrease={() => changeQuantity(food.id, -1)}
              onAddToCart={() => handleAddToCart(food)}
            />
          ))
        ) : (
          <p className="no-food-results">
            No food found. Try another search.
          </p>
        )}
      </div>

      {filteredFoods.length > 4 && (
        <button
          className="show-more-button"
          onClick={() => setShowAll(!showAll)}
        >
          {showAll ? "Show Less" : "Show More"}
        </button>
      )}
    </section>
  );
}

export default Menu;
