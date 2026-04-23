// // uploadService.js
// import axios from 'axios';
//
// export const uploadImage = async () => {
//   console.log("1.触发servcies")
//   try {
//     console.log("2.触发servcies")
//     const formData = new FormData();
//     // 假设 selectedImageFile 是要上传的图片文件
//     formData.append('image', selectedImageFile);
//     console.log("3.触发servcies")
//
//     // 发送POST请求到后端的上传图片API端点
//     const response = await axios.post('/api/upload/', formData, {
//       headers: {
//         'Content-Type': 'multipart/form-data'
//       }
//     });
//     return response.data;
//   } catch (error) {
//     throw error; // 如果出现错误，将错误抛出以便处理
//   }
// };


// uploadImageRequest.js

// async function uploadImage(imageFile) {
//   try {
//     const formData = new FormData();
//     formData.append('image', imageFile);
//     console.log(formData)
//     const response = await fetch('/api/upload/', {
//       method: 'POST',
//       body: formData,
//       //如果需要添加其他头部信息，比如授权令牌等，请在这里添加
//       // headers: {
//       //   'Authorization': 'Bearer your-token',
//       // },
//     });
//     if (!response.ok) {
//       throw new Error('图片上传失败');
//     }
//
//     const responseData = await response.json();
//     // 图片上传成功后的处理逻辑
//     console.log('图片上传成功');
//     return responseData;
//   } catch (error) {
//     // 处理上传失败的情况
//     console.error('上传图片时出错:', error);
//     throw error;
//   }
// }
//
// export default uploadImage;


// 用于封装API请求的文件
export const uploadImage = async (imageFile) => {
  const formData = new FormData();
  formData.append('image', imageFile);
  try {
    const response = await fetch('/api/upload/', {
      method: 'POST',
      body: formData,
    });
    console.log(formData)

    if (!response.ok) {
      throw new Error(`上传失败，状态码：${response.status}`);
    }

    return response; // 如果需要可以处理返回的数据
  } catch (error) {
    console.error('上传文件时发生错误:', error);
    throw error;
  }
};
