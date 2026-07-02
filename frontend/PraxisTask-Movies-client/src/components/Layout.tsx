import React from 'react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export function Layout() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = (e: React.FormEvent) => {
        e.preventDefault();
        logout();
        navigate('/');
    };

    return (
        <div style={{maxWidth: '1000px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif'}}>
            <nav style={{borderBottom: '1px solid #ccc', paddingBottom: '10px', marginBottom: '20px'}}>
                <ul style={{display: 'flex', gap: '15px', listStyle: 'none', margin: 0, padding: 0, alignItems: 'center'}}>
                    <li><Link to="/">Home</Link></li>
                    <li><Link to="/movies">Movies</Link></li>
                    <li><Link to="/directors">Directors</Link></li>
                    <li><Link to="/genres">Genres</Link></li>
                    <li><Link to="/halls">Halls</Link></li>
                    <li><Link to="/screenings">Screenings</Link></li>
                    
                    {user?.role === 'Admin' && (
                        <li style={{marginLeft: 'auto'}}><Link to="/admin" style={{fontWeight: 'bold'}}>Admin Panel</Link></li>
                    )}
                    
                    {user ? (
                        <>
                            <li style={user.role !== 'Admin' ? {marginLeft: 'auto'} : {}}><Link to="/account/profile">Hello {user.email}!</Link></li>
                            <li>
                                <form onSubmit={handleLogout} style={{margin: 0}}>
                                    <button type="submit" style={{background: 'none', border: 'none', color: '#007bff', cursor: 'pointer', textDecoration: 'underline', padding: 0, font: 'inherit'}}>Logout</button>
                                </form>
                            </li>
                        </>
                    ) : (
                        <>
                            <li style={{marginLeft: 'auto'}}><Link to="/account/register">Register</Link></li>
                            <li><Link to="/account/login">Login</Link></li>
                        </>
                    )}
                </ul>
            </nav>
            <main>
                <Outlet />
            </main>
            <footer style={{marginTop: '40px', borderTop: '1px solid #ccc', paddingTop: '10px', textAlign: 'center'}}>
                <Link to="/privacy">Privacy</Link> &copy; 2026 PraxisTask Movies
            </footer>
        </div>
    );
}
