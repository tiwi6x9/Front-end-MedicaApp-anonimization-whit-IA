// src/auth/RoleGuard.js
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AuthService from '../components/services/AuthService';
import Swal from 'sweetalert2';

const RoleGuard = ({ children }) => {
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState(null); // Estado para gestionar el acceso

  useEffect(() => {
    const checkAccess = () => {
      try {
        const hasRole = AuthService.hasAdminRole();
        if (hasRole) {
          setHasAccess(true);
        } else {
          Swal.fire('No Access', 'Not Available to Users', 'error');
          navigate('/login');
          setHasAccess(false);
        }
      } catch (error) {
        console.error('Role check error', error);
        Swal.fire('Error', 'An error occurred', 'error');
        navigate('/login');
      }
    };

    checkAccess();
  }, [navigate]);

  if (hasAccess === null) {
    return null; // Retorna null mientras se determina el acceso
  }

  return hasAccess ? children : null;
};

export default RoleGuard;
