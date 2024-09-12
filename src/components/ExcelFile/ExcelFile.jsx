import React, { useEffect, useState } from 'react';
import AuthService from '../services/AuthService';
import Sidebar from '../siddebar/sidebar';
import * as XLSX from 'xlsx';
import { FaFileExcel, FaFileAlt, FaDownload, FaExclamationTriangle, FaRegSadCry } from 'react-icons/fa'; // Importar ícono de tristeza
import './ExcelFile.css';

const ExcelFile = () => {
    const [excelFiles, setExcelFiles] = useState([]);
    const [selectedFileContent, setSelectedFileContent] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        const fetchExcelFiles = async () => {
            setLoading(true);
            setError(null);
            try {
                const files = await AuthService.getExcelFiles();
                setExcelFiles(files);
            } catch (error) {
                setError('Error al cargar los archivos Excel');
                console.error('Error al cargar los archivos Excel', error);
            }
            setLoading(false);
        };
        fetchExcelFiles();
    }, []);

    const handleFileClick = async (fileId) => {
        setLoading(true);
        setError(null);
        try {
            const arrayBuffer = await AuthService.getExcelContent(fileId);
            console.log('ArrayBuffer recibido:', arrayBuffer);

            const content = new Uint8Array(arrayBuffer);
            const workbook = XLSX.read(content, { type: 'array' });

            console.log('Nombres de hojas:', workbook.SheetNames);

            if (workbook.SheetNames.length > 0) {
                const sheetName = workbook.SheetNames[0];
                const sheet = workbook.Sheets[sheetName];
                const jsonContent = XLSX.utils.sheet_to_json(sheet, { header: 1 });

                console.log('Contenido JSON:', jsonContent);
                setSelectedFileContent(jsonContent);
            } else {
                setError('El archivo Excel no contiene hojas.');
                setSelectedFileContent(null);
            }
        } catch (error) {
            setError('Error al cargar el contenido del archivo Excel');
            console.error('Error al cargar el contenido del archivo Excel', error);
            setSelectedFileContent(null);
        }
        setLoading(false);
    };

    return (
        <div className="excel-container">
            <Sidebar />
            <h2><FaFileAlt className="header-icon" /> Lista de archivos Excel</h2>
            {loading && <p>Cargando archivos...</p>}
            {error && <p className="error"><FaExclamationTriangle className="error-icon" /> {error}</p>}

            <ul className="excel-list">
                {excelFiles.map((file) => (
                    <li key={file.id} onClick={() => handleFileClick(file.id)}>
                        <FaFileAlt className="file-icon" /> {file.fileName}
                    </li>
                ))}
            </ul>

            {selectedFileContent && selectedFileContent.length > 0 ? (
                <div className="excel-content">
                    <h3>Contenido del archivo:</h3>
                    <table>
                        <thead>
                            <tr>
                                {selectedFileContent[0].map((header, index) => (
                                    <th key={index}>{header}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {selectedFileContent.slice(1).map((row, rowIndex) => (
                                <tr key={rowIndex}>
                                    {row.map((cell, cellIndex) => (
                                        <td key={cellIndex}>{cell}</td>
                                    ))}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            ) : (
                <div className="no-data">
                    <FaRegSadCry className="no-data-icon" />
                    <p>No hay datos disponibles.</p>
                </div>
            )}
        </div>
    );
};

export default ExcelFile;
