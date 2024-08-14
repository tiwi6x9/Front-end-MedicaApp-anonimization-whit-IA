// interceptors/tokenInterceptor.js
import axios from 'axios';
import AuthService from '../../services/AuthService';

const tokenInterceptor = (config) => {
  const token = AuthService.getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
};

axios.interceptors.request.use(tokenInterceptor, error => Promise.reject(error));
