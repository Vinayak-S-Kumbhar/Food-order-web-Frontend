
import { useEffect, useState } from "react";
import "./cssFile/TopDishesByCategory.css";
import { addToCart } from "../services/cartService.js";

const CATEGORIES = [
    "Fast Food",
    "Pizza",
    "Drinks",
    "Sweets",
    "Non-Vegetarian",
    "Vegetarian",
    "Salad",
    "South Indian",
    "Chinese",
];

export default function TopDishesByCategory() {
    const [categoryData, setCategoryData] = useState({});
    const [loading, setLoading] = useState(true);
    const userId = localStorage.getItem("id");
    const [quantities, setQuantities] = useState({});

    const handleQuantityChange = (foodItemId, value) => {
        setQuantities(prev => ({
            ...prev,
            [foodItemId]: Number(value)
        }));
    };

    useEffect(() => {
        Promise.all(
            CATEGORIES.map(category =>
                fetch(`http://localhost:8080/items/top/${encodeURIComponent(category)}`)
                    .then(res => res.json())
                    .then(items => ({
                        category,
                        items
                    }))

            )
        )
            .then(results => {
                const filtered = {};

                results.forEach(({ category, items }) => {
                    if (items && items.length > 0) {
                        filtered[category] = items;
                    }
                });
                setCategoryData(filtered);
                setLoading(false);
            })
            .catch(err => {
                console.error(err);
                setLoading(false);
            });
    }, []);

    if (loading) return null;

    const handleAddToCart = async (foodItemId, foodName) => {
        const quantity = quantities[foodItemId] || 1;

        try {
            await addToCart(userId, foodItemId, quantity);
            alert(`${foodName} (x${quantity}) added to cart!`);
        } catch (error) {
            console.error("Add to cart error:", error.message);
            alert(error.message || "Error adding to cart:");
        }
    };
    // ⭐ STAR RENDER FUNCTION
    const renderStars = (rating = 4) => {
        const fullStars = Math.floor(rating);
        const emptyStars = 5 - fullStars;

        return (
            <div className="stars">
                {"★".repeat(fullStars)}
                {"☆".repeat(emptyStars)}
            </div>
        );
    };


    return (
        <div className="top-dishes-container">
            <h2 className="top-heading">Top dishes near you</h2>

            {Object.entries(categoryData).map(([category, items]) => (
                <div key={category} className="category-block">
                    <div className="dish-grid">
                        {items.map(item => (
                            <div key={item.id} className="dish-card">

                                <div className="dish-image">
                                    <img
                                        src={`data:image/jpeg;base64,${item.image}`}
                                        alt={item.name}
                                    />
                                </div>

                                <div className="dish-info">
                                    <h4>{item.name}</h4>
                                    {renderStars(item.rating)}
                                    <p>{item.description}</p>

                                    <div className="price-add">
                                        <span className="price">₹{item.price}</span>

                                        <div className="quantity-addtoCart">
                                            <div className="qty-box">
                                                <button onClick={() =>
                                                    handleQuantityChange(item.id, Math.max(1, (quantities[item.id] || 1) - 1))
                                                }>-</button>

                                                <span>{quantities[item.id] || 1}</span>

                                                <button onClick={() =>
                                                    handleQuantityChange(item.id, (quantities[item.id] || 1) + 1)
                                                }>+</button>
                                            </div>

                                            {/* Add To Cart Button */}
                                            <button
                                                className="add-plus-btn"
                                                onClick={() => handleAddToCart(item.id, item.name, quantities)}

                                            >
                                                Add +
                                            </button>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        ))}
                    </div>
                </div>
            ))
            }
        </div >
    );
}


