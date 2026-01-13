import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const LoginCard = ({ role, title }) => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            // In a real app the generic role check might be backend-side, but explicitly sending expected role for clarity
            const res = await axios.post('http://localhost:5000/api/auth/login', { email, password, role });
            alert(`Logged in as ${res.data.role}`);
            // navigate('/dashboard'); // TODO: Create Dashboard
        } catch (err) {
            alert(err.response?.data?.message || 'Login failed');
        }
    };

    return (
        <div className="card fade-in">
            <h2>{title} Login</h2>
            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label>User ID (Email)</label>
                    <input
                        type="email"
                        placeholder="Enter Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input
                        type="password"
                        placeholder="Enter Password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />
                </div>
                <button type="submit" className="btn">Login</button>
            </form>
            {role === 'Student' && (
                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                    <p style={{ fontSize: '0.8rem', color: '#cbd5e1' }}>Don't have a User ID?</p>
                    <Link to="/register" className="link">Register Here</Link>
                </div>
            )}
        </div>
    );
};

const Home = () => {
    return (
        <div className="container">
            <h1 className="fade-in" style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Attendance Portal</h1>
            <div className="auth-container">
                <LoginCard role="Student" title="Student" />
                <LoginCard role="Admin" title="Admin" />
            </div>
        </div>
    );
};

export default Home;
