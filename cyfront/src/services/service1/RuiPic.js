// api.js
export const fetchSharpenImage = async (currentImage) => {
  try {
    const response = await fetch('/api/sharpen/', {
        method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ image: currentImage }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const result = await response.json();
    if (result.success) {
      return result.sharpenedImage; // 返回锐化后的图片URL
    } else {
      throw new Error(result.message);
    }
  } catch (error) {
    console.error('Error during image sharpening:', error);
    throw error; // 将错误抛出，以便调用者可以处理
  }
};
