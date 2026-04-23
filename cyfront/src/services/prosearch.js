import request from "umi-request";

export async function getProLists() {
  return request(`/api/Prolists/`,{
    method: 'GET',
  });
}
export async function proadd(formData,options){
  console.log("add传到services了");
  console.log(formData);
  return request('/api/proadd/',{
    //修改一般使用put
    method:'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    data: formData,

    ...(options || {}),
  })
}

export  async function prodelete(data) {
  console.log("DELETE传到services了");
  console.log(data);
  return request(`/api/prodelete/`, {
    data,
    method: 'DELETE',
    body: JSON.stringify(data),
  });
}

//这是查询数据的
export async function proquery(data) {
  console.log("传到service了！");
  console.log(data);
  return request(`/api/proquery/`, {
    method: "POST",
    data,
  })
}

export async function todoedit(data) {
  // console.log('777777')
  // console.log(data)
  // console.log('777777')
  return request(`/api/todoedit/`, {
    method: "put",
    data,
  });
}

// export async function downdata(data) {
//   console.log("下载数据请求已发送到服务");
//   console.log(data);
//   return request(`/api/downdata/`, {
//     method: "GET",
//     data,
//   });
// }
