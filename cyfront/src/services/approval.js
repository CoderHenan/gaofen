// import {request} from "umi";
import request from "umi-request";
import axios from "axios";
export async function getTakeoutList() {//这个是请求数据库数据的
  // console.log("请求数据")
  // return request(`/api/takeoutList`)
  return axios.get(`/api/Audit/`)
}

// 修改菜单


// export async function getTakeoutList(options) {
//   return request('/api/takeoutList', {
//     method: 'GET',
//     ...(options || {}),
//   });
// }
//
// //修改菜单
// export async function updateTakeoutList(data){
//   console.log(body)
//   return request('/api/Auditupdate/',{
//     //修改一般使用put
//     method:'PUT',//
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     data: body,
//     ...(options || {}),
//   })
// }
export async function createcode(data) {//这个是往数据库写数据的
  return request(`/api/platcodeadd/`, {
    method: "POST",
    data,
  })
}
export async function updateTakeoutList(data) {
  // console.log(data)
  return request(`/api/Auditupdate/`, {
    method: "put",
    data,

  });
}
