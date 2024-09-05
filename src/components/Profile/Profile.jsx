import React, { useEffect, useState } from 'react';
import AuthService from '../services/AuthService';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './Profile.css';
import Sidebar from '../siddebar/sidebar';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaSyncAlt } from 'react-icons/fa'; // Importar íconos

const Profile = () => {
    const [user, setUser] = useState(null);
    const { email } = useParams();
    const navigate = useNavigate();

    useEffect(() => {
        const fetchUserData = async () => {
            const currentUser = AuthService.getCurrentUser();

            if (!currentUser || !currentUser.accessToken) {
                console.error('No user is logged in');
                navigate('/login');
                return;
            }

            try {
                const response = await axios.get(`http://localhost:9091/api/user/${email}`, {
                    headers: {
                        Authorization: `Bearer ${currentUser.accessToken}`
                    }
                });
                setUser(response.data);
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        };

        fetchUserData();
    }, [email, navigate]);

    if (!user) {
        return <div>Loading...</div>;
    }

    const handleUpdateUser = () => {
        // Aquí puedes agregar la lógica para actualizar el usuario en el futuro
        alert('Función de actualización de usuario en desarrollo');
    };

    return (
        <div className="profile-container">
            <Sidebar />
            <div className="profile-card">
                <h1 className="profile-header"><FaUser className="header-icon" /> User Profile</h1>
                <div className="profile-info-container">
                    <div className="profile-info-row">
                        <FaUser className="profile-icon" />
                        <label className="profile-label">Name:</label>
                        <span className="profile-value">{user.nombre}</span>
                    </div>
                    <div className="profile-info-row">
                        <FaUser className="profile-icon" />
                        <label className="profile-label">Last Name:</label>
                        <span className="profile-value">{user.apellido}</span>
                    </div>
                    <div className="profile-info-row">
                        <FaEnvelope className="profile-icon" />
                        <label className="profile-label">Email:</label>
                        <span className="profile-value">{user.email}</span>
                    </div>
                    <div className="profile-info-row">
                        <FaIdCard className="profile-icon" />
                        <label className="profile-label">Cedula:</label>
                        <span className="profile-value">{user.cedula}</span>
                    </div>
                    <div className="profile-info-row">
                        <FaPhone className="profile-icon" />
                        <label className="profile-label">Phone:</label>
                        <span className="profile-value">{user.telefono}</span>
                    </div>
                    <div className="profile-info-row">
                        <FaMapMarkerAlt className="profile-icon" />
                        <label className="profile-label">Address:</label>
                        <span className="profile-value">{user.direccion}</span>
                    </div>
                    <button className="update-button" onClick={handleUpdateUser}>
                        <FaSyncAlt className="update-icon" /> Actualizar Usuario
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Profile;
