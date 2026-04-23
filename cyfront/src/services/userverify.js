import request from "umi-request";

export async function queryTest() {
  return request(`/api/Userverify/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function Userverifyadd(data) {

  console.log(data)

  return request(`/api/Userverifyadd/`, {
    method: "POST",
    data,

  })
    // .then(data => {
    // console.log(data);
    // console.log("---------------2-2------------");
    // alert(data);
  // });
}

export  async function Userverifydelete(data) {
  // console.log("传到services了");
  // console.log(data);
  return request(`/api/Userverifydelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}
export async function Userverifyupdate(data) {

  // console.log(data)

  return request(`/api/Userverifyupdate/`, {
    method: "put",
    data,

  });
}
export async function Userverifyquery(data) {//这个是查询数据的
  // console.log("传到service了！");
  // console.log(data);
  return request(`/api/Userverifyquery/`, {
    method: "POST",
    data,
  })
}
