import request from "umi-request";

export async function getdigital() {
  return request(`/api/Digital/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}


export async function getvariety() {
  return request(`/api/Variety/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function gettownship() {
  return request(`/api/Township/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function townshipquery(data) {//这个是查询数据的
  // console.log("传到service了！");
  // console.log(data);
  return request(`/api/Townshipquery/`, {
    method: "POST",
    data,
  })
}
export async function getsumtparel() {
  return request(`/api/Sumtparel/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function gettsumdigital() {
  return request(`/api/TSumdigital/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function getusumdigital() {
  return request(`/api/USumdigital/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function getddigital() {
  return request(`/api/Ddigital/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}

