import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import './AuthForm.css';const Register = () => {    
    const [username, setUsername] = useState('');    
    const [password, setPassword] = useState('');    
    const [role, setRole] = useState('MEMBER');    
    const navigate = useNavigate();    
    const handleSubmit = (e) => {       
         e.preventDefault();        
         // Add API call here to register the user        
         console.log({ username, password, role });        
         alert('Registration successful! Please log in.');        
         navigate('/login');    
        
        };    
        return (        
        <div className="auth-container">            
        <h2>Create Account</h2>            
        <form onSubmit={handleSubmit}>                
        <div className="form-group">                    
        <label>Username</label>                    
        <input type="text" value={username} onChange={(e) => setUsername(e.target.value)} required />                
        </div>                 
        <div className="form-group">                    
        <label>Password</label>                    
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} required />                
        </div>                
        <div className="form-group">                    
        <label>Role</label>                    
        <select value={role} onChange={(e) => setRole(e.target.value)}>                        
        <option value="MEMBER">Member</option>                        
        <option value="TRAINER">Trainer</option>                    
        </select>                
        </div>                
        <button type="submit">Register</button>            
        </form>            
        <p className="auth-switch">                
        Already have an account? <Link to="/login">Sign In</Link>            
        </p>        
        </div>    
        );
    };
    export default Register;