import { useEffect, useState } from "react";
import AdminSidebar from "../components/AdminSidebar";
import "./AdminCss/ListItems.css";
// import { FaListUl } from "react-icons/fa";

const ListUsers = () => {
    const [Users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);

    const handleDelete = (id) => {
        if (!window.confirm("Are you sure you want to delete this user?")) {
            return;
        }

        fetch(`http://localhost:8080/users/${id}`, {
            method: "DELETE",
        })
            .then((res) => {
                if (res.ok) {
                    // remove item from UI
                    setUsers((prevUsers) =>
                        prevUsers.filter((user) => user.id !== id)
                    );
                } else {
                    alert("Failed to delete user");
                }
            })
            .catch((err) => {
                console.error("Delete error:", err);
            });
    };

    useEffect(() => {
        fetch("http://localhost:8080/users/getUsers")
            .then((res) => res.json())
            .then((data) => {
                setUsers(data);
                setLoading(false);
            })
            .catch((error) => {
                console.error("Error fetching users:", error);
                setLoading(false);
            });
    }, []);

    return (
        <div className="admin-container">
            <AdminSidebar />

            <main className="content">
                <h2>All Users List</h2>

                {loading ? (
                    <p>Loading Users...</p>
                ) : (
                    <table className="items-table">
                        <thead>
                            <tr>
                                <th>id</th>
                                <th>Name</th>
                                <th>email</th>
                                <th>Delete</th>
                            </tr>
                        </thead>

                        <tbody>
                            {Users.map((user) => (
                                <tr key={user.id}>
                                    <td>
                                        {user.id}
                                    </td>
                                    <td>{user.name}</td>
                                    <td>{user.email}</td>
                                    <td
                                        className="delete-action"
                                        onClick={() => handleDelete(user.id)}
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

export default ListUsers;
