import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const navigate = useNavigate();
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        domain: '',
        phoneNumber: '',
        gender: 'Male',
        password: '',
        confirmPassword: '',
        role: 'Student' // Default to Student, or allow selection
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            alert("Passwords do not match");
            return;
        }

        try {
            await axios.post('http://localhost:5000/api/auth/register', formData);
            alert('Registration Successful! Please Login.');
            navigate('/');
        } catch (err) {
            alert(err.response?.data?.message || 'Registration failed');
        }
    };

    return (
        <div className="container">
            <div className="card fade-in" style={{ maxWidth: '600px' }}>
                <h2>Registration</h2>
                <form onSubmit={handleSubmit}>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>First Name</label>
                            <input name="firstName" onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Last Name (Optional)</label>
                            <input name="lastName" onChange={handleChange} />
                        </div>
                    </div>

                    <div className="form-group">
                        <label>Email ID</label>
                        <input type="email" name="email" onChange={handleChange} required />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Domain</label>
                            <input name="domain" placeholder="e.g. CS, Eng" onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Role</label>
                            <select name="role" onChange={handleChange} value={formData.role}>
                                <option value="Student">Student</option>
                                <option value="Admin">Admin</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Phone Number</label>
                            <input name="phoneNumber" onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Gender</label>
                            <select name="gender" onChange={handleChange}>
                                <option value="Male">Male</option>
                                <option value="Female">Female</option>
                                <option value="Other">Other</option>
                            </select>
                        </div>
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" name="password" onChange={handleChange} required />
                        </div>
                        <div className="form-group">
                            <label>Confirm Password</label>
                            <input type="password" name="confirmPassword" onChange={handleChange} required />
                        </div>
                    </div>

                    <button type="submit" className="btn">Register</button>
                </form>
                <div style={{ textAlign: 'center' }}>
                    <Link to="/" className="link">Back to Login</Link>
                </div>
            </div>
        </div>
    );
};

export default Register;
