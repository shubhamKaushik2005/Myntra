import React, { useState, useEffect } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";

const API_URL = "http://localhost:3000/api/address"; // adjust as needed

export default function Address() {
  const [addresses, setAddresses] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchAddresses();
  }, []);

  const fetchAddresses = async () => {
    try {
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      setAddresses(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm("Delete this address?")) {
      try {
        await axios.delete(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        });
        fetchAddresses();
      } catch (err) {
        console.error(err);
      }
    }
  };

  const handleSelect = (address) => {
    localStorage.setItem("selectedAddress", JSON.stringify(address));
    navigate("/adspages");
  };

  return (
    <div className="container py-5">
      {/* Header */}
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h2 className="fw-bold text-primary">Saved Addresses</h2>
        <Link to="/addaddress" className="btn btn-success">
          <i className="bi bi-plus-circle me-2"></i> Add Address
        </Link>
      </div>

      {/* Address List */}
      {addresses.length === 0 ? (
        <div className="alert alert-info text-center shadow-sm">
          <i className="bi bi-info-circle me-2"></i> No addresses saved yet.
        </div>
      ) : (
        <div className="list-group shadow-sm">
          {addresses.map((addr) => (
            <div
              key={addr._id}
              className="list-group-item d-flex justify-content-between align-items-start border rounded mb-3 p-3 shadow-sm"
            >
              {/* Address Info */}
              <div>
                <h5 className="mb-1 text-dark">{addr.street}</h5>
                <p className="mb-1 text-muted small">
                  {addr.city}, {addr.state}, {addr.postalCode}
                </p>
                <span className="badge bg-light text-dark">
                  {addr.country}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="d-flex flex-column gap-2">
                <Link
                  to={`/address/edit/${addr._id}`}
                  className="btn btn-sm btn-outline-secondary"
                >
                  <i className="bi bi-pencil-square me-1"></i> Edit
                </Link>
                <button
                  onClick={() => handleDelete(addr._id)}
                  className="btn btn-sm btn-outline-danger"
                >
                  <i className="bi bi-trash me-1"></i> Delete
                </button>
                <button
                  onClick={() => handleSelect(addr)}
                  className="btn btn-sm btn-primary"
                >
                  <i className="bi bi-check-circle me-1"></i> Select
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
