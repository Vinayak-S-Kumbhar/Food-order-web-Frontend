import React, { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminCss/Orders.css";

export default function OrdersPage() {
    const [orders, setOrders] = useState([]);

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = () => {
        fetch("http://localhost:8080/order/getAllOrders")
            .then((res) => res.json())
            .then((data) => setOrders(data))
            .catch((err) => console.error("Error loading orders:", err));
    };

    const updateStatus = async (orderId, newStatus) => {
        try {
            const res = await fetch(
                `http://localhost:8080/order/UpdateStatus/${orderId}/${newStatus}`,
                { method: "PATCH" }
            );

            if (!res.ok) {
                throw new Error("Failed to update status");
            }

            setOrders(prevOrders =>
                prevOrders.map(order =>
                    order.id === orderId
                        ? { ...order, Status: newStatus }
                        : order
                )
            );

            console.log("Status updated:", newStatus);
        } catch (err) {
            console.error(err);
            alert("Error updating status");
        }
    };

    return (
        <div className="admin-layout">
            <AdminSidebar />

            <div className="orders-content">
                <h2 className="orders-title">Order Page</h2>

                {orders.map((order) => (
                    <div key={order.id} className="order-card">
                        <div className="order-row">

                            <div className="order-left">
                                <img
                                    src="https://cdn-icons-png.flaticon.com/512/679/679720.png"
                                    alt="box"
                                    className="order-img"
                                />

                                <div>
                                    <b className="food-name">{order.FoodNameQuantity}</b> <br /><br />

                                    <div className="customer-details">
                                        <p className="costomer-name">{order.CostomurName}</p>
                                        {order.address} <br />
                                        {order.Number}
                                    </div>
                                </div>
                            </div>

                            <div className="order-items">Items : {order.qantity}</div>

                            <div className="order-price">₹{order.TotalPrice}</div>

                            <select
                                className="order-status"
                                value={order.Status}
                                onChange={(e) =>
                                    updateStatus(order.id, e.target.value)
                                }
                            >
                                <option value="Food Processing">Food Processing</option>
                                <option value="Packed">Packed</option>
                                <option value="Out for Delivery">Out for Delivery</option>
                                <option value="Delivered">Delivered</option>
                            </select>

                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
}
