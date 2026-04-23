import request from "umi-request";

export async function queryTest() {
  return request(`/api/Tparellog/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function tparellogadd(data) {

  console.log(data)

  return request(`/api/Tparellogadd/`, {
    method: "POST",
    data,

  })
    // .then(data => {
    // console.log(data);
    // console.log("---------------2-2------------");
    // alert(data);
  // });
}
//
// export async function queryProvince() {
//   return request('/api/geographic/province');
// }
// export async function queryCity(province) {
//   return request(`/api/geographic/city/${province}`);}

export  async function tparellogdelete(data) {
  // console.log("传到services了");
  // console.log(data);
  return request(`/api/Tparellogdelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}
export async function tparellogupdate(data) {

  // console.log(data)

  return request(`/api/Tparellogupdate/`, {
    method: "put",
    data,

  });
}
export async function tparellogquery(data) {//这个是查询数据的
  // console.log("传到service了！");
  // console.log(data);
  return request(`/api/Tparellogquery/`, {
    method: "POST",
    data,
  })
}
