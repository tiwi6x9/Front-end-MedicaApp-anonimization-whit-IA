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
  CircularProgress, // Import CircularProgress
  Box,
} from '@mui/material';
import { styled } from '@mui/system';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';
import CryptoJS from 'crypto-js'; // Import the crypto-js library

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
  return CryptoJS.MD5(value).toString(); // Use crypto-js to anonymize the value
};

const ExcelUpload = () => {
  const [file, setFile] = useState(null);
  const [data, setData] = useState([]);
  const [originalData, setOriginalData] = useState([]);
  const [headers, setHeaders] = useState([]);
  const [selectedColumns, setSelectedColumns] = useState({});
  const [isLoading, setIsLoading] = useState(false); // Add loading state

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleUpload = async () => {
    const formData = new FormData();
    formData.append('file', file);

    setIsLoading(true); // Set loading state to true

    try {
      const response = await axios.post('http://localhost:9091/api/excel/upload', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
      });

      const responseData = response.data;
      setData(responseData);
      setOriginalData(JSON.parse(JSON.stringify(responseData))); // Clonar los datos originales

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
      console.error('Error uploading the file', error);
    } finally {
      setIsLoading(false); // Set loading state to false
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

    // Anonimizar o restaurar datos según la selección
    const newData = originalData.map((row, rowIndex) => {
      if (rowIndex === 0) return row; // Saltar la fila de encabezado
      return row.map((cell, cellIndex) => {
        if (newSelectedColumns[headers[cellIndex]]) {
          return anonymize(cell);
        }
        return originalData[rowIndex][cellIndex];
      });
    });

    setData(newData);
  };

  return (
    <Container maxWidth="flex" style={{ marginTop: '50px', position: 'relative', height: 'calc(100vh - 50px)' }}>
      <Typography variant="h4" component="h1" gutterBottom>
        Upload File
      </Typography>
      <label htmlFor="upload-file">
        <Input id="upload-file" type="file" accept=".xlsx, .xls, .csv" onChange={handleFileChange} />
        <Button variant="contained" component="span">
          Choose File
        </Button>
      </label>
      <Button
        variant="contained"
        color="primary"
        onClick={handleUpload}
        disabled={!file}  
        style={{ marginLeft: '10px' }}
      >
        Upload
      </Button>
      <Button
        variant="contained"
        color="secondary"
        onClick={handleDownload}
        disabled={data.length === 0}
        style={{ marginLeft: '10px' }}
      >
        Download Anonymized Excel
      </Button>

      {isLoading && (
        <LoadingOverlay>
          <CircularProgress />
          <Typography variant="h6" style={{ marginLeft: '10px' }}>
            Procesando texto con IA, por favor espere...
          </Typography>
        </LoadingOverlay>
      )}

      {data.length === 0 && !isLoading && (
        <Watermark>
          <CloudUploadIcon style={{ fontSize: '4rem', marginBottom: '1rem' }} />
          No se ha cargado ningún archivo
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
