// // services/uploadFileService.js
// import axios from 'axios';

// const API_URL = process.env.REACT_APP_API_URL;
// const FLASK_URL = process.env.REACT_APP_FLASK_URL;

// class UploadFileService {
//   async uploadFile(file) {
//     const formData = new FormData();
//     formData.append('file', file);

//     return axios.post(`${API_URL}/upload`, formData);
//   }

//   async convertToDicom(file) {
//     const formData = new FormData();
//     formData.append('file', file);

//     return axios.post(`${FLASK_URL}/convert`, formData, {
//       responseType: 'blob',
//       headers: { Accept: 'application/octet-stream' },
//     });
//   }

//   async convertToDicom2(file) {
//     const formData = new FormData();
//     formData.append('file', file);

//     const response = await axios.post(`${FLASK_URL}/convert`, formData, {
//       responseType: 'blob',
//       headers: { Accept: 'application/octet-stream' },
//     });

//     return new File([response.data], 'converted.dcm', { type: 'application/octet-stream' });
//   }
// }

// export default new UploadFileService();
