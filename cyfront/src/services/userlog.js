import request from "umi-request";

export async function queryTest() {
  return request(`/api/Userlog/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function userlogadd(data) {

  console.log(data)

  return request(`/api/Userlogadd/`, {
    method: "POST",
    data,

  })
    // .then(data => {
    // console.log(data);
    // console.log("---------------2-2------------");
    // alert(data);
  // });
}

export  async function userlogdelete(data) {
  // console.log("传到services了");
  // console.log(data);
  return request(`/api/Userlogdelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}
export async function userlogupdate(data) {

  // console.log(data)

  return request(`/api/Userlogupdate/`, {
    method: "put",
    data,

  });
}
export async function userlogquery(data) {//这个是查询数据的
  // console.log("传到service了！");
  // console.log(data);
  return request(`/api/Userlogquery/`, {
    method: "POST",
    data,
  })
}
