import {getdigital,getddigital,getusumdigital,gettsumdigital,getsumtparel,gettownship,townshipquery} from "@/services/homechart";

// getvariety()
export default {
  namespace: "homechart",
  state: {
    data: [],
    data1: [],
    data2: [],
    data4: [],


  },
  effects: {
    *test({payload},{call,put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      // console.log(payload)
      const response4 = yield call(getusumdigital,payload);
      const response = yield call(gettsumdigital,payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      const response1 = yield call(getsumtparel,payload);
      const response2 = yield call(gettownship,payload);
      // const response5 = yield call(getdigital,payload);
      // const response6 = yield call(getddigital,payload);
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "save",
        payload: response,
        payload1: response1,
        payload2: response2,
        payload4: response4,

        //  payload5: response5,
        // payload6: response6,



      });
    },
    * searchdate1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      // console.log("检索操作传到model了！");
      // console.log(payload);
      const response3 = yield call(townshipquery, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "searchdate",
        payload3: response3
      });
    },

  },
  reducers: {

    save(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload,
        // payload5,
        // payload6,

        data1: action.payload1,
        data2: action.payload2,
        data4: action.payload4,



      };
    },
    searchdate(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data2: action.payload3,


      };
    },
  }
};
