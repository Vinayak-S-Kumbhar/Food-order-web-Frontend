import React from "react";
import { Link } from "react-router-dom";  // Import Link to handle routing
import "./cssFile/Hero.css";
import heroVideo from "../assets/2627bbed9d6c068e50d2aadcca11ddbb1743095810.mp4";

export default function Hero() {
    return (
        <section className="hero">
            {/* Background Video */}
            <video
                className="hero-video"
                src={heroVideo}
                autoPlay
                loop
                muted
                playsInline
            />

            {/* Dark overlay */}
            <div className="hero-overlay"></div>

            {/* Content */}
            <div className="hero-content">
                <h1>
                    Order your <br /> favourite food here
                </h1>
                <p>
                    Choose from a diverse menu featuring a delectable array of dishes
                    crafted with the finest ingredients.
                </p>
                {/* Button wrapped in a Link for routing */}
                <Link to="/menu">
                    <button>View Menu</button>
                </Link>
            </div>
        </section>
    );
}
