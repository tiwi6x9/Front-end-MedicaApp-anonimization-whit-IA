// src/components/Sidebar.js
import React from 'react';
import { Link } from 'react-router-dom';
import { List, ListItem, ListItemIcon, ListItemText, Drawer, Toolbar, Divider } from '@mui/material';
import AccountCircleIcon from '@mui/icons-material/AccountCircle';
import SettingsIcon from '@mui/icons-material/Settings';
import HomeIcon from '@mui/icons-material/Home';
import UploadIcon from '@mui/icons-material/CloudUpload';
import PeopleIcon from '@mui/icons-material/People';
import InsertDriveFileIcon from '@mui/icons-material/InsertDriveFile';
import AuthService from '../services/AuthService';

const Sidebar = () => {
    // Obtener el email del usuario actual desde el sessionStorage
    const currentUser = AuthService.getCurrentUser();
    const userEmail = currentUser ? currentUser.username : '';

    // ID de archivo de ejemplo para "Leer Excel", esto puede ser dinámico
    const exampleFileId = '1234';  // Variable correctamente definida

    return (
        <Drawer
            variant="permanent"
            sx={{
                width: 240,
                flexShrink: 0,
                [`& .MuiDrawer-paper`]: { width: 240, boxSizing: 'border-box' },
            }}
        >
            <Toolbar />
            <Divider />
            <List>
                <ListItem button component={Link} to="/home">
                    <ListItemIcon>
                        <HomeIcon />
                    </ListItemIcon>
                    <ListItemText primary="Home" />
                </ListItem>

                <ListItem button component={Link} to="/upload">
                    <ListItemIcon>
                        <UploadIcon />
                    </ListItemIcon>
                    <ListItemText primary="Subir Datos" />
                </ListItem>

                <ListItem button component={Link} to={`/profile/${userEmail}`}>
                    <ListItemIcon>
                        <AccountCircleIcon />
                    </ListItemIcon>
                    <ListItemText primary="Perfil" />
                </ListItem>

                <ListItem button component={Link} to="/users">
                    <ListItemIcon>
                        <PeopleIcon />
                    </ListItemIcon>
                    <ListItemText primary="Usuarios" />
                </ListItem>

                <ListItem button component={Link} to="/excelfile">
                    <ListItemIcon>
                        <InsertDriveFileIcon  />
                    </ListItemIcon>
                    <ListItemText primary="Archivos Excel" />
                </ListItem>

                <ListItem button component={Link} to="/settings">
                    <ListItemIcon>
                        <SettingsIcon />
                    </ListItemIcon>
                    <ListItemText primary="Configuración" />
                </ListItem>



            </List>
        </Drawer>
    );
};

export default Sidebar;
