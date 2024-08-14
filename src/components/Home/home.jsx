// src/components/Home/Home.js
import React from 'react';
import { Box, Typography, Container, Grid } from '@mui/material';
import Sidebar from '../siddebar/sidebar';

const Home = () => {
    return (
        <Box sx={{ display: 'flex' }}>
            <Sidebar />
            <Box
                sx={{
                    flexGrow: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    minHeight: '100vh',
                    textAlign: 'center',
                    bgcolor: '#f7f7f7',
                    padding: '2rem',
                }}
            >
                <Container
                    sx={{
                        maxWidth: '800px',
                        width: '100%',
                        borderRadius: '10px',
                        boxShadow: '0px 0px 10px rgba(0, 0, 0, 0.1)',
                        backgroundColor: '#fff',
                        padding: '2rem',
                    }}
                >
                    <Box
                        component="img"
                        src={`${process.env.PUBLIC_URL}/logoapp.png`}
                        alt="Medical App Logo"
                        sx={{ width: '200px', height: 'auto', mb: 4, borderRadius: '8px' }}
                    />
                    <Typography variant="h4" gutterBottom sx={{ fontFamily: 'Roboto', fontWeight: 'bold', color: '#333' }}>
                        Medical App
                    </Typography>
                    <Typography variant="body1" sx={{ mb: 4, fontFamily: 'Roboto', fontSize: '1.1rem', lineHeight: '1.6' }}>
                        Esta es una aplicación de anonimización de datos utilizando IA para eliminar datos personales de un texto médico.
                    </Typography>
                    <Grid container spacing={2} justifyContent="center">
                        <Grid item xs={12} md={6}>
                            <Box bgcolor="#fff" p={2} borderRadius="8px" boxShadow="0px 0px 8px rgba(0, 0, 0, 0.1)">
                                <Typography variant="h6" gutterBottom sx={{ fontFamily: 'Roboto', fontWeight: 'bold', color: '#333' }}>
                                    Características principales
                                </Typography>
                                <Typography variant="body1" sx={{ fontFamily: 'Roboto', fontSize: '1rem', lineHeight: '1.5' }}>
                                    - Anonimización rápida y eficiente.<br />
                                    - Integración con modelos de IA avanzados.<br />
                                    - Interfaz intuitiva para usuarios médicos.<br />
                                </Typography>
                            </Box>
                        </Grid>
                        <Grid item xs={12} md={6}>
                            <Box bgcolor="#fff" p={2} borderRadius="8px" boxShadow="0px 0px 8px rgba(0, 0, 0, 0.1)">
                                <Typography variant="h6" gutterBottom sx={{ fontFamily: 'Roboto', fontWeight: 'bold', color: '#333' }}>
                                    ¿Cómo funciona?
                                </Typography>
                                <Typography variant="body1" sx={{ fontFamily: 'Roboto', fontSize: '1rem', lineHeight: '1.5' }}>
                                    Nuestra aplicación utiliza modelos de IA entrenados para identificar textos y eliminar datos personales de los mismos, preservando la integridad de los datos clínicos.
                                </Typography>
                            </Box>
                        </Grid>
                    </Grid>
                </Container>
            </Box>
        </Box>
    );
};

export default Home;
