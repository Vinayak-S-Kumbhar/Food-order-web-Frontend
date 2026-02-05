
import { useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminCss/AddItem.css";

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


const AddItem = () => {
    const [image, setImage] = useState(null);
    const [formData, setFormData] = useState({
        name: "",
        description: "",
        category: CATEGORIES[0] || "",
        price: "",
    });
    const categories = CATEGORIES;


    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const data = new FormData();
        data.append("name", formData.name);
        data.append("description", formData.description);
        data.append("category", formData.category);
        data.append("price", formData.price);
        data.append("image", image);

        try {
            const response = await fetch("http://localhost:8080/items", {
                method: "POST",
                body: data,
            });

            if (!response.ok) {
                const errorText = await response.text();
                console.error("Backend error:", errorText);
                alert(errorText);
                return;
            }

            const result = await response.json();
            console.log("Item saved:", result);
            alert("Item added successfully!");

            // Reset form
            setFormData({
                name: "",
                description: "",
                category: CATEGORIES[0] || "",
                price: "",
            });
            setImage(null);

        } catch (error) {
            console.error("Network error:", error);
            alert("Server not reachable");
        }
    };

    return (
        <div className="admin-container">
            <AdminSidebar />

            <main className="content">
                <h2>Add Item</h2>

                <form
                    className="add-form"
                    onSubmit={handleSubmit}
                    encType="multipart/form-data"
                >
                    <div className="field">
                        <label>Upload Image</label>
                        <input
                            type="file"
                            accept="image/*"
                            onChange={(e) => setImage(e.target.files[0])}
                            required
                        />

                        {image && (
                            <img
                                src={URL.createObjectURL(image)}
                                alt="preview"
                                className="preview-img"
                            />
                        )}
                    </div>

                    <div className="field">
                        <label>Product Name</label>
                        <input
                            name="name"
                            value={formData.name}
                            onChange={handleChange}
                            placeholder="Type here"
                            required
                        />
                    </div>

                    <div className="field">
                        <label>Description</label>
                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Write content here"
                        />
                    </div>

                    <div className="row">
                        <div className="field">
                            <label>Category</label>
                            <select
                                name="category"
                                value={formData.category}
                                onChange={handleChange}
                            >
                                {categories.map((cat) => (
                                    <option key={cat} value={cat}>
                                        {cat}
                                    </option>
                                ))}
                            </select>

                        </div>

                        <div className="field">
                            <label>Price</label>
                            <input
                                name="price"
                                type="number"
                                value={formData.price}
                                onChange={handleChange}
                                placeholder="25"
                                required
                            />
                        </div>
                    </div>

                    <button className="add-item-btn" type="submit">
                        ADD
                    </button>
                </form>
            </main>
        </div>
    );
};

export default AddItem;
