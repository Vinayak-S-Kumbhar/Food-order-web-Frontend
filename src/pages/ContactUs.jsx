import React, { useState } from "react";
import "./cssFile/ContactUs.css";

const ContactUs = () => {
    const [form, setForm] = useState({
        reason: "",
        name: "",
        email: "",
        message: "",
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            const response = await fetch("http://localhost:8080/message", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            if (!response.ok) {
                throw new Error("Failed to send message");
            }

            alert("Thank you for contacting us! 🍽️");

            // Reset form
            setForm({
                reason: "",
                name: "",
                email: "",
                message: "",
            });
        } catch (error) {
            console.error("Error:", error);
            alert("Something went wrong. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="contact-container">
            <h1>Contact Us</h1>
            <p className="contact-subtitle">
                We would love to hear from you. Send us your queries or feedback.
            </p>

            <div className="contact-card">
                <form onSubmit={handleSubmit}>
                    {/* Dropdown */}
                    <div className="select-wrapper">
                        <select
                            name="reason"
                            value={form.reason}
                            onChange={handleChange}
                            required
                        >
                            <option value="" disabled hidden>
                                How can we help you? *
                            </option>
                            <option value="order_issue">
                                I have an issue with my Zomato order.
                            </option>
                            <option value="app_issue">
                                My Zomato app is not working.
                            </option>
                            <option value="feedback">
                                I want to share feedback or a suggestion.
                            </option>
                        </select>
                    </div>

                    <input
                        type="text"
                        name="name"
                        placeholder="Your Name"
                        value={form.name}
                        onChange={handleChange}
                        required
                    />

                    <input
                        type="email"
                        name="email"
                        placeholder="Your Email"
                        value={form.email}
                        onChange={handleChange}
                        required
                    />

                    <textarea
                        name="message"
                        placeholder="Your Message"
                        rows="5"
                        value={form.message}
                        onChange={handleChange}
                        required
                    ></textarea>

                    <button type="submit" disabled={loading}>
                        {loading ? "Sending..." : "Send Message"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default ContactUs;
