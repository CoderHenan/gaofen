import request from "umi-request";

export async function queryTest() {
  return request(`/api/Audit/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function queryTest1() {
  return request(`/api/Audit1/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}

export async function auditquery(data) {//这个是查询数据的
  console.log("传到service了！");
  console.log(data);
  return request(`/api/Auditquery/`, {
    method: "POST",
    data,
  })
}
export  async function auditdelete(data) {
  console.log("传到services了");
  console.log(data);
  return request(`/api/Auditdelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}
export async function auditadd(data) {



  return request(`/api/Auditadd/`, {
    method: "POST",
    data,

  });
}
export async function auditadd2(data) {


  return request(`/api/Auditadd2/`, {
    method: "POST",
    data,

  });
}
export async function auditupdate(data) {



  return request(`/api/Auditupdate/`, {
    method: "PUT",
    data,

  });
}
