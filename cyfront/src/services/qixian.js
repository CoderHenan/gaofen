// import {stringify} from "qs";
//import request from "@/utils/request";
//
// // async:异步
// export async function queryUser1() {
//   return request(`/dev/Dog/`);
// }
//
// export async function queryUser2(params) {
//   return request(`/server/api//test/user?${params}`, {
//     method: "POST"
//   });
// }


// import request from '../utils/request';
//
// export function queryList() {
//   return request('/api/cards');
// }
//
// export function deleteOne(id) {
//   return request(`/api/cards/${id}`, {
//     method: 'DELETE'
//   });
// }
//
// export function addOne(data) {
//   return request('/api/cards/add', {
//     headers: {
//       'content-type': 'application/json',
//     },
//     method: 'POST',
//     body: JSON.stringify(data),
//   });
// }
//
// export function getStatistic(id) {
//   return request(`/api/cards/${id}/statistic`);
// }

import {method} from "lodash";
// import request from "@/utils/request";

// export async function queryUser1(data) {
//   console.log(data);
//   return request(`/dev/Biao/`, {
//     method: "POST",
//     data,
//   }).then(data=>{
//     alert(data);
//   });
import request from "umi-request";

export async function queryTest() {
  return request(`/api/Structure/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function queryUser2(data) {
  // console.log('777777')
  // console.log(data)
  // console.log('777777')
  return request(`/api/Biao/`, {
    method: "POST",
    data,

  }).then(data => {
    // console.log(data);
    // console.log("---------------2-2------------");
    alert(data);
  });
}

// export async function queryUser2(params) {
//   return request(`/server/api/test/user?${params}`, {
//     method: "POST",
//
//   });
// }
//
// export async function addOne(data) {
//   return request('/dev/Dog/', {
//     headers: {
//       'content-type': 'application/json',
//     },
//     method: 'POST',
//     body: JSON.stringify(data),
//   });
 //}
