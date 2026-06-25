import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function AccountLogin() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [role, setRole] = useState<'Admin' | 'User'>('User');

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        login(email, role);
        navigate('/');
    };

    return (
        <div style={{maxWidth: '400px', margin: '0 auto'}}>
            <h2>Login</h2>
            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" required />
                </div>
                <div className="form-group">
                    <label>Role (for testing)</label>
                    <select value={role} onChange={e => setRole(e.target.value as 'Admin' | 'User')} style={{width: '100%', padding: '8px', border: '1px solid #ccc', borderRadius: '4px'}}>
                        <option value="User">User</option>
                        <option value="Admin">Admin</option>
                    </select>
                </div>
                <button type="submit" className="btn" style={{width: '100%', marginTop: '10px'}}>Log in</button>
            </form>
        </div>
    );
}

export function AccountRegister() {
    const navigate = useNavigate();
    const handleRegister = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/account/login');
    };

    return (
        <div style={{maxWidth: '400px', margin: '0 auto'}}>
            <h2>Register</h2>
            <form onSubmit={handleRegister}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" required />
                </div>
                <button type="submit" className="btn" style={{width: '100%'}}>Register</button>
            </form>
        </div>
    );
}

export function AccountProfile() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    
    if (!user) {
        return <div>You must be logged in to view profile.</div>;
    }

    return (
        <div>
            <h2>Profile</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <button onClick={() => { logout(); navigate('/'); }} className="btn btn-secondary">Log out</button>
        </div>
    );
}
