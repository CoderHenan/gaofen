// deleteService.js

import axios from 'axios';

export const deletePicture = async (id) => {
  try {
    const response = await axios.delete(`/api/deletePic/`, {
      data: { id },
    });
    if (response.data.success) {
      return true; // 返回 true 表示删除成功
    } else {
      throw new Error(response.data.message || 'Delete failed');
    }
  } catch (error) {
    console.error('Error deleting record:', error);
    throw error; // 抛出错误，以便调用者可以处理
  }
};
