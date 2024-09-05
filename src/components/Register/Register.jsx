// src/components/Register.jsx
import React, { useState } from 'react';
import AuthService from '../services/AuthService';
import './Register.css';
import Sidebar from '../siddebar/sidebar';

const Register = () => {
  const [usuario, setUsuario] = useState({
    nombre: '',
    email: '',
    password: ''
  });

  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuario({ ...usuario, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await AuthService.registerUser(usuario);
      setMensaje(response.mensaje || 'Usuario registrado con éxito.');
    } catch (error) {
      setMensaje('Error al registrar el usuario. Por favor, intenta nuevamente.');
    }
  };

  return (
    <div className="register-container">
      {/* <Sidebar /> */}
      <h2>Registrar Usuario</h2>
      {mensaje && <p className="mensaje">{mensaje}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="nombre">Nombre:</label>
          <input
            type="text"
            name="nombre"
            value={usuario.nombre}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="email">Correo Electrónico:</label>
          <input
            type="email"
            name="email"
            value={usuario.email}
            onChange={handleChange}
            required
          />
        </div>
        <div className="form-group">
          <label htmlFor="password">Contraseña:</label>
          <input
            type="password"
            name="password"
            value={usuario.password}
            onChange={handleChange}
            required
          />
        </div>
        <div className="button-container">
          <button type="submit">Registrar</button>
        </div>
      </form>
    </div>
  );
};

export default Register;
