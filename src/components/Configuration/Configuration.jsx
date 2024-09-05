import React from 'react';
import AuthService from '../services/AuthService';
import { FaSignOutAlt, FaCogs } from 'react-icons/fa'; // Importa los íconos
import './Configuration.css'; // Importa el archivo CSS
import Sidebar from '../siddebar/sidebar';

class Configuration extends React.Component {
    handleLogout = () => {
        AuthService.logout();
        window.location.href = '/login';
    };

    render() {
        return (
            <div className="config-container">
                <Sidebar />
                <h2 className="config-title">
                    <FaCogs className="title-icon" /> {/* Icono azul en el título */}
                    Configuración
                </h2>
                <button className="logout-button" onClick={this.handleLogout}>
                    <FaSignOutAlt className="logout-icon" /> {/* Icono de logout */}
                    <span className="logout-text">Log out</span>
                </button>
            </div>
        );
    }
}

export default Configuration;
