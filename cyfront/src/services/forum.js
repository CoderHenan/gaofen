// import request from 'umi-request';
//
// export async function fetchPosts() {
//   return request('/api/posts/', {
//     method: 'GET',
//   });
// }
//
// export async function queryPost(params) {
//   return request('/api/posts/query/', {
//     method: 'POST',
//     data: params,
//   });
// }
//
// export async function createPost(params) {
//   return request('/api/posts/add/', {
//     method: 'POST',
//     data: params,
//   });
// }
import request from 'umi-request';

export async function fetchPosts() {
  return request('/api/posts/', {
    method: 'GET',
  });
}

export async function queryPost(params) {
  return request('/api/posts/query/', {
    method: 'POST',
    data: params,
  });
}

export async function createPost(params) {
  return request('/api/posts/add/', {
    method: 'POST',
    data: params,
  });
}
