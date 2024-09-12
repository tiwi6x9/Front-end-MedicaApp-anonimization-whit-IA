import React, { useEffect, useState } from 'react';
import AuthService from '../services/AuthService';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import './Profile.css';
import Sidebar from '../siddebar/sidebar';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaSyncAlt, FaSave, FaTimes } from 'react-icons/fa'; // Importar íconos

const Profile = () => {
    const [user, setUser] = useState(null);
    const [editableUser, setEditableUser] = useState({
        nombre: '',
        apellido: '',
        email: '',
        cedula: '',
        telefono: '',
        direccion: ''
    });
    const [isEditing, setIsEditing] = useState(false); // Estado para controlar la edición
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
                setEditableUser(response.data); // Inicializar los datos editables
            } catch (error) {
                console.error('Error fetching user data:', error);
            }
        };

        fetchUserData();
    }, [email, navigate]);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setEditableUser({ ...editableUser, [name]: value });
    };

    const handleSaveChanges = async () => {
        try {
            await AuthService.updateUserbyEmail(email, editableUser); // Actualizar usuario

            // Volver a obtener los datos actualizados
            const response = await axios.get(`http://localhost:9091/api/user/${email}`, {
                headers: {
                    Authorization: `Bearer ${AuthService.getCurrentUser().accessToken}`
                }
            });

            setUser(response.data); // Actualizar el estado con los datos más recientes
            setIsEditing(false); // Deshabilitar la edición
            alert('Usuario actualizado con éxito');
        } catch (error) {
            console.error('Error updating user:', error);
            alert('Error al actualizar el usuario');
        }
    };

    const handleEditToggle = () => {
        setIsEditing(true); // Habilitar edición
    };

    const handleCancelEdit = () => {
        setEditableUser(user); // Restablecer los datos editables al estado inicial
        setIsEditing(false); // Deshabilitar la edición
    };

    if (!user) {
        return <div>Loading...</div>;
    }

    return (
        <div className="profile-container">
            <Sidebar />
            <div className="profile-card">
                <h1 className="profile-header"><FaUser className="header-icon" /> User Profile</h1>
                <div className="profile-info-container">
                    <div className="profile-info-row">
                        <FaUser className="profile-icon" />
                        <label className="profile-label">Name:</label>
                        {isEditing ? (
                            <input
                                type="text"
                                name="nombre"
                                value={editableUser.nombre}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <span className="profile-value">{user.nombre}</span>
                        )}
                    </div>
                    <div className="profile-info-row">
                        <FaUser className="profile-icon" />
                        <label className="profile-label">Last Name:</label>
                        {isEditing ? (
                            <input
                                type="text"
                                name="apellido"
                                value={editableUser.apellido}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <span className="profile-value">{user.apellido}</span>
                        )}
                    </div>
                    <div className="profile-info-row">
                        <FaEnvelope className="profile-icon" />
                        <label className="profile-label">Email:</label>
                        <span className="profile-value">{user.email}</span> {/* Email no editable */}
                    </div>
                    <div className="profile-info-row">
                        <FaIdCard className="profile-icon" />
                        <label className="profile-label">Cedula:</label>
                        {isEditing ? (
                            <input
                                type="text"
                                name="cedula"
                                value={editableUser.cedula}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <span className="profile-value">{user.cedula}</span>
                        )}
                    </div>
                    <div className="profile-info-row">
                        <FaPhone className="profile-icon" />
                        <label className="profile-label">Phone:</label>
                        {isEditing ? (
                            <input
                                type="text"
                                name="telefono"
                                value={editableUser.telefono}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <span className="profile-value">{user.telefono}</span>
                        )}
                    </div>
                    <div className="profile-info-row">
                        <FaMapMarkerAlt className="profile-icon" />
                        <label className="profile-label">Address:</label>
                        {isEditing ? (
                            <input
                                type="text"
                                name="direccion"
                                value={editableUser.direccion}
                                onChange={handleInputChange}
                            />
                        ) : (
                            <span className="profile-value">{user.direccion}</span>
                        )}
                    </div>
                    <div className="button-group">
                        {!isEditing ? (
                            <button className="update-button" onClick={handleEditToggle}>
                                <FaSyncAlt className="update-icon" /> Actualizar Usuario
                            </button>
                        ) : (
                            <>
                                <button className="save-button" onClick={handleSaveChanges}>
                                    <FaSave className="save-icon" /> Guardar Cambios
                                </button>
                                <button className="cancel-button" onClick={handleCancelEdit}>
                                    <FaTimes className="cancel-icon" /> Cancelar
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
