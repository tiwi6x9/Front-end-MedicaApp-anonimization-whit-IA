// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import CssBaseline from '@mui/material/CssBaseline';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import AppBar from '@mui/material/AppBar';
import Typography from '@mui/material/Typography';
import ExcelUpload from './components/ExcelUpload/ExcelUpload';
import Home from './components/Home/home';
import Login from './components/Login/login';
import './components/Login/interceptors/TokenInterceptor';
import ManageUser from './components/Users/ManageUser';
import ProtectedRoute from './ProtectedRoute';
import RoleGuard from './auth/Roleguard';
import { AuthProvider } from './authContext';
import './App.css';
import Profile from './components/Profile/Profile';
import Configuration from './components/Configuration/Configuration';
import ExcelFile from './components/ExcelFile/ExcelFile';
import Users from './components/Users/Users';
import Register from './components/Register/Register';

// import { Upload } from '@mui/icons-material';

const App = () => {
    return (
        <AuthProvider>
            <Router>
                <Box sx={{ display: 'flex' }}>
                    <CssBaseline />
                    <AppBar position="fixed" sx={{ zIndex: (theme) => theme.zIndex.drawer + 1, bgcolor: '#6b7680' }}>
                        <Toolbar>
                            <Typography variant="h6" noWrap component="div">
                                Medical App
                            </Typography>
                        </Toolbar>
                    </AppBar>
                    <Box component="main" sx={{ flexGrow: 1, bgcolor: 'background.grey', p: 3 }}>
                        <Toolbar />
                        <Routes>
                            <Route path="/login" element={<Login />} />
                            <Route path="/home" element={<ProtectedRoute><Home /></ProtectedRoute>} />
                            <Route path="/upload" element={<ProtectedRoute><ExcelUpload /></ProtectedRoute>} />
                            <Route path="/profile/:email" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
                            <Route path="/users" element={
                                <RoleGuard requiredRole="ROLE_ADMIN">
                                    <Users />
                                </RoleGuard>
                            } />

                            <Route path="/settings" element={<ProtectedRoute><Configuration /></ProtectedRoute>} />
                            <Route path="/users/manage/:id" element={<ProtectedRoute><ManageUser /></ProtectedRoute>} />
                            <Route path="/excelfile" element={
                                <RoleGuard requiredRole="ROLE_ADMIN">
                                    <ExcelFile />
                                </RoleGuard>
                            } />
                            <Route path="/register" element={<Register />} /> {}
                            <Route path="/" element={<Login />} />
                        </Routes>
                    </Box>
                </Box>
            </Router>
        </AuthProvider>
    );
};

export default App;