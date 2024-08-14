// src/components/Profile/Profile.js
import React, { useEffect, useState } from 'react';
import AuthService from '../services/AuthService';
import { useParams } from 'react-router-dom';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import { Container, Typography, Box } from '@mui/material';

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { id } = useParams(); // Extrae el ID de las rutas

    useEffect(() => {
        const fetchUser = async () => {
            if (!id) { // Verifica que ID no sea undefined
                setError('User ID is missing');
                setLoading(false);
                return;
            }

            console.log('Fetching user with ID:', id); // Debugging statement

            try {
                const response = await AuthService.getUser(id);
                setUser(response.data);
            } catch (error) {
                console.error('Error fetching user data:', error);
                setError('Error fetching user data');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    if (loading) return <CircularProgress />;
    if (error) return <Alert severity="error">{error}</Alert>;

    return (
        <Container>
            <Box sx={{ padding: '20px' }}>
                <Typography variant="h4" gutterBottom>
                    User Profile
                </Typography>
                {user && (
                    <Box sx={{ mt: 2 }}>
                        <Typography variant="h6"><strong>Name:</strong> {user.name}</Typography>
                        <Typography variant="h6"><strong>Email:</strong> {user.email}</Typography>
                        <Typography variant="h6"><strong>Role:</strong> {user.role}</Typography>
                    </Box>
                )}
            </Box>
        </Container>
    );
};

export default Profile;
