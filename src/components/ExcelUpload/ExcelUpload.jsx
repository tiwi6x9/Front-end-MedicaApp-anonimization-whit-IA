import React, { useState } from 'react';
import axios from 'axios';
import {
  Container,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  FormControlLabel,
  Checkbox,
  CircularProgress,
  Box,
  Tooltip,
} from '@mui/material';
import { styled } from '@mui/system';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CryptoJS from 'crypto-js';
import Sidebar from '../siddebar/sidebar';

const Input = styled('input')({
  display: 'none',
});

const Watermark = styled('div')({
  position: 'absolute',
  top: '50%',
  left: '50%',
  transform: 'translate(-50%, -50%)',
  fontSize: '2rem',
  color: '#ccc',
  opacity: 0.5,
  textAlign: 'center',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  justifyContent: 'center',
});

const LoadingOverlay = styled(Box)({
  position: 'absolute',
  top: 0,
  left: 0,
  width: '100%',
  height: '100%',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  backgroundColor: 'rgba(255, 255, 255, 0.8)',
  zIndex: 9999,
});

const anonymize = (value) => {
  return CryptoJS.MD5(value).toString();
};

const ExcelUpload = () => {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [showIAInfo, setShowIAInfo] = useState(false);
  const [uploadWithIAEnabled, setUploadWithIAEnabled] = useState(false);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async (url) => {
    const formData = new FormData();
    formData.append('file', file);

    setIsLoading(true);

    try {
      const response = await axios.post(url, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const responseData = response.data;
      setData(responseData);
      setOriginalData(JSON.parse(JSON.stringify(responseData)));

      if (responseData.length > 0) {
        const headers = responseData[0];
        setHeaders(headers);
        const initialSelectedColumns = {};
        headers.forEach((header) => {
          initialSelectedColumns[header] = false;
        });
        setSelectedColumns(initialSelectedColumns);
      }

      setShowIAInfo(true);
      setUploadWithIAEnabled(true);
    } catch (error) {
      console.error('Error uploading the file', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDownload = async () => {
    try {
      const response = await axios.post(
        'http://localhost:9091/api/excel/download',
        data,
        {
          headers: {
            'Content-Type': 'application/json',
          },
          responseType: 'blob',
        }
      );

      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', 'anonimizado.xlsx');
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      console.error('Error downloading the file', error);
    }
  };

  const handleColumnSelection = (column) => {
    const newSelectedColumns = {
      ...selectedColumns,
      [column]: !selectedColumns[column],
    };

    setSelectedColumns(newSelectedColumns);

    const newData = originalData.map((row, rowIndex) => {
      if (rowIndex === 0) return row;
      return row.map((cell, cellIndex) => {
        if (newSelectedColumns[headers[cellIndex]]) {
          return anonymize(cell);
        }
        return originalData[rowIndex][cellIndex];
      });
    });

    setData(newData);
  };

  const handleIAUploadIA = async () => {
    try {
      setShowIAInfo(false);
      setIsLoading(true);

      const anonymizedData = data.map((row, rowIndex) => {
        if (rowIndex === 0) return row;
        return row.map((cell, cellIndex) => {
          if (selectedColumns[headers[cellIndex]]) {
            return anonymize(cell);
          }
          return originalData[rowIndex][cellIndex];
        });
      });

      const formData = new FormData();
      formData.append('file', file);
      formData.append('data', JSON.stringify(anonymizedData));

      const response = await axios.post('http://localhost:9091/api/excel/upload-with-ia', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const responseData = response.data;
      setData(responseData);
      setOriginalData(JSON.parse(JSON.stringify(responseData)));

      if (responseData.length > 0) {
        const headers = responseData[0];
        setHeaders(headers);
        const initialSelectedColumns = {};
        headers.forEach((header) => {
          initialSelectedColumns[header] = false;
        });
        setSelectedColumns(initialSelectedColumns);
      }
    } catch (error) {
      console.error('Error uploading with IA', error);
    } finally {
      setIsLoading(false);
    }
  };


  return (
    <Container
      maxWidth="xl" // Usar el ancho máximo disponible
      style={{
        marginTop: '50px',
        marginRight: '280px',
        position: 'relative',
        height: 'calc(100vh - 50px)',
        padding: '0 20px' // Añadir algo de relleno a los lados
      }}
    >
      <Sidebar />
      <Typography variant="h4" component="h1" gutterBottom>
        Upload File
      </Typography>

      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginTop: '20px',
          flexWrap: 'wrap' // Permitir que los elementos se ajusten en varias líneas si es necesario
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <label htmlFor="upload-file">
            <Input
              id="upload-file"
              type="file"
              accept=".xlsx, .xls, .csv"
              onChange={handleFileChange}
              style={{ display: 'none' }} // Ocultar el input de archivo
            />
            <Button variant="contained" component="span" style={{ marginRight: '10px' }}>
              Choose File
            </Button>
          </label>

          <Button
            variant="contained"
            color="primary"
            onClick={() => handleUpload('http://localhost:9091/api/excel/upload')}
            disabled={!file || isLoading}
            style={{ marginRight: '10px' }}
          >
            Upload
          </Button>

          <Button
            variant="contained"
            color="secondary"
            onClick={handleDownload}
            disabled={data.length === 0 || isLoading}
            style={{ marginRight: '10px' }}
          >
            Download Anonymized Excel
          </Button>
        </div>

        <Tooltip
          title={
            <Typography sx={{ fontSize: '0.80rem', maxWidth: '400px' }}>
              Anonimizar párrafos con IA
            </Typography>
          }
          open={showIAInfo}
          onClose={() => setShowIAInfo(false)}
          arrow
          placement="bottom-start"
        >
          <Box>
            <Button
              variant="contained"
              color="error"
              onClick={handleIAUploadIA}
              disabled={!uploadWithIAEnabled || isLoading}
              style={{ marginLeft: '10px' }} // Ajustar margen para alinear correctamente
            >
              Upload with IA
            </Button>
            <Button
              variant="contained"
              color="primary"
              onClick={() => handleUpload('http://localhost:9091/api/excel/upload')}
              disabled={!uploadWithIAEnabled || isLoading}
              style={{ marginLeft: '10px' }} // Ajustar margen para alinear correctamente
            >
              View original Data
            </Button>
          </Box>
        </Tooltip>
      </div>

      {isLoading && (
        <LoadingOverlay>
          <CircularProgress />
          <Typography variant="h6" style={{ marginLeft: '10px' }}>
            Processing, please wait...
          </Typography>
        </LoadingOverlay>
      )}

      {data.length === 0 && !isLoading && (
        <Watermark>
          <CloudUploadIcon style={{ fontSize: '4rem', marginBottom: '1rem' }} />
          No file uploaded
        </Watermark>
      )}

      {headers.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <Typography variant="h6">Select Columns to Anonymize:</Typography>
          {headers.map((header, index) => (
            <FormControlLabel
              key={index}
              control={
                <Checkbox
                  checked={selectedColumns[header] || false}
                  onChange={() => handleColumnSelection(header)}
                />
              }
              label={header}
            />
          ))}
        </div>
      )}

      {data.length > 0 && (
        <TableContainer component={Paper} style={{ marginTop: '20px', overflowX: 'auto' }}>
          <Table stickyHeader>
            <TableHead>
              <TableRow>
                {data[0].map((header, index) => (
                  <TableCell key={index}>{header}</TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.slice(1).map((row, rowIndex) => (
                <TableRow key={rowIndex}>
                  {row.map((cell, cellIndex) => (
                    <TableCell key={cellIndex}>{cell}</TableCell>
                  ))}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
};

export default ExcelUpload;