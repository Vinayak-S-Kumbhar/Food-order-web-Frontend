import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminCss/ListItems.css";

const ListItems = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const handleDelete = (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        fetch(`http://localhost:8080/items/${id}`, {
            method: "DELETE",
        })
            .then((res) => {
                if (res.ok) {
                    // remove item from UI
                    setItems((prevItems) =>
                        prevItems.filter((item) => item.id !== id)
                    );
                } else {
                    res.json().then((data) => {
                        alert(data.message || "Failed to delete item");
                    });
                }
            })
            .catch((err) => {
                console.error("Delete error:", err);
            });
    };


    useEffect(() => {
        fetch("http://localhost:8080/items/getItems")
            .then((res) => res.json())
            .then((data) => {
                setItems(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching items:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="admin-container">
            <AdminSidebar />

            <main className="content">
                <h2>All Foods List</h2>

                {loading ? (
                    <p>Loading items...</p>
                ) : (
                    <table className="items-table">
                        <thead>
                            <tr>
                                <th>Image</th>
                                <th>Name</th>
                                <th>Category</th>
                                <th>Price</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            {items.map((item) => (
                                <tr key={item.id}>
                                    <td>
                                        <img
                                            src={`data:image/jpeg;base64,${item.image}`}
                                            alt={item.name}
                                            className="food-image"
                                        />
                                    </td>
                                    <td>{item.name}</td>
                                    <td>{item.category}</td>
                                    <td>₹{item.price}</td>
                                    <td
                                        className="delete-action"
                                        onClick={() => handleDelete(item.id)}
                                    >
                                        ✕
                                    </td>

                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </main>
        </div>
    );
};

export default ListItems;
