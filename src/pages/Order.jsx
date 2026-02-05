
import React, { useState, useEffect } from "react";
import axios from "axios";
import "./cssFile/Order.css";

const Order = () => {

    const deliveryFee = 5;

    const userId = localStorage.getItem("id");

    // NEW: subtotal from backend
    const [subtotal, setSubtotal] = useState(0);

    // NEW: fetch subtotal price
    useEffect(() => {
        if (userId) {
            axios
                .get(`http://localhost:8080/order/price/${userId}`)
                .then((res) => {
                    setSubtotal(Number(res.data));
                })
                .catch((err) => {
                    console.error(err);
                });
        }
    }, [userId]);

    const total = subtotal + deliveryFee;

    const [form, setForm] = useState({
        firstName: "",
        lastName: "",
        email: "",
        street: "",
        city: "",
        state: "",
        pinCode: "",
        country: "",
        phoneNum: "",
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const placeOrder = async () => {
        if (userId == null) {
            alert("Please sign up first");
            return;
        }

        try {
            await axios.post(`http://localhost:8080/order/place/${userId}`, {
                ...form,
                userId,
                subtotal,
                total
            });

            alert("Order placed successfully!");
            window.location.href = "/my-orders";

        } catch (error) {
            console.error(error);
            alert("Failed to place order!");
        }
    };

    return (
        <div className="checkout-container">
            <div className="left">
                <h2 className="Deliveryinfo">Delivery Information</h2>

                <div className="row">
                    <input name="firstName" placeholder="First name" value={form.firstName} onChange={handleChange} />
                    <input name="lastName" placeholder="Last name" value={form.lastName} onChange={handleChange} />
                </div>

                <input name="email" placeholder="Email address" value={form.email} onChange={handleChange} />
                <input name="street" placeholder="Street" value={form.street} onChange={handleChange} />

                <div className="row">
                    <input name="city" placeholder="City" value={form.city} onChange={handleChange} />
                    <input name="state" placeholder="State" value={form.state} onChange={handleChange} />
                </div>

                <div className="row">
                    <input name="pinCode" placeholder="Pin code" value={form.pinCode} onChange={handleChange} />
                    <input name="country" placeholder="Country" value={form.country} onChange={handleChange} />
                </div>

                <input name="phoneNum" placeholder="Phone number" value={form.phoneNum} onChange={handleChange} />
            </div>

            <div className="right">
                <h2 className="cart-hed">Cart Totals</h2>

                <div className="line">
                    <span>Subtotal</span>
                    <span>₹{subtotal}</span>
                </div>

                <div className="line">
                    <span>Delivery Fee</span>
                    <span>₹{deliveryFee}</span>
                </div>

                <hr />

                <div className="line total">
                    <strong>Total</strong>
                    <strong>₹{total}</strong>
                </div>

                <h2 className="payment-method">Payment Method</h2>

                <div className="pm-wrapper">
                    <div className="pm-item">
                        <input type="radio" name="payment" defaultChecked />
                        <div className="pm-text">
                            <div className="pm-title">Cash on Delivery</div>
                            <div className="pm-desc">Pay when your order arrives</div>
                        </div>
                    </div>

                    <div className="pm-item">
                        <input type="radio" name="payment" />
                        <div className="pm-text">
                            <div className="pm-title">UPI</div>
                            <div className="pm-desc">Google Pay, PhonePe, Paytm</div>
                        </div>
                    </div>
                </div>


                <button className="button" onClick={placeOrder}>
                    Place Order
                </button>
            </div>
        </div>
    );
};

export default Order;
