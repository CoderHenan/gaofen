import request from "umi-request";

// export async function queryProvince() {
//   return request('/api/geographic/province');
// }
// export async function queryCity(province) {
//   return request(`/api/geographic/city/${province}`);}

export async function useradd(data) {

  // console.log(data)

  return request(`/api/User/`, {
    method: "POST",
    headers:{
      'Content-Type': 'application/json',
    },
    data,

  })
}

export async function queryTest() {
  return request(`/api/Userget/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}

export async function userupdate(data) {
  console.log("service获取到啦",data)
  return request(`/api/Userupdate/`, {
    method: "put",
    data,

  });
}
export  async function userdelete(data) {
  // console.log(data);
  return request(`/api/Userdelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}
export async function userquery(data) {//这个是查询数据的
  // console.log(data);
  return request(`/api/Userquery/`, {
    method: "POST",
    data,
  })
}
