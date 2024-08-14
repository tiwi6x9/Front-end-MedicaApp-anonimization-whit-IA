// src/guards/AuthGuard.js
import { Navigate, useLocation } from 'react-router-dom';
import AuthService from '../services/AuthService'; // Importa tu AuthService

const AuthGuard = ({ children }) => {
    const location = useLocation();

    if (!AuthService.isAuthenticated()) {
        return <Navigate to="/login" state={{ from: location }} />;
    }

    return children;
};

export default AuthGuard;
