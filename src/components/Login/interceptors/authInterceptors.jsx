// interceptors/authInterceptor.js
import axios from 'axios';
import Swal from 'sweetalert2';
import AuthService from '../../services/AuthService';
import { navigate } from 'react-router-dom';

const authInterceptor = (error) => {
  if (error.response) {
    const { status } = error.response;
    if (status === 401) {
      if (AuthService.isAuthenticated()) {
        AuthService.logout();
        localStorage.clear();
      }
      navigate('/Home'); 
    } else if (status === 423) {
      AuthService.logout();
    } else if (status === 500) {
      Swal.fire('An error occurred', 'We are working on it', 'warning');
    } else if (status === 403) {
      Swal.fire(
        'Access denied',
        `Hello ${AuthService.getCurrentUser().email}, you do not have access to this resource!`,
        'warning'
      );
      navigate('/login'); 
    }
  }
  return Promise.reject(error);
};

axios.interceptors.response.use(response => response, authInterceptor);
