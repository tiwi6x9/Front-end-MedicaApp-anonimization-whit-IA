// // src/guards/AuthGuard.js
// import { Navigate, useLocation } from 'react-router-dom';
// import { useAuth } from '../hooks/useAuth'; 

// const AuthGuard = ({ children }) => {
//   const { isAuthenticated, isTokenExpired, logout } = useAuth();
//   const location = useLocation();

//   if (!isAuthenticated()) {
//     return <Navigate to="/login" state={{ from: location }} />;
//   }

//   if (isTokenExpired()) {
//     logout();
//     alert('Not authorized');
//     return <Navigate to="/login" state={{ from: location }} />;
//   }

//   return children;
// };

// export default AuthGuard;
