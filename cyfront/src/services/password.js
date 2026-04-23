import request from "umi-request";

// export async function queryProvince() {
//   return request('/api/geographic/province');
// }
// export async function queryCity(province) {
//   return request(`/api/geographic/city/${province}`);}

export async function password(data) {

  console.log(data)

  return request(`/api/Account/`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
    },
    data,

  });
}

export async function accountupdate(data) {

  // console.log(data)

  return request(`/api/Accountupdate/`, {
    method: "put",
    data,

  });
}
export async function accountadd(data) {

  // console.log(data)

  return request(`/api/Accountadd/`, {
    method: "POST",
    data,

  })
}

export async function passwordget() {
  return request(`/api/Passwordget/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
