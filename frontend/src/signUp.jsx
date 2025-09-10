import React, { useState } from 'react';
import axios from 'axios';
import './SignUp.css';
import { Link } from 'react-router-dom';

function SignUp() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [responseMessage, setResponseMessage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    axios
      .post('http://localhost:3000/api', { name, email, password })
      .then((res) => {
        console.log(res.data);
        setResponseMessage('Signup successful!');
      })
      .catch((err) => {
        console.error(err);
        setResponseMessage('Signup failed. Please try again.');
      });
  };

  return (
    <div className="login-container">
      <div className="glass-card">
        <h2 className="signup-title">Sign Up</h2>
        <form className="signup-form" onSubmit={handleSubmit}>
          <input
            type="text"
            className="signup-input glass-input"
            placeholder="Full Name"
            required
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            className="signup-input glass-input"
            placeholder="Email"
            required
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            className="signup-input glass-input"
            placeholder="Password"
            required
            onChange={(e) => setPassword(e.target.value)}
          />
          <button
            type="submit"
            className="btn text-white d-block mx-auto"
            style={{ backgroundColor: '#800080', width: '300px' }}
          >
            Sign Up
          </button>

          <Link
            to="/login"
            className="btn text-white d-block mx-auto"
            style={{ backgroundColor: '#800080', width: '100px' }}
          >
            Login
          </Link>

        </form>
        {responseMessage && <p className="signup-message">{responseMessage}</p>}
      </div>
    </div>
  );
}

export default SignUp;
