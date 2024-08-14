import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';
import AuthService from '../components/services/AuthService';
import Swal from 'sweetalert2';
import CircularProgress from '@mui/material/CircularProgress';

const RoleGuard = ({ children, requiredRole }) => {
  const navigate = useNavigate();
  const [hasAccess, setHasAccess] = useState(null);

  useEffect(() => {
    const checkAccess = () => {
      try {
        const token = AuthService.getToken();
        if (!token || AuthService.isTokenExpired()) {
          throw new Error('Token is missing or expired');
        }

        const hasRole = AuthService.hasRole(requiredRole);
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
  }, [navigate, requiredRole]);

  if (hasAccess === null) {
    return <CircularProgress />; // Indicador de carga mientras se verifica el acceso
  }

  return hasAccess ? children : null;
};

export default RoleGuard;
