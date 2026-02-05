import React, { useEffect, useState } from "react";
import "./cssFile/CartPage.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";


const CartPage = () => {
    const [cart, setCart] = useState([]);
    const userId = localStorage.getItem("id");
    const navigate = useNavigate();

    useEffect(() => {
        fetch(`http://localhost:8080/cart/${userId}`)
            .then(res => res.json())
            .then(data => {
                console.log(data);
                setCart(data);
            })
            .catch(err => console.log(err));
    }, [userId]);

    const removeItem = (cartItemId) => {
        axios.delete(`http://localhost:8080/cart/remove/${cartItemId}`)
            .then(() => {
                // Update UI instantly
                setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));

                //  Update navbar cart count
                window.dispatchEvent(new Event("cartUpdated"));
            })
            .catch(err => console.error(err));
    };

    const subtotal = cart.reduce(
        (sum, item) => sum + item.foodItem.price * item.quantity, 0
    );

    const delivery = 5;

    return (
        <div className="cart-container">

            <h2 className="cart-title">Cart</h2>

            <table className="cart-table">
                <thead>
                    <tr>
                        <th>Items</th>
                        <th>Title</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Total</th>
                        <th>Remove</th>
                    </tr>
                </thead>

                <tbody>
                    {cart.map(item => (
                        <tr key={item.cartItemId}>
                            <td>
                                <img
                                    src={`data:image/jpeg;base64,${item.foodItem.image}`}
                                    alt={item.foodItem.name}
                                    className="cart-img"
                                />
                            </td>

                            <td>{item.foodItem.name}</td>
                            <td>₹{item.foodItem.price}</td>

                            <td>{item.quantity}</td>

                            <td>₹{item.foodItem.price * item.quantity}</td>

                            <td
                                className="remove-btn"
                                onClick={() => removeItem(item.cartItemId)}
                            >
                                x
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="cart-bottom-section">

                <div className="promo-container">
                    <p>If you have a promo code, Enter it here</p>
                    <div className="promo-input-box">
                        <input type="text" placeholder="promo code" />
                        <button>Submit</button>
                    </div>
                </div>

                <div className="cart-totals">
                    <h3>Cart Totals</h3>
                    <hr />

                    <div className="total-row">
                        <span>Subtotal</span>
                        <span>₹{subtotal}</span>
                    </div>

                    <div className="total-row">
                        <span>Delivery Fee</span>
                        <span>₹{delivery}</span>
                    </div>

                    <hr />

                    <div className="total-row total-amount">
                        <span>Total</span>
                        <span>₹{subtotal + delivery}</span>
                    </div>

                    <button className="checkout-btn"
                        onClick={() => navigate("/order")}>PROCEED TO CHECKOUT</button>
                </div>
            </div>
        </div>
    );
};

export default CartPage;
