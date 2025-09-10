import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";

const API_URL = "http://localhost:3000/api/address";

export default function UpdateAddress() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: ""
  });

  useEffect(() => {
    const fetchAddress = async () => {
      try {
        const res = await axios.get(`${API_URL}/${id}`, {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
        });
        setForm(res.data);
      } catch (err) {
        console.error("Error fetching address:", err);
      }
    };

    fetchAddress();
  }, [id]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.put(`${API_URL}/${id}`, form, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` }
      });
      navigate("/adspages"); // redirect back to address list
    } catch (err) {
      console.error("Error updating address:", err);
    }
  };

  return (
    <div className="container mt-4" style={{ maxWidth: "600px" }}>
      <form onSubmit={handleSubmit} className="row g-3">
      <h2>Edit Address</h2>
        <div className="col-12">
          <input
            name="street"
            className="form-control"
            placeholder="Street"
            value={form.street}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="city"
            className="form-control"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="state"
            className="form-control"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="postalCode"
            className="form-control"
            placeholder="Postal Code"
            value={form.postalCode}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-md-6">
          <input
            name="country"
            className="form-control"
            placeholder="Country"
            value={form.country}
            onChange={handleChange}
            required
          />
        </div>
        <div className="col-12">
          <button type="submit" className="btn btn-warning">
            Update Address
          </button>
        </div>
      </form>
    </div>
  );
}
