import {request} from "@umijs/max";

// export const getTodoLists = async () =>{
//   return request('/api/todoLists')
// }

// export async function getTodoLists()  {
//   return request(`/api/todoLists/`, {
//      method: 'GET',
//      // data:{username: 'lm', password: '123'},
//    });
// }

export async function getTodoLists() {
  return request('/api/todoLists/', {
    method: 'GET',
  });
}


// export async function getTodoLists(options?: { [key: string]: any }) {
//   return request<Record<string, any>>('/api/todoLists', {
//     method: 'GET',
//     ...(options || {}),
//   });
// }


// export async function getTodoLists() {
//   return request(`/api/currentUser1/`, {
//     method: 'GET',
//     // data:{username: 'lm', password: '123'},
//   });
// }

