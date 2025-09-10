import { useEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import axios from "axios";

export default function Checkout({ setCartItems }) {
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [address, setAddress] = useState(null);

  const navigate = useNavigate();
  const location = useLocation();
  const { user, cartItems: locationCartItems, total } = location.state || {};

  // Fallback to localStorage if cartItems not in location.state
  const cartItems = locationCartItems || JSON.parse(localStorage.getItem("cartItems") || "[]");

  // Redirect if cart is empty
  useEffect(() => {
    if (!cartItems || cartItems.length === 0) {
      navigate("/order");
    }
  }, [cartItems, navigate]);

  // Load address + fetch orders
  useEffect(() => {
    const storedAddress = localStorage.getItem("selectedAddress");
    if (storedAddress) setAddress(JSON.parse(storedAddress));

    axios
      .get("http://localhost:3000/api/orders", {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      })
      .then((res) => {
        setOrder(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      });
  }, []);

  // Place order
  const placeOrder = async () => {
    if (!user || !user.id) {
      alert("User not found. Please log in again.");
      navigate("/login");
      return;
    }

    if (!cartItems || cartItems.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    if (!address) {
      alert("Please select a delivery address before placing your order.");
      return;
    }

    try {
      const response = await axios.post(
        "http://localhost:3000/api/orders",
        {
          userId: user.id,
          placedBy: user.isAdmin ? "admin" : "user", // 👈 NEW
          products: cartItems.map((item) => ({
            productId: item.productId._id,
            name: item.productId.name || item.productId.heading,
            price: item.productId.price,
            src: item.productId.src,
            quantity: item.quantity,
          })),
          amount: total,
          Address: address,
        },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        }
      );

      console.log("✅ Order created:", response.data);

      // Clear cart safely
      if (typeof setCartItems === "function") {
        setCartItems([]);
      }
      localStorage.removeItem("cartItems"); // clear localStorage cart
      window.dispatchEvent(new Event("cartUpdate"));

      navigate("/Checkout", { state: { order: response.data } });
    } catch (err) {
      console.error("❌ Error placing order:", err.response?.data || err.message);
      alert(err.response?.data?.message || "Failed to place order. Please try again.");
    }
  };

  if (loading) return <p>Loading your order...</p>;
  if (error) return <p className="text-danger">{error}</p>;

  return (
    <div className="container my-5">
      <h1>Your Order</h1>

      <button
        className="btn btn-primary d-flex align-items-center gap-2 shadow-sm px-4 py-2 rounded-pill"
        onClick={() => navigate("/adspages")}
      >
        <i className="bi bi-geo-alt-fill"></i>
        Add / Change Address
      </button>

      {address && (
        <div className="alert alert-light border mb-4">
          <h5>Delivery Address</h5>
          <p>{address.street}</p>
          <p>
            {address.city}, {address.state}, {address.postalCode}
          </p>
          <p>{address.country}</p>
        </div>
      )}

      {cartItems?.length > 0 ? (
        <>
          <ul className="list-group mb-4">
            {cartItems.map((item) => (
              <li
                key={item.productId._id}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                {item.productId.src && (
                  <img
                    src={item.productId.src}
                    alt={item.productId.name || item.productId.heading}
                    style={{ width: "60px", height: "60px", objectFit: "cover", borderRadius: "8px" }}
                  />
                )}
                <div>
                  <p className="fw-medium mb-1">{item.productId.name || item.productId.heading}</p>
                  <small className="text-muted">
                    Qty: {item.quantity} × ₹{item.productId.price}
                  </small>
                </div>
                <span className="fw-semibold">₹{item.quantity * item.productId.price}</span>
              </li>
            ))}
          </ul>

          <div className="d-flex justify-content-between fw-bold fs-5 border-top pt-3">
            <span>Total</span>
            <span>₹{total}</span>
          </div>

          <button onClick={placeOrder} className="btn btn-primary btn-lg w-100 mt-4">
            Place Order
          </button>
        </>
      ) : (
        <div className="alert alert-info text-center">Your cart is empty.</div>
      )}
    </div>
  );
} 