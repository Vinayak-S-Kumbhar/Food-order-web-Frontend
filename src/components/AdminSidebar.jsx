import { NavLink } from "react-router-dom";
import "./cssFile/AdminSidebar.css";
import { FaUserCircle } from "react-icons/fa";

const AdminSidebar = () => {
    return (
        <aside className="sidebar">
            {/* <h2 className="logo">Tomato.</h2> */}
            <p className="sub">Admin Panel</p>

            <NavLink
                to="/admin/additem"
                className={({ isActive }) =>
                    isActive ? "nav-btn active" : "nav-btn"
                }
            >
                ➕ Add Items
            </NavLink>

            <NavLink
                to="/admin/listitems"
                className={({ isActive }) =>
                    isActive ? "nav-btn active" : "nav-btn"
                }
            >
                📋 List Items
            </NavLink>

            <NavLink
                to="/admin/orders"
                className={({ isActive }) =>
                    isActive ? "nav-btn active" : "nav-btn"
                }
            >
                🛒 Orders
            </NavLink>
            <NavLink
                to="/admin/users"
                className={({ isActive }) =>
                    isActive ? "nav-btn active" : "nav-btn"
                }
            ><FaUserCircle
                    className="profile-icon"
                    size={20}
                />
                <p className="user-p">Users</p>
            </NavLink>
            <NavLink
                to="/admin/messages"
                className={({ isActive }) =>
                    isActive ? "nav-btn active" : "nav-btn"
                }
            >
                📩 Messages
            </NavLink>
        </aside>
    );
};

export default AdminSidebar;
