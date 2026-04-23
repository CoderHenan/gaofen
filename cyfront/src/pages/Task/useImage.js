// useImage.js
import { useState } from 'react';

const useImage = () => {
  const [displayImage, setDisplayImage] = useState('');

  return { displayImage, setDisplayImage };
};

export default useImage;
