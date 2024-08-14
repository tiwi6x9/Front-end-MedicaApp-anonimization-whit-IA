import React, { createContext, useContext, useState, useEffect } from 'react';
import AuthService from './components/services/AuthService';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(AuthService.isAuthenticated());

    useEffect(() => {
        const token = AuthService.getToken();
        if (token && !AuthService.isTokenExpired()) {
            const userData = AuthService.obtenerDatosToken(token);
            setUser(userData);
            setIsAuthenticated(true);
        } else {
            AuthService.logout();
        }
    }, []);

    const login = async (email, password) => {
        try {
            const token = await AuthService.login(email, password);
            setUser(AuthService.obtenerDatosToken(token));
            setIsAuthenticated(true);
        } catch (error) {
            console.error('Login error', error);
            setIsAuthenticated(false);
        }
    };

    const logout = () => {
        AuthService.logout();
        setUser(null);
        setIsAuthenticated(false);
    };

    const hasRole = (role) => {
        return user?.authorities?.includes(role);
    };

    return (
        <AuthContext.Provider value={{ isAuthenticated, user, login, logout, hasRole }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
