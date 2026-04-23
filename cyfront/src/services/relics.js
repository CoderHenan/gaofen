import request from 'umi-request';

// 获取文物列表的函数
export async function getRelics(options) {
  return request('/api/map', {
    method: 'GET',
    ...(options || {}),
  });
}

// 根据关键词搜索文物的函数
export async function searchRelics(keyword) {
  return request(`/api/map/search?keyword=${keyword}`, {
    method: 'GET',
  });
}

// 新添加的获取图片的函数
export async function getMapImage(name) {
  return request('/api/locate_img', {
    method: 'GET',
    params: { name },
  });
}
