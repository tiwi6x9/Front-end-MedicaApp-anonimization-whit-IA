// src/components/Users.jsx
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import './Users.css'; // Asegúrate de tener un archivo CSS con el estilo
import Sidebar from '../siddebar/sidebar';
import { FaUserEdit } from 'react-icons/fa'; // Importar ícono para el botón

const Users = () => {
  const [personas, setPersonas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPersonas = async () => {
      try {
        setLoading(true);
        const data = await AuthService.getPersonas();
        setPersonas(data);
      } catch (error) {
        setError('Error al obtener la lista de personas');
      } finally {
        setLoading(false);
      }
    };

    fetchPersonas();
  }, []);

  const handleManageUser = (id) => {
    navigate(`/users/manage/${id}`); // Navega a la vista de administración de usuario
  };

  return (
    <div className="users-container">
      <Sidebar />
      <div className="users-card">
        <h2 className="users-header">Lista de Personas</h2>
        {loading ? (
          <p>Cargando...</p>
        ) : error ? (
          <p>{error}</p>
        ) : (
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Email</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {personas.map((persona) => (
                <tr key={persona.id}>
                  <td>{persona.id}</td>
                  <td>{persona.nombre}</td>
                  <td>{persona.email}</td>
                  <td>
                    <button
                      className="manage-button"
                      onClick={() => handleManageUser(persona.id)}
                    >
                      <FaUserEdit className="manage-icon" /> Administrar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default Users;
