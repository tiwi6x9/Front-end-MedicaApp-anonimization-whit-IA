// src/App.js
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CssBaseline, Box, Toolbar, AppBar, Typography } from '@mui/material';
import ExcelUpload from './components/ExcelUpload/ExcelUpload';
import Home from './components/Home/home';
import './App.css';
import Dashboard from './components/Dashboard/Dashboard';

const App = () => {
    return (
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
                <Dashboard />
                <Box    
                    component="main"
                    sx={{ flexGrow: 1, bgcolor: 'background.grey', p: 3 }}
                >
                    <Toolbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/upload" element={<ExcelUpload />} />                      
                    </Routes>
                </Box>
            </Box>
        </Router>
    );
};

export default App;
