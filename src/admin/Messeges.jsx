import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminCss/ListItems.css"; // optional but recommended

const ListMessages = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const handleDelete = (id) => {
        if (!window.confirm("Are you sure you want to delete this item?")) {
            return;
        }

        fetch(`http://localhost:8080/message/${id}`, {
            method: "DELETE",
        })
            .then((res) => {
                if (res.ok) {
                    // remove item from UI
                    setMessages((prevMessages) =>
                        prevMessages.filter((message) => message.id !== id)
                    );
                } else {
                    alert("Failed to delete item");
                }
            })
            .catch((err) => {
                console.error("Delete error:", err);
            });
    };

    useEffect(() => {
        fetch("http://localhost:8080/AllMessages")
            .then((res) => res.json())
            .then((data) => {
                setMessages(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching messages:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="admin-container">
            <AdminSidebar />

            <main className="content">
                <h2>All Messeges List</h2>

                {loading ? (
                    <p>Loading messages...</p>
                ) : (
                    <table className="items-table">
                        <thead>
                            <tr>
                                <th>reason</th>
                                <th>name</th>
                                <th>email</th>
                                <th>message</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            {messages.map((message) => (
                                <tr key={message.id}>
                                    <td>{message.reason}</td>
                                    <td>{message.name}</td>
                                    <td>{message.email}</td>
                                    <td>{message.message}</td>
                                    <td
                                        className="delete-action"
                                        onClick={() => handleDelete(message.id)}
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

export default ListMessages;
