import {queryTest,queryTest1,auditquery,auditdelete,auditupdate} from "@/services/verify";



export default {
  namespace: "verify",
  state: {
    data: [],
    data1:[],
  },
  effects: {
    *test({payload},{call,put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      const response = yield call(queryTest,payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      // console.log(response);
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "save",
        payload: response
      });
    },
      *test1({payload},{call,put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      const response4 = yield call(queryTest1,payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      // console.log(response4);
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "save4",
        payload4: response4
      });
    },
    * searchdate1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      // console.log("检索操作传到model了！");
      // console.log(payload);
      const response2 = yield call(auditquery, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "searchdate",
        payload2: response2
      });
    },
    * ondelete({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      // console.log("删除操作传到model了！");
      const response1 = yield call(auditdelete, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      return yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "delete",
        payload1: response1
      })
    },
     * update1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      //  console.log("传到我这来了");
      // console.log(payload);
      const response3 = yield call(auditupdate, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "update",
        payload3: response3
      });
    },
  },
  reducers: {
    save(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload,
      };
    },
     save4(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data1: action.payload4,
      };
    },
    delete(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload1,


      };
    },
    searchdate(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload2,
        data1: action.payload2,


      };
    },
    update(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload3,
      };
    },
  }
};
