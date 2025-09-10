import React, { useState } from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import 'bootstrap/dist/css/bootstrap.min.css';
import './login.css';

function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:3000/api/login', { email, password });
            const { token, user } = res.data;
            localStorage.setItem('token', token);
            localStorage.setItem('userData', JSON.stringify(user));
            // Dispatch custom event to notify Nav component
            window.dispatchEvent(new Event('userAuthChange'));
            navigate('/');
        } catch (err) {
            console.error(err);
        }
    };

    return (
        <div className="login-container">
            <div className="glass-card">
                <h2 className="text-center mb-4">Login to Your Account</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-3">
                        <input
                            type="email"
                            className="form-control glass-input"
                            placeholder="Email ID"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3">
                        <input
                            type="password"
                            className="form-control glass-input"
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                        />
                    </div>

                    <div className="mb-3 d-flex justify-content-between align-items-center">
                        <div className="form-check">
                            <input type="checkbox" className="form-check-input" id="rememberMe" />
                            <label className="form-check-label text-dark" htmlFor="rememberMe">Remember me</label>
                        </div>
                        {/* <a href="#" className="link-dark">Forgot password?</a> */}
                    </div>

                    <button
                        type="submit"
                        className="btn text-white d-block mx-auto"
                        style={{ backgroundColor: '#800080' }}
                    >
                        LOGIN
                    </button>

                    <div className="text-center mt-3">
                        <Link to="/signup" className="link-dark">Don't have an account? Sign up</Link>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Login;
