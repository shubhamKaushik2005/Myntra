import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./About.css";

function About() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dd, setData] = useState({});
  const [mainImage, setMainImage] = useState("");
  const [showAlert, setShowAlert] = useState(false);
  const [timeLeft, setTimeLeft] = useState(2 * 60 * 60); // 2 hours in seconds
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if user is logged in
    const token = localStorage.getItem('token');
    const userData = JSON.parse(localStorage.getItem('userData') || 'null');
    
    if (token && userData) {
      setUser(userData);
    }

    axios
      .get(`http://localhost:3000/api/products/data/${id}`)
      .then((res) => {
        setData(res.data);
        if (Array.isArray(res.data.images) && res.data.images.length > 0) {
          setMainImage(res.data.images[0]);
        } else if (res.data.src) {
          setMainImage(res.data.src);
        }
      })
      .catch((err) => console.log(err));
  }, [id]);

  // Countdown timer
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const formatTime = (seconds) => {
    const h = String(Math.floor(seconds / 3600)).padStart(2, "0");
    const m = String(Math.floor((seconds % 3600) / 60)).padStart(2, "0");
    const s = String(seconds % 60).padStart(2, "0");
    return `${h}h : ${m}m : ${s}s`;
  };

  const handleThumbnailClick = (img) => {
    setMainImage(img);
  };

  const handleAddToCart = async () => {
    if (!user) {
      alert('Please log in to add items to cart.');
      navigate('/login');
      return;
    }

    try {
      await axios.post('http://localhost:3000/api/cart/add', {
        userId: user.id,
        productId: id,
        quantity: 1,
      });
      
      setShowAlert(true);
      setTimeout(() => setShowAlert(false), 2000);
      
      // Notify other components about cart update
      window.dispatchEvent(new Event('cartUpdate'));
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart');
    }
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {/* LEFT SIDE */}
        <div className="col-md-6 text-center">
          <img
            src={mainImage}
            alt={dd.name}
            className="img-fluid rounded border mb-3"
            style={{ maxHeight: "400px" }}
          />
          <div className="d-flex flex-wrap justify-content-center">
            {(dd.images || []).map((img, idx) => (
              <img
                key={idx}
                src={img}
                alt={`Thumbnail ${idx + 1}`}
                onClick={() => handleThumbnailClick(img)}
                className={`img-thumbnail m-1 ${
                  mainImage === img ? "border-primary" : ""
                }`}
                style={{
                  width: "70px",
                  height: "70px",
                  objectFit: "cover",
                  cursor: "pointer",
                }}
              />
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="col-md-6">
          <h3 className="fw-bold">{dd.heading}</h3>
          <p className="text-muted">{dd.desc}</p>

          {/* Rating */}
          <div className="d-flex align-items-center mb-2">
            <span className="badge bg-success me-2">
              {dd.rating || "4.4"} ★
            </span>
            <span className="text-muted">
              {dd.reviews || "1.6k"} Ratings
            </span>
          </div>

          {/* Price & Discount */}
          <div className="mb-2">
            <span className="fs-4 fw-bold text-dark">₹{dd.price}</span>{" "}
            <span className="text-muted text-decoration-line-through">
              ₹{dd.mrp || "2290"}
            </span>{" "}
            <span className="text-warning fw-bold">
              ({dd.discount || "70% OFF"})
            </span>
          </div>
          <p className="text-success">inclusive of all taxes</p>

          {/* Offer Timer */}
          <div className="bg-light p-2 rounded d-inline-block mb-3">
            <strong className="text-danger">OFFER ENDS IN </strong>
            <span className="text-danger">{formatTime(timeLeft)}</span>
          </div>

          {/* Size Selector */}
          <div className="mb-3">
            <strong>Select Size</strong>
            <div className="mt-2">
              {(dd.sizes || ["S", "M", "L"]).map((size, idx) => (
                <button
                  key={idx}
                  className="btn btn-outline-dark me-2 mb-2"
                  style={{ borderRadius: "20px", minWidth: "60px" }}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Buttons */}
          <div className="d-flex gap-2">
            <button
              className="btn btn-danger flex-fill"
              style={{ borderRadius: "0" }}
              onClick={handleAddToCart}
            >
              ADD TO BAG
            </button>
            {/* <button
              className="btn btn-outline-dark flex-fill"
              style={{ borderRadius: "0" }}
            >
              ♥ WISHLIST
            </button> */}
          </div>

          {showAlert && (
            <div
              className="alert alert-success mt-3 text-center rounded-pill"
              role="alert"
            >
              Item added to cart!
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default About;
