
import React, { useState } from "react";
import "./cssFile/AuthModal.css";
import { signup, login } from "../services/authService";

const AuthModal = ({ onClose, setIsLoggedIn }) => {
    const [isSignup, setIsSignup] = useState(true);
    const [form, setForm] = useState({
        name: "",
        email: "",
        password: ""
    });

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async () => {
        try {
            if (isSignup) {
                await signup(form);
                alert("Signup successful");
                setIsSignup(false);
            } else {
                const res = await login(form);

                localStorage.setItem("token", res.data.token);
                localStorage.setItem("id", res.data.id);
                setIsLoggedIn(true); // ✅ LOGIN STATE

                alert("Login successful");
                onClose();
            }
        } catch (err) {
            const errorMessage =
                err.response?.data?.message ||
                err.response?.data ||
                "Something went wrong";

            alert(errorMessage);
        }


    };

    return (
        <div className="overlay">
            <div className="modal">
                <h2>{isSignup ? "Sign Up" : "Login"}</h2>

                {isSignup && (
                    <input
                        name="name"
                        placeholder="Name"
                        onChange={handleChange}
                    />
                )}

                <input
                    name="email"
                    placeholder="Email"
                    onChange={handleChange}
                />

                <input
                    name="password"
                    type="password"
                    placeholder="Password"
                    onChange={handleChange}
                />

                <button onClick={handleSubmit}>
                    {isSignup ? "Create account" : "Login"}
                </button>

                <p>
                    {isSignup ? "Already have an account?" : "New user?"}
                    <span onClick={() => setIsSignup(!isSignup)}>
                        {isSignup ? " Login here" : " Sign up"}
                    </span>
                </p>

                <span className="close" onClick={onClose}>×</span>
            </div>
        </div>
    );
};

export default AuthModal;