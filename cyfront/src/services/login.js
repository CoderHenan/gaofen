import request from "umi-request";
// 登录接口板、
export async function login(data) {
  return request(`/api/login1/`, {
    method: "POST",
    headers: {
      'Content-Type': 'application/json',
    },
    data,
  })
}

export async function currentUser() {
  return request(`/api/currentUser1/`, {
    method: 'GET',
    // data:{username: 'lm', password: '123'},
  });

}

export async function fakeAccountLogin(params) {
  return request(`/api/login/`, {
    method: 'POST',
    data: params,
  });
}
// export async function getFakeCaptcha(mobile) {
//   return request(`/api/login1/captcha?mobile=${mobile}`);
// }
