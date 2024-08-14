// src/services/AuthService.js
import axios from 'axios';

const AUTH_URL = 'http://localhost:9091/oauth/token';
const CLIENT_ID = 'angularapp';
const CLIENT_SECRET = '12345';
const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:9091/api';

class AuthService {
  constructor() {
    this.token = null;
    this.user = null;
  }

  getAuthHeaders = () => {
    return {
      Authorization: `Bearer ${this.token}`,
      'Content-Type': 'application/json',
    };
  };


  // Método para obtener una persona por ID
  getUser(id) {
    if (!id) {
      throw new Error('ID is required');
    }
    console.log('Requesting user with ID:', id); // Debugging statement
    return axios.get(`${API_URL}/persona/${id}`, {
      headers: this.getAuthHeaders(),
    });
  }

  // Iniciar sesión
  login = async (email, password) => {
    const credentials = btoa(`${CLIENT_ID}:${CLIENT_SECRET}`);
    const headers = {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Authorization': `Basic ${credentials}`,
    };

    const params = new URLSearchParams();
    params.append('grant_type', 'password');
    params.append('username', email);
    params.append('password', password);

    try {
      const response = await axios.post(AUTH_URL, params, { headers });
      const { access_token } = response.data;

      this.token = access_token;
      sessionStorage.setItem('token', access_token);

      return access_token;
    } catch (error) {
      console.error('Login error', error);
      throw error;
    }
  };

  // Obtener token del almacenamiento
  getToken = () => {
    return sessionStorage.getItem('token');
  };

  // Guardar token
  guardarToken = (accessToken) => {
    this.token = accessToken;
    sessionStorage.setItem('token', accessToken);
  };

  // Obtener datos del token
  obtenerDatosToken = (accessToken) => {
    if (accessToken != null) {
      return JSON.parse(atob(accessToken.split('.')[1]));
    }
    return null;
  };

  // Verificar autenticación
  isAuthenticated = () => {
    const token = this.getToken();
    if (token) {
      const payload = this.obtenerDatosToken(token);
      return payload && payload.user_name && payload.user_name.length > 0;
    }
    return false;
  };

  // Verificar expiración del token
  isTokenExpired = () => {
    const token = this.getToken();
    if (token) {
      const payload = this.obtenerDatosToken(token);
      const now = new Date().getTime() / 1000;
      return payload.exp < now;
    }
    return false;
  };

  // Cerrar sesión
  logout = () => {
    this.token = null;
    this.user = null;
    sessionStorage.clear();
    localStorage.clear();
    alert('Sesión Cerrada, vuelve pronto... :)');
  };

  //veridicar role
  hasAdminRole = () => {
    const token = this.getToken();
    if (token) {
      const payload = this.obtenerDatosToken(token);
      console.log('Authorities:', payload.authorities); // Para depuración
      return payload.authorities && payload.authorities.includes('ROLE_ADMIN');
    }
    return false;
  };

}

export default new AuthService();
