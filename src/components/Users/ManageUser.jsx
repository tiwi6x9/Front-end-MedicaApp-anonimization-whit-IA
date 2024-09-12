import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import './ManageUser.css'; // Asegúrate de tener un archivo CSS con el estilo
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaSave, FaCircle, FaTimes } from 'react-icons/fa'; // Importar íconos
import Sidebar from '../siddebar/sidebar';

const ManageUser = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [formData, setFormData] = useState({
        apellido: '',
        cedula: '',
        direccion: '',
        email: '',
        estado: false,
        estado_token_registro: false,
        latitud: '',
        longitud: '',
        nombre: '',
        revocar_token: false,
        telefono: '',
    });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                setLoading(true);
                const data = await AuthService.getPersonas(); // Aquí necesitas un método para obtener un solo usuario
                const selectedUser = data.find((user) => user.id === parseInt(id));
                setUser(selectedUser);
                setFormData({
                    apellido: selectedUser.apellido || '',
                    cedula: selectedUser.cedula || '',
                    direccion: selectedUser.direccion || '',
                    email: selectedUser.email || '',
                    estado: selectedUser.estado || false,
                    estado_token_registro: selectedUser.estado_token_registro || false,
                    latitud: selectedUser.latitud || '',
                    longitud: selectedUser.longitud || '',
                    nombre: selectedUser.nombre || '',
                    revocar_token: selectedUser.revocar_token || false,
                    telefono: selectedUser.telefono || '',
                });
            } catch (error) {
                setError('Error al obtener los detalles del usuario');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value === 'true' ? true : false,
        });
    };

    const handleSave = async () => {
        try {
            await AuthService.updateUserbyId(id, formData); // Implementar actualización en AuthService
            alert('Usuario actualizado con éxito');
            navigate('/users'); // Redirige a la lista de usuarios
        } catch (error) {
            setError('Error al actualizar el usuario');
        }
    };

    const handleCancel = () => {
        navigate('/users'); // Redirige a la lista de usuarios
    };

    const estadoColor = formData.estado ? 'green' : 'red';

    return (
        <div className="manage-user-container">
            <Sidebar />
            <div className="profile-card">
                <h1 className="profile-header"><FaUser className="header-icon" /> Administrar Usuario</h1>
                {loading ? (
                    <p>Cargando...</p>
                ) : error ? (
                    <p>{error}</p>
                ) : (
                    <div className="profile-info-container">
                        <div className="profile-info-row">
                            <FaUser className="profile-icon" />
                            <label className="profile-label">Nombre:</label>
                            <span className="profile-value">{formData.nombre}</span>
                        </div>
                        <div className="profile-info-row">
                            <FaEnvelope className="profile-icon" />
                            <label className="profile-label">Email:</label>
                            <span className="profile-value">{formData.email}</span>
                        </div>
                        <div className="profile-info-row">
                            <FaIdCard className="profile-icon" />
                            <label className="profile-label">Cédula:</label>
                            <span className="profile-value">{formData.cedula}</span>
                        </div>
                        <div className="profile-info-row">
                            <FaPhone className="profile-icon" />
                            <label className="profile-label">Teléfono:</label>
                            <span className="profile-value">{formData.telefono}</span>
                        </div>
                        <div className="profile-info-row">
                            <FaMapMarkerAlt className="profile-icon" />
                            <label className="profile-label">Dirección:</label>
                            <span className="profile-value">{formData.direccion}</span>
                        </div>
                        <div className="profile-info-row">
                            <FaIdCard className="profile-icon" />
                            <label className="profile-label">Latitud:</label>
                            <span className="profile-value">{formData.latitud}</span>
                        </div>
                        <div className="profile-info-row">
                            <FaIdCard className="profile-icon" />
                            <label className="profile-label">Longitud:</label>
                            <span className="profile-value">{formData.longitud}</span>
                        </div>

                        <div className="profile-info-row">
                            <FaCircle className="Administrar-icon" />
                            <label className="profile-label">Estado:</label>
                            <select
                                name="estado"
                                value={formData.estado.toString()}
                                onChange={handleChange}
                                style={{ backgroundColor: estadoColor }}
                            >
                                <option value="true">Activo</option>
                                <option value="false">Inactivo</option>
                            </select>
                        </div>

                        <div className="button-group">
                            <button className="save-button" onClick={handleSave}>
                                <FaSave className="save-icon" /> Guardar Cambios
                            </button>
                            <button className="cancel-button" onClick={handleCancel}>
                                <FaTimes className="cancel-icon" /> Cancelar
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageUser;
