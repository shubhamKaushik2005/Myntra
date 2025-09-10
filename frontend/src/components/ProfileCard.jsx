import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import './ProfileCard.css'; // Hover effect styles

function ProfileCard({ data }) {
    const { src, heading, desc, price, _id, name, category } = data;
    const [showAlert, setShowAlert] = useState(false);
    const [user, setUser] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        const token = localStorage.getItem('token');
        const userData = JSON.parse(localStorage.getItem('userData') || '{}');
        if (token && userData.id) {
            setUser(userData);
        }
    }, []);

    const handleAddToCart = async () => {
        if (!user) {
            // alert('Please log in to add items to cart.');
            navigate('/cart');
            return;
        }

        try {
            await axios.post('http://localhost:3000/api/cart/add', {
                userId: user.id,
                productId: _id,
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
        <div className="col-3">
            <div className="card profile-card-hover" style={{ width: '18rem' }}>
                <Link to={`/about/${_id}`}>
                    <img
                        src={src}
                        alt="Profile"
                        className="card-img-top"
                        style={{
                            height: '400px',
                            width: '100%',
                            objectFit: 'cover',
                            display: 'block',
                        }}
                    />
                </Link>
                <div className="card-body">
                    <h5 className="card-title">
                        <Link to={`/about/${_id}`} className="text-decoration-none text-dark">
                            {heading || name ? `${(heading || name).substring(0, 15)}...` : 'No Title'}
                        </Link>
                    </h5>
                    <p className="card-text">
                        {desc ? <i>{desc.substring(0, 20)}...</i> : <b>Desc not found</b>}
                    </p>
                    <p className="card-text">
                        {price ? <b>Price: ₹{price}</b> : <span>Price not available</span>}
                    </p>
                    <button className="btn btn-primary" onClick={handleAddToCart}>
                        Add To Cart
                    </button>
                    {showAlert && (
                        <div className="alert alert-success mt-2" role="alert">
                            Item added to cart!
                        </div>
                    )}
                </div>
            </div>
            <br />
        </div>
    );
}

export default ProfileCard;
