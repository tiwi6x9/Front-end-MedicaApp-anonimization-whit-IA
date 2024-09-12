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

      const userData = {
        accessToken: access_token,
        username: email, // o cualquier otra información de usuario que tengas
      };

      sessionStorage.setItem('user', JSON.stringify(userData));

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

  getCurrentUser = () => {
    const user = sessionStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  };

  // Cerrar sesión
  logout = () => {
    this.token = null;
    this.user = null;
    sessionStorage.clear();
    localStorage.clear();
    alert('Sesión Cerrada, vuelve pronto... :)');
  };



  // Verificar rol específico
  hasRole = (role) => {
    const token = this.getToken();
    if (token) {
      const payload = this.obtenerDatosToken(token);
      return payload.authorities && payload.authorities.includes(role);
    }
    return false;
  };



  // Método para obtener la lista de personas
  getPersonas = async () => {
    try {
      const headers = this.getAuthHeaders();
      const response = await axios.get(`${API_URL}/personas`, { headers });
      return response.data; // Devuelve la lista de personas
    } catch (error) {
      console.error('Error al obtener las personas', error);
      throw error;
    }
  };



  // Método para registrar un nuevo usuario
  registerUser = async (usuario) => {
    try {

      const headers = {
        'Content-Type': 'application/json',
      };
      const response = await axios.post(`${API_URL}/usuario`, usuario, { headers });
      return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
      console.error('Error al registrar el usuario', error);
      throw error;
    }
  };


  // Método para actualizar un usuario
  updateUserbyEmail = async (email, updatedUserData) => {
    try {
      const headers = this.getAuthHeaders(); // Obtener headers con el token
      const response = await axios.put(`${API_URL}/usuario/${email}`, updatedUserData, { headers });
      return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
      console.error('Error al actualizar el usuario', error);
      throw error;
    }
  };


  // Método para obtener los roles del usuario
  getRoles = async () => {
    try {
      const headers = this.getAuthHeaders();
      const response = await axios.get(`${API_URL}/roles`, { headers });
      return response.data; // Devuelve la lista de roles del usuario
    } catch (error) {
      console.error('Error al obtener los roles', error);
      throw error;
    }
  };


  // Método para actualizar un usuario por ID
  updateUserbyId = async (id, updatedUserData) => {
    try {
      const headers = this.getAuthHeaders(); // Obtener headers con el token
      const response = await axios.put(`${API_URL}/usuario/id/${id}`, updatedUserData, { headers });
      return response.data; // Devuelve la respuesta del servidor
    } catch (error) {
      console.error('Error al actualizar el usuario', error);
      throw error;
    }
  };


  // Obtener la lista de archivos Excel desde la API
  getExcelFiles = async () => {
    try {
      const headers = this.getAuthHeaders();
      const response = await axios.get(`${API_URL}/excel/list`, { headers });
      return response.data;
    } catch (error) {
      console.error('Error al obtener los archivos Excel', error);
      throw error;
    }
  };

  // Obtener el contenido del archivo Excel
  getExcelContent = async (fileId) => {
    try {
      const headers = this.getAuthHeaders();
      const response = await axios.get(`${API_URL}/excel/download/${fileId}`, {
        headers,
        responseType: 'arraybuffer', // Asegúrate de que la respuesta sea un arraybuffer
      });
      return response.data; // Devuelve el arraybuffer
    } catch (error) {
      console.error('Error al obtener el contenido del archivo Excel', error);
      throw error;
    }
  };




}
export default new AuthService();
