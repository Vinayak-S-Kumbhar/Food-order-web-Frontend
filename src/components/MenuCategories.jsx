import "./cssFile/MenuCategories.css";
import { useNavigate } from "react-router-dom";

// import images
import salad from "../assets/images/salad.jpeg";
import drinks from "../assets/images/drinks.jpg";
import sweets from "../assets/images/sweets.jpeg";
import fastfood from "../assets/images/fastfood.jpeg";
import nonveg from "../assets/images/nonveg.jpeg";
import veg from "../assets/images/veg.jpeg";
import southIndian from "../assets/images/southIndian.jpeg";
import chinese from "../assets/images/chinese.jpeg";
import pizza from "../assets/images/pizza.avif";

const CATEGORIES = [
    "Fast Food",
    "Pizza",
    "Drinks",
    "Sweets",
    "Non-Vegetarian",
    "Vegetarian",
    "Salad",
    "South Indian",
    "Chinese",
];

const slugify = (name) => {
    return String(name)
        .toLowerCase()
        .trim()
        .replace(/\s+/g, "-")
        .replace(/[^a-z0-9-]/g, "");
};

// Map category names to images
const categoryImages = {
    "Salad": salad,
    "Drinks": drinks,
    "Sweets": sweets,
    "Fast Food": fastfood,
    "Non-Vegetarian": nonveg,
    "Vegetarian": veg,
    "South Indian": southIndian,
    "Chinese": chinese,
    "Pizza": pizza,
};

export default function MenuCategories() {
    const navigate = useNavigate();

    return (
        <div className="menu-container">
            {CATEGORIES.map((item) => (
                <div
                    key={item}
                    className="menu-item"
                    onClick={() =>
                        navigate(`/menu/${slugify(item)}`)
                    }
                >
                    <div className="menu-circle">
                        <img src={categoryImages[item]} alt={item} />
                    </div>
                    <p>{item}</p>
                </div>
            ))}
        </div>
    );
}
