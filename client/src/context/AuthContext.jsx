import React from 'react'
import { useEffect } from 'react';
import { useState } from 'react';
import { createContext } from 'react'

export const AuthContext = createContext();

export const AuthProvider = ({children}) => {
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [user, setUser] = useState(null)
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        const storedToken = localStorage.getItem('token');

        if (!storedUser || !storedToken || storedToken === 'null' || storedToken === 'undefined') {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
            return;
        }

        try {
            setUser(JSON.parse(storedUser));
            setIsAuthenticated(true);
        } catch {
            localStorage.removeItem('user');
            localStorage.removeItem('token');
        }
    }, [])

    const loginUser = (userData) => {
        localStorage.setItem('user', JSON.stringify(userData))
        setUser(userData)
        setIsAuthenticated(true);
    }

    const logout = () => {
        localStorage.removeItem('user')
        localStorage.removeItem('token')
        setIsAuthenticated(false)
        setUser(null)
    }

return(

    <AuthContext.Provider value={{isAuthenticated, user, loginUser, logout}}>
        {children}
    </AuthContext.Provider>
)

}
