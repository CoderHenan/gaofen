// // services.js 或其他服务文件夹内的文件
//
// export async function downloadImageFromServer(imageNameWithoutExtension) {
//   const response = await fetch('/api/downPic/', {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify({ imageName: imageNameWithoutExtension }),
//   });
//
//   if (response.ok) {
//     const imageUrl = await response.json();
//     return imageUrl.imageUrl;
//   } else {
//     console.error('Failed to get image URL from server');
//     throw new Error('Failed to get image URL from server');
//   }
// }


// services.js 或相应的服务文件
export async function downloadImageFromServer(imageNameWithoutExtension) {
  const response = await fetch('/api/downPic/', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ imageName: imageNameWithoutExtension }),
  });

  if (response.ok) {
    const imageUrl = await response.json();
    return imageUrl.imageUrl;
  } else {
    console.error('Failed to get image URL from server');
    throw new Error('Failed to get image URL from server');
  }
}

