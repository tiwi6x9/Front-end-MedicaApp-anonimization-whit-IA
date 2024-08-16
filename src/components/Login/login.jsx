// components/LoginComponent.js
import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import { useNavigate } from 'react-router-dom';
import AuthService from '../services/AuthService';
import './login.css'; 

const LoginComponent = () => {
  const [usuario, setUsuario] = useState({ email: '', password: '' });
  const [typePassword, setTypePassword] = useState('password');
  const [eyePassword, setEyePassword] = useState('bi bi-eye-slash');
  const [eyeColor, setEyeColor] = useState({ color: 'black' });
  const navigate = useNavigate();

  const handleLogin = async () => {
    try {
      const accessToken = await AuthService.login(usuario.email, usuario.password);
      AuthService.guardarToken(accessToken);
      Swal.fire({
        icon: 'success',
        title: 'Welcome',
        toast: true,
        position: 'top-right',
        timer: 2000,
        timerProgressBar: true,
        customClass: {
          popup: 'my-toast-popup',
        },
        didOpen: (toast) => {
          toast.addEventListener('mouseenter', Swal.stopTimer);
          toast.addEventListener('mouseleave', Swal.resumeTimer);
        },
      });
      navigate('/home');
    } catch (error) {
      if (error.response?.status === 401) {
        Swal.fire('Error', 'User does not exist!!', 'error');
      } else if (error.response?.status === 400) {
        Swal.fire('Error Login', 'User not allowed or incorrect credentials!', 'error');
      } else if (error.response?.status === 0) {
        Swal.fire('Service', 'We are not available, wait a moment', 'error');
      } else {
        Swal.fire('Error', 'An unexpected error occurred!', 'error');
      }
    }
  };

  const togglePasswordVisibility = () => {
    if (typePassword === 'password') {
      setTypePassword('text');
      setEyePassword('bi bi-eye');
      setEyeColor({ color: '#73A0E1' });
    } else {
      setTypePassword('password');
      setEyePassword('bi bi-eye-slash');
      setEyeColor({ color: 'black' });
    }
  };

  useEffect(() => {
    if (AuthService.isAuthenticated()) {
      navigate('/home');
    } else {
      navigate('/login');
    }
  }, [navigate]);

  return (
    <div className="login-container">
      <div className="login-form">
        <div className="text-center mb-4">
          <h1 className="login-title">Login</h1>
        </div>
        <form>
          {/* Input Email */}
          <div className="form-group">
            <label htmlFor="email" className="form-label">Email</label>
            <div className="input-group">
              <span className="input-group-text"><i className="bi bi-person"></i></span>
              <input
                type="email"
                className="form-control"
                placeholder="Enter your email"
                id="email"
                value={usuario.email}
                onChange={(e) => setUsuario({ ...usuario, email: e.target.value })}
              />
            </div>
          </div>

          {/* Input Password */}
          <div className="form-group mt-3">
            <label htmlFor="password" className="form-label">Password</label>
            <div className="input-group">
              <span className="input-group-text" onClick={togglePasswordVisibility}>
                <i className={eyePassword} style={eyeColor}></i>
              </span>
              <input
                type={typePassword}
                className="form-control"
                placeholder="Enter your password"
                id="password"
                value={usuario.password}
                onChange={(e) => setUsuario({ ...usuario, password: e.target.value })}
              />
            </div>
          </div>

          {/* Button Login */}
          <div className="text-center">
            <button type="button" className="btn btn-primary w-100 mt-4" onClick={handleLogin}>
              LogIn
            </button>
          </div>

          {/* Link Forgot Password */}
          <div className="text-center mt-3">
            <p className="mt-1">OR</p>
            <a href="/lostPassword">Forgot your password?</a>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LoginComponent;
