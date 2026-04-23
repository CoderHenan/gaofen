import { request } from '@umijs/max';
export async function currentUser1() {
  return request(`/api/currentUser1/`, {
    method: 'GET',
    // data:{username: 'lm', password: '123'},
  });
}

export async function getnum(options?: {[key:string]:any}) {
  return request(`/api/getnum/`, {
    method: 'GET',
    ...(options || {})
  });
}


// services/number.js


