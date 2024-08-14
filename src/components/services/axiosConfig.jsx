// services/axiosConfig.js
import axios from 'axios';
import './interceptors/authInterceptor';
import './interceptors/tokenInterceptor';

const axiosInstance = axios.create({
  baseURL: 'http://localhost:9091',
});

export default axiosInstance;
