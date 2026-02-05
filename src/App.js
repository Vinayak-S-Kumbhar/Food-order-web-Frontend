import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import AddItem from "./admin/AddItem";
import ListItems from "./admin/ListItems";
import Orders from "./admin/Orders";
import Users from "./admin/Users";
import Messages from "./admin/Messeges";
import AdminSidebar from "./components/AdminSidebar";

import Home from "./pages/Home";
import MenuItems from "./pages/MenuItems";
import Menu from "./pages/Menu";
import ContactUs from "./pages/ContactUs";
import Navbar from "./components/Navbar";
import AuthModal from "./components/AuthModal";
import CartPage from "./pages/CartPage";
import Footer from "./components/Footer";
import Order from "./pages/Order";
import MyOrders from "./pages/MyOrders";

function App() {
  const [showAuth, setShowAuth] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // ✅ Check login status on page refresh
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsLoggedIn(true);
    }
  }, []);

  return (
    <BrowserRouter>
      <Navbar
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
        onSignInClick={() => setShowAuth(true)}
      />

      {showAuth && (
        <AuthModal
          onClose={() => setShowAuth(false)}
          setIsLoggedIn={setIsLoggedIn}
        />
      )}

      <Routes>
        {/* ADMIN ROUTES */}
        <Route path="/admin/additem" element={<AddItem />} />
        <Route path="/admin/listitems" element={<ListItems />} />
        <Route path="/admin/orders" element={<Orders />} />
        <Route path="/admin/users" element={<Users />} />
        <Route path="/admin/messages" element={<Messages />} />
        <Route path="/admin" element={<AdminSidebar />} />

        {/* USER ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/menu" element={<Menu />} />
        <Route path="/menu/:category" element={<MenuItems />} />
        <Route path="/contact" element={<ContactUs />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/order" element={<Order />} />
        <Route path="/my-orders" element={<MyOrders />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
}

export default App;


