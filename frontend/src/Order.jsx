import { useState, useEffect } from "react";
import axios from "axios";
import "./OrderList.css";

export default function OrderList() {
  const [orders, setOrders] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);

  // get logged in user from localStorage
  const user = JSON.parse(localStorage.getItem("user")) || null;
  const token = localStorage.getItem("token");

  const fetchOrders = async () => {
    try {
      const res = await axios.get("http://localhost:3000/api/orders/find", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      // Filter out orders placed by admin
      const userOrders = res.data.filter((order) => order.placedBy !== "admin");
      setOrders(userOrders);
      console.log("Fetched user orders:", userOrders);
    } catch (err) {
      console.error("Error fetching orders:", err);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  return (
    <div className="order-list-container">
      <h1 className="order-list-title">My Orders</h1>

      {orders.length === 0 ? (
        <p>No orders found.</p>
      ) : (
        <div className="order-list">
          {orders.map((order) => (
            <div key={order._id} className="order-card">
              <div className="order-header">
                <p>
                  <strong>Order ID:</strong> {order._id}
                </p>
                <span className="order-status">{order.status}</span>
              </div>

              <p>
                <strong>Total:</strong> ${order.amount}
              </p>

              <p>
                <strong>Address:</strong>{" "}
                {order.Address?.street}, {order.Address?.city},{" "}
                {order.Address?.zip}
              </p>

              {/* Products Section */}
              <div className="products-section">
                <strong>Products:</strong>
                <ul className="products-list">
                  {order.products?.map((prod, idx) => (
                    <li
                      key={idx}
                      className="product-item"
                      onClick={() => setSelectedProduct(prod)}
                      style={{ cursor: "pointer" }}
                    >
                      {prod.src && (
                        <div className="product-img-wrapper">
                          <img
                            src={prod.src}
                            alt={prod.name}
                            className="product-img"
                          />
                        </div>
                      )}
                      <span className="product-info">
                        {prod.name} (x{prod.quantity}) - ${prod.price}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <p className="order-date">
                Placed on:{" "}
                {order.createdAt
                  ? new Date(order.createdAt).toLocaleString()
                  : "N/A"}
              </p>
            </div>
          ))}
        </div>
      )}

      {/* Product Details Modal */}
      {selectedProduct && (
        <div
          className="product-details-overlay"
          onClick={() => setSelectedProduct(null)}
        >
          <div
            className="product-details"
            onClick={(e) => e.stopPropagation()}
          >
            <h2>{selectedProduct.name}</h2>
            {selectedProduct.src && (
              <img
                src={selectedProduct.src}
                alt={selectedProduct.name}
                className="product-detail-img"
              />
            )}
            <p>
              <strong>Price:</strong> ${selectedProduct.price}
            </p>
            <p>
              <strong>Quantity:</strong> {selectedProduct.quantity}
            </p>
            <p>
              <strong>Description:</strong>{" "}
              {selectedProduct.description || "No description available"}
            </p>
            <button onClick={() => setSelectedProduct(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
