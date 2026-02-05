import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import "./cssFile/MenuItems.css";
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


const getCategoryFromSlug = (slug) => {
    if (!slug) return null;
    const match = CATEGORIES.find((c) =>
        c.toLowerCase().replace(/\s+/g, "-") === slug
    );
    return match || slug.replace(/-/g, " ");
};

export default function MenuItems() {
    const { category } = useParams();
    const userId = localStorage.getItem("id");
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [quantities, setQuantities] = useState({});

    const handleQuantityChange = (foodItemId, value) => {
        setQuantities(prev => ({
            ...prev,
            [foodItemId]: Number(value)
        }));
    };

    useEffect(() => {
        const fetchItems = async () => {
            try {
                setLoading(true);
                // map slug back to original category name (handles hyphens/spaces)
                const apiCategory = getCategoryFromSlug(category);
                const response = await fetch(
                    `http://localhost:8080/items/${encodeURIComponent(apiCategory)}`
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch items");
                }

                const data = await response.json();
                console.log(data);
                setItems(data);
            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        if (category) fetchItems();
    }, [category]);

    const handleAddToCart = async (foodItemId, foodName) => {
        const quantity = quantities[foodItemId] || 1;

        try {
            await addToCart(userId, foodItemId, quantity);
            alert(`${foodName} (x${quantity}) added to cart!`);
        } catch (error) {
            alert("Error adding to cart!");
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
        <>

            <div className="items-page">
                <h1 className="category-title">
                    {category.replace("-", " ").toUpperCase()}
                </h1>

                {loading && <p>Loading items...</p>}
                {error && <p className="error">{error}</p>}

                <div className="items-grid">
                    {items.map((item) => (
                        <div key={item.id || item.name} className="item-card">
                            <img
                                src={`data:image/jpeg;base64,${item.image}`}
                                alt={item.name}
                                className="item-image"
                            />

                            <h3>{item.name}</h3>
                            {/* ⭐ RATING */}
                            {renderStars(item.rating)}
                            <p className="item-description">
                                {item.description}
                            </p>

                            <div className="item-footer">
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
                                    <button className="add-to-cart-btn" onClick={() => handleAddToCart(item.id, item.name, quantities)}>
                                        Add +
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    );
}


