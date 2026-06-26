import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { authApi } from '../api/authApi';

export function AccountLogin() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState(''); // Добавлено состояние
    const [error, setError] = useState(''); // Для вывода ошибок

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        try {
            const data = await authApi.login({ email, password });
            login(data.email, data.role as 'Admin' | 'User');
            navigate('/');
        } catch (err: any) {
            setError(err.response?.data?.errors?.[0] || "Invalid login attempt.");
        }
    };

    return (
        <div style={{maxWidth: '400px', margin: '0 auto'}}>
            <h2>Login</h2>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <form onSubmit={handleLogin}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                {/* Выбор роли удален */}
                <button type="submit" className="btn" style={{width: '100%', marginTop: '10px'}}>Log in</button>
            </form>
        </div>
    );
}

export function AccountRegister() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [error, setError] = useState('');

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (password !== confirmPassword) {
            setError("Passwords do not match.");
            return;
        }
        try {
            await authApi.register({ email, password, confirmPassword });
            navigate('/account/login'); // При успехе кидаем на логин
        } catch (err: any) {
            setError(err.response?.data?.errors?.[0] || "Registration failed.");
        }
    };

    return (
        <div style={{maxWidth: '400px', margin: '0 auto'}}>
            <h2>Register</h2>
            {error && <p style={{color: 'red'}}>{error}</p>}
            <form onSubmit={handleRegister}>
                <div className="form-group">
                    <label>Email</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Password</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
                </div>
                <div className="form-group">
                    <label>Confirm Password</label>
                    <input type="password" value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} required />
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

    const handleLogout = async () => {
        await authApi.logout();
        logout();
        navigate('/');
    };

    return (
        <div>
            <h2>Profile</h2>
            <p><strong>Email:</strong> {user.email}</p>
            <p><strong>Role:</strong> {user.role}</p>
            <button onClick={handleLogout} className="btn btn-secondary">Log out</button>
        </div>
    );
}
