import request from "umi-request";

export async function queryHome() {
  return request(`/api/home`)
}
