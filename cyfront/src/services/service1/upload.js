
import axios from 'axios';


export const uploadData = (name, location, file) => {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('location', location);
  formData.append('image', file);

  return axios.post('/api/AllData/', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
};




export const addUser = async (name, address, file) => {
  const formData = new FormData();
  formData.append('name', name);
  formData.append('address', address);
  formData.append('image', file);

  try {
    const response = await axios.post('/api/AllData/', formData);
    return response.data;
  } catch (error) {
    throw error;
  }
};
