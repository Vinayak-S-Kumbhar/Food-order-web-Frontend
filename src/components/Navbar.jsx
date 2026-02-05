import "./cssFile/Navbar.css";
import { NavLink, useNavigate } from "react-router-dom";
import { useState, useEffect, useCallback } from "react";
import { FaUserCircle } from "react-icons/fa";
import { FiShoppingCart } from "react-icons/fi";
import axios from "axios";

export default function Navbar({ onSignInClick, isLoggedIn, setIsLoggedIn }) {
    const navigate = useNavigate();
    const [showDropdown, setShowDropdown] = useState(false);
    const [user, setUser] = useState(null);
    const [cartCount, setCartCount] = useState(0);

    const token = localStorage.getItem("token");
    const userId = localStorage.getItem("id");

    // FETCH USER DETAILS
    useEffect(() => {
        if (!token || !userId) return;

        axios
            .get(`http://localhost:8080/users/getUser/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => setUser(res.data))
            .catch((err) => console.error(err));
    }, [token, userId]);

    // FETCH CART COUNT (useCallback)
    const fetchCartCount = useCallback(() => {
        if (!token || !userId) return;

        axios
            .get(`http://localhost:8080/cart/count/${userId}`, {
                headers: { Authorization: `Bearer ${token}` },
            })
            .then((res) => setCartCount(res.data))
            .catch((err) => console.error(err));
    }, [token, userId]);

    // USE EFFECT TO UPDATE CART COUNT
    useEffect(() => {
        if (!userId) return;

        fetchCartCount();

        window.addEventListener("cartUpdated", fetchCartCount);

        return () => {
            window.removeEventListener("cartUpdated", fetchCartCount);
        };
    }, [fetchCartCount, userId]);

    // LOGOUT HANDLER
    const handleLogout = () => {
        if (!window.confirm("Are you sure you want to logout?")) return;

        localStorage.removeItem("token");
        localStorage.removeItem("id");

        setIsLoggedIn(false);
        setShowDropdown(false);
        setCartCount(0);

        navigate("/");
    };

    return (
        <nav className="navbar">
            <h2 className="logo" onClick={() => navigate("/")}>Tomato.</h2>

            <ul className="nav-links">
                <li><NavLink to="/" end className="nav-item">Home</NavLink></li>
                <li><NavLink to="/menu" className="nav-item">Menu</NavLink></li>
                <li><NavLink to="/my-orders" className="nav-item">Orders</NavLink></li>
                <li><NavLink to="/contact" className="nav-item">Contact Us</NavLink></li>
            </ul>

            <div className="right-section">

                {/* CART ICON */}
                <div className="cart-icon-wrapper" onClick={() => navigate("/cart")}>
                    <FiShoppingCart className="cart-icon" size={27} />
                    {cartCount > 0 && (
                        <span className="cart-badge">{cartCount}</span>
                    )}
                </div>

                {/* LOGIN OR PROFILE */}
                {!isLoggedIn ? (
                    <button className="signin" onClick={onSignInClick}>Sign In</button>
                ) : (
                    <div className="profile-wrapper">
                        <FaUserCircle
                            className="profile-icon"
                            size={30}
                            onClick={() => setShowDropdown(!showDropdown)}
                        />

                        {showDropdown && (
                            <div className="profile-dropdown">
                                {user ? (
                                    <>
                                        <p><strong>Username:</strong> {user.name}</p>
                                        <p><strong>Email:</strong> {user.email}</p>
                                    </>
                                ) : (
                                    <p>Loading...</p>
                                )}

                                <button className="logout-btn" onClick={handleLogout}>
                                    Logout
                                </button>
                            </div>
                        )}
                    </div>
                )}
            </div>
        </nav>
    );
}
