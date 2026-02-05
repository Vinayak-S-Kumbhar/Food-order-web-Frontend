import React, { useEffect, useState } from "react";
import "./cssFile/MyOrders.css";
import orderBoxImg from "../assets/images/order-box.jpg";

export default function MyOrders() {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const userId = localStorage.getItem("id");

    useEffect(() => {
        if (!userId) {
            setError("User not logged in");
            setLoading(false);
            return;
        }

        fetch(`http://localhost:8080/order/${userId}/items`)
            .then((res) => {
                if (!res.ok) {
                    return res.json().then(err => { throw new Error(err.message || 'Failed to fetch orders'); });
                }
                return res.json();
            })
            .then((data) => {
                setOrders(data);
                setLoading(false);
            })
            .catch((err) => {
                setError(err.message || "Failed to load orders");
                setLoading(false);
            });
    }, [userId]);

    return (
        <div className="order-container">
            <h1 className="orders-title">My Orders</h1>

            {loading ? (
                <p>Loading orders...</p>
            ) : error ? (
                <p className="error-message">{error}</p>
            ) : (
                <div className="order-list">
                    {orders && orders.length > 0 ? (
                        orders.map((order) => (
                            <div key={order.id} className="order-card">
                                <div className="order-left">
                                    <img
                                        src={orderBoxImg}
                                        alt="..."
                                        className="order-box-img"
                                    />

                                    <span className="order-food">{order.FoodNameQuantity}</span>
                                </div>

                                <span className="order-price">₹{order.Totalprice}</span>

                                <span className="order-items">Items: {order.quantity}</span>

                                <span className="order-status">
                                    <span className="status-dot"></span>
                                    {order.Status}
                                </span>

                                <button className="track-btn">Track Order</button>
                            </div>
                        ))
                    ) : (
                        <p>No orders found.</p>
                    )}
                </div>
            )}
        </div>
    );
}
