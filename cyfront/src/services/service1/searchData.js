import axios from 'axios';

const API_URL = 'http://localhost:8000/api/search'; // Django后端API的URL

export const searchData = async (query) => {
  try {
    const response = await axios.get('/api/searchData/', {
      params: {
        search: query,
      },
    });
    return response.data;
  } catch (error) {
    throw error;
  }
};
