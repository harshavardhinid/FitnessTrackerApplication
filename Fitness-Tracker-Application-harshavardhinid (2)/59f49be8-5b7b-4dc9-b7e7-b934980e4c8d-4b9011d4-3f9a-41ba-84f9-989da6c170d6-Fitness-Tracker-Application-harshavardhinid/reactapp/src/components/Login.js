// import React, { useState } from 'react';
// import { useAuth } from '../contexts/AuthContext';
// import { useNavigate, Link } from 'react-router-dom';
// import './AuthForm.css';const Login = () => {    
//     const [username, setUsername] = useState('');    
//     const [password, setPassword] = useState('');    
//     const { login } = useAuth();    
//     const navigate = useNavigate();    
//     const handleSubmit = (e) => {        
//         e.preventDefault();        
//         // Add API call here for real authentication        
//         login({ username, password });        
//         navigate('/');    };    return (        <div className="auth-container">            <h2>Sign In</h2>            <form onSubmit={handleSubmit}>                <div className="form-group">                    <label>Username</label>                    <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />                </div>                <div className="form-group">                    <label>Password</label>                    <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />                </div>                <button type="submit">Login</button>            </form>            <p className="auth-switch">                Don't have an account? <Link to="/register">Register</Link>            </p>        </div>    );};export default Login;

import React, { useState } from 'react';
// You should create a new CSS file for this component for better styling// import './AuthForm.css'; 
const Login = ({ onLogin }) => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const handleSubmit = (e) => {
        e.preventDefault();
        if (username && password) {
            onLogin(username);
        }
        else {
            alert('Please enter username and password');
        }
    };
    return (

        <div
            className="app-container" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <main className="main-content" style={{ flex: '1', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <div
                    style={{ maxWidth: '400px', width: '100%', textAlign: 'center' }}>
                    <h2>Sign In</h2>
                    <form onSubmit={handleSubmit}>
                        <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
                            <label>Username</label>
                            <input
                                type="text"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                            />
                        </div>
                        <div style={{ marginBottom: '1rem', textAlign: 'left' }}>
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                style={{ width: '100%', padding: '0.5rem', marginTop: '0.5rem' }}
                            />
                        </div>
                        <button type="submit" style={{ width: '100%', padding: '0.75rem' }}>Login</button>
                    </form>
                </div>
            </main>
        </div>
    );
};
export default Login;