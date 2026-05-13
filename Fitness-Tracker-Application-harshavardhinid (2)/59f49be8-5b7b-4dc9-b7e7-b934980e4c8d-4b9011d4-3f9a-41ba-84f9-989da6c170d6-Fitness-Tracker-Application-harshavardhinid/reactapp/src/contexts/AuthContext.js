import React, { createContext, useState, useContext, useEffect } from 'react';
const AuthContext = createContext(null);
export const AuthProvider = ({ children }) => {    
    const [user, setUser] = useState(null);    
    useEffect(() => {        
        // Check local storage for a logged-in user when the app loads        
        const storedUser = localStorage.getItem('fitnessUser');        
        if (storedUser) {            
            setUser(JSON.parse(storedUser));        
        }    
    }, []);    
    const login = (userData) => {        
        // In a real app, you'd get this from your API        
        const mockUser = {            
            username: userData.username,            
            // Simple logic to assign role for demonstration            
            role: userData.username.toLowerCase().includes('trainer') ? 'TRAINER' : 'MEMBER'        
        };        
        localStorage.setItem('fitnessUser', JSON.stringify(mockUser));        
        setUser(mockUser);    
    };    
    const logout = () => {        
        localStorage.removeItem('fitnessUser');        
        setUser(null);    
    };    
    return (        
    <AuthContext.Provider value={{ user, login, logout }}>            
    {children}        
    </AuthContext.Provider>    
    );
};
export const useAuth = () => useContext(AuthContext);