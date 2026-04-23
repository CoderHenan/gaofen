import request from "umi-request";
import axios from "axios";
export async function getuser(options){
  console.log("上传数据")
  return axios.post(`/api/upload_handle/`)
}
export async function queryTest() {
  return request(`/api/Tparel/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}
export async function queryTest2() {
  return request(`/api/Tparel2/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}

export async function queryTest3() {
  return request(`/api/Serialnumber/`, {
    method: 'GET',
    // headers: {'content-type':'application/json'},
  });
}



export async function tpareladd(formData,options){
  return request('/api/Tpareladd/',{
    //修改一般使用put
    method:'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: formData,
    ...(options || {}),
  })
}
// export async function tpareladd(formData) {
//   console.log('777777')
//   console.log(formData)
//   console.log('777777')
//   return request(`/api/Tpareladd/`, {
//     method: "POST",
//     data:formData,
//
//   })
//
// }
//
// export async function queryProvince() {
//   return request('/api/geographic/province');
// }
// export async function queryCity(province) {
//   return request(`/api/geographic/city/${province}`);}

export  async function tpareldelete(data) {
  console.log("传到services了");
  console.log(data);
  return request(`/api/Tpareldelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}
export async function tparelupdate(data) {
  // console.log('777777')
  // console.log(data)
  // console.log('777777')
  return request(`/api/Tparelupdate/`, {
    method: "put",
    data,

  });
}

export async function tparelquery(data) {//这个是查询数据的
  // console.log("传到service了！");
  // console.log(data);
  return request(`/api/Tparelquery/`, {
    method: "POST",
    data,
  })
}
export async function uploadadd(data) {

  // console.log(data)

  return request(`/api/upload_handle/'`, {
    method: "POST",
    data,

  })
}
