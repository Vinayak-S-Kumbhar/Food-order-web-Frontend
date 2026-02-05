import React from "react";
import {
    FaFacebook,
    FaInstagram,
    FaLinkedin,
    FaTwitter,
} from "react-icons/fa";
import "./cssFile/Footer.css";

const Footer = () => {
    return (
        <footer className="footer">
            <div className="footer-container">

                <div className="footer-section">
                    <h2 className="footer-logo">Tomato.</h2>
                    <p className="footer-desc">
                        Order your favourite food here
                    </p>
                </div>

                <div className="footer-section">
                    <h3>Company</h3>
                    <ul>
                        <li>About Us</li>
                        <li><a href="/contact">Contact Us</a></li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>For Restaurants</h3>
                    <ul>

                        <li>Apps for You</li>
                    </ul>
                </div>

                <div className="footer-section">
                    <h3>Connect</h3>
                    <div className="footer-socials">
                        <FaFacebook />
                        <a href="https://www.instagram.com/vinayak_k4115?igsh=MWRiNG5yM3VzZG1mMg=="><FaInstagram /></a>
                        <FaLinkedin />
                        <FaTwitter />
                    </div>
                </div>

            </div>

            <div className="footer-bottom">
                © {new Date().getFullYear()} Tomato. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
