import { useNavigate } from "react-router-dom";
import "./cssFile/Menu.css";

// images (example)
import fastfood from "../assets/images/fastfood.jpeg";
import pizza from "../assets/images/pizza.avif";
import drinks from "../assets/images/drinks.jpg";
import sweets from "../assets/images/sweets.jpeg";
import nonveg from "../assets/images/nonveg.jpeg";
import veg from "../assets/images/veg.jpeg";
import salad from "../assets/images/salad.jpeg"
import southIndian from "../assets/images/southIndian.jpeg";
import chinese from "../assets/images/chinese.jpeg";

// Slugify function
const slugify = (name) => {
    return String(name)
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
};

const menu = [
    { name: "Fast Food", image: fastfood },
    { name: "Pizza", image: pizza },
    { name: "Drinks", image: drinks },
    { name: "Sweets", image: sweets },
    { name: "Non-Vegetarian", image: nonveg },
    { name: "Vegetarian", image: veg },
    { name: "Salad", image: salad },
    { name: "South Indian", image: southIndian },
    { name: "Chinese", image: chinese },
];

const Menu = () => {
    const navigate = useNavigate();

    const handleClick = (category) => {
        const formattedCategory = slugify(category);
        navigate(`/menu/${formattedCategory}`);
    };

    return (
        <div className="menu-page">
            <h1>Explore our menu</h1>

            <div className="menu-grid">
                {menu.map((item, index) => (
                    <div
                        key={index}
                        className="menu-card"
                        onClick={() => handleClick(item.name)}
                    >
                        <img src={item.image} alt={item.name} />
                        <p>{item.name}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;
