import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom'; // Importar useNavigate
import AuthService from '../services/AuthService';
import { FaUser, FaEnvelope, FaPhone, FaMapMarkerAlt, FaIdCard, FaLock } from 'react-icons/fa'; // Importar íconos
import './Register.css';

const Register = () => {
  const [usuario, setUsuario] = useState({
    nombre: '',
    apellido: '',
    cedula: '',
    direccion: '',
    email: '',
    telefono: '',
    password: '',
    latitud: '',
    longitud: ''
  });

  const [mensaje, setMensaje] = useState('');
  const navigate = useNavigate(); // Hook para redirigir

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setUsuario((prevState) => ({
            ...prevState,
            latitud: position.coords.latitude,
            longitud: position.coords.longitude
          }));
        },
        (error) => {
          console.error('Error al obtener la geolocalización:', error);
        }
      );
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUsuario({ ...usuario, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await AuthService.registerUser(usuario);
      setMensaje('Usuario registrado con éxito. Un correo ha sido enviado al administrador para verificar su acceso.');
      setTimeout(() => {
        navigate('/login'); // Redirigir al login después de 3 segundos
      }, 3000);
    } catch (error) {
      setMensaje('Error al registrar el usuario. Por favor, intenta nuevamente.');
    }
  };

  const handleCancel = () => {
    navigate('/login'); // Redirigir al login si se cancela
  };

  return (
    <div className="register-container">
      <h2><FaUser className="header-icon" /> Registrar Usuario</h2>
      {mensaje && <p className="mensaje">{mensaje}</p>}
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <FaUser className="form-icon" />
          <input
            type="text"
            name="nombre"
            value={usuario.nombre}
            onChange={handleChange}
            placeholder="Nombre"
            required
          />
        </div>
        <div className="form-group">
          <FaUser className="form-icon" />
          <input
            type="text"
            name="apellido"
            value={usuario.apellido}
            onChange={handleChange}
            placeholder="Apellido"
            required
          />
        </div>
        <div className="form-group">
          <FaIdCard className="form-icon" />
          <input
            type="text"
            name="cedula"
            value={usuario.cedula}
            onChange={handleChange}
            placeholder="Cédula"
            required
          />
        </div>
        <div className="form-group">
          <FaMapMarkerAlt className="form-icon" />
          <input
            type="text"
            name="direccion"
            value={usuario.direccion}
            onChange={handleChange}
            placeholder="Dirección"
            required
          />
        </div>
        <div className="form-group">
          <FaPhone className="form-icon" />
          <input
            type="text"
            name="telefono"
            value={usuario.telefono}
            onChange={handleChange}
            placeholder="Teléfono"
            required
          />
        </div>
        <div className="form-group">
          <FaEnvelope className="form-icon" />
          <input
            type="email"
            name="email"
            value={usuario.email}
            onChange={handleChange}
            placeholder="Correo Electrónico"
            required
          />
        </div>
        <div className="form-group">
          <FaLock className="form-icon" />
          <input
            type="password"
            name="password"
            value={usuario.password}
            onChange={handleChange}
            placeholder="Contraseña"
            required
          />
        </div>
        <div className="button-container">
          <button type="submit" className="submit">Registrar</button>
          <button type="button" className="cancel" onClick={handleCancel}>Cancelar</button>
        </div>
      </form>
    </div>
  );
};

export default Register;
