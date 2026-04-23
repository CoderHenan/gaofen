import {queryTest3} from "@/services/tparel";



export default {
  namespace: "serialnumber",
  state: {
   serialnumberlist:[],



  },
  effects: {
    *serialnumberlist({payload},{call,put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      const response = yield call(queryTest3,payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "save",
        payload: response
      });
    },
  },

  reducers: {
    save(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        serialnumberlist: action.payload,


      };
    },

  }
};

