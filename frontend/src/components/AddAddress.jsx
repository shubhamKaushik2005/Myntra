// src/pages/AddAddress.jsx
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function AddAddress() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "",
    isDefault: false,
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setForm({
      ...form,
      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const token = localStorage.getItem("token");
      await axios.post("http://localhost:3000/api/address", form, {
        headers: { Authorization: `Bearer ${token}` },
      });
      navigate("/adspages");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container py-5">
      <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
          <div className="card shadow-lg border-0 rounded-4">
            <div className="card-body p-5">
              {/* Title */}
              <h2 className="mb-4 text-center fw-bold text-primary">
                <i className="bi bi-geo-alt-fill me-2"></i> Add New Address
              </h2>

              {/* Error Alert */}
              {error && (
                <div className="alert alert-danger d-flex align-items-center">
                  <i className="bi bi-exclamation-triangle-fill me-2"></i>
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit}>
                <div className="mb-3">
                  <label className="form-label fw-semibold">Street</label>
                  <input
                    type="text"
                    name="street"
                    value={form.street}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="123 Main St"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">City</label>
                  <input
                    type="text"
                    name="city"
                    value={form.city}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="New York"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">State</label>
                  <input
                    type="text"
                    name="state"
                    value={form.state}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="NY"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Postal Code</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={form.postalCode}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="10001"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label fw-semibold">Country</label>
                  <input
                    type="text"
                    name="country"
                    value={form.country}
                    onChange={handleChange}
                    required
                    className="form-control"
                    placeholder="United States"
                  />
                </div>

                {/* Checkbox */}
                <div className="form-check mb-4">
                  <input
                    type="checkbox"
                    className="form-check-input"
                    id="isDefault"
                    name="isDefault"
                    checked={form.isDefault}
                    onChange={handleChange}
                  />
                  <label className="form-check-label" htmlFor="isDefault">
                    Set as default address
                  </label>
                </div>

                {/* Actions */}
                <div className="d-grid gap-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary btn-lg rounded-3"
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
                          role="status"
                          aria-hidden="true"
                        ></span>
                        Saving...
                      </>
                    ) : (
                      <>
                        <i className="bi bi-save me-2"></i> Save Address
                      </>
                    )}
                  </button>

                  <button
                    type="button"
                    className="btn btn-outline-secondary btn-lg rounded-3"
                    onClick={() => navigate("/adspages")}
                  >
                    <i className="bi bi-arrow-left me-2"></i> Cancel
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
