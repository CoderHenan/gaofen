import axios from 'axios';

// const API_BASE_URL = '/api/people/';

const dataGet = {
  async getPicData() {
    try {
      const response = await axios.get('/api/dataGet/');
      return response.data;
    } catch (error) {
      console.error('There was an error fetching the people data:', error);
      throw error;
    }
  },
};

export default dataGet;

