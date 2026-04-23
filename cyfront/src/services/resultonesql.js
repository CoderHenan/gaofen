import request from "umi-request";

export async function resultonesql(data) {

  // console.log(data)

  return request(`/api/Resultonesql/`, {
    method: "put",
    data,

  });
}
