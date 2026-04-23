// services/diffImg.js
import axios from 'axios';

const baseUrl = '/api'; // 假设后端API的基础路径是/api

export const diffImg = (formData) => {
  return axios.post(`${baseUrl}/diffImg/`, formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  });
};
