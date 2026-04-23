import {resultonesql} from "@/services/resultonesql";



export default {
  namespace: "resultonesql",
  state: {
    data: []
  },
  effects: {
     * update1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      //  console.log("传到我这来了");
      // console.log(payload);
      const response3 = yield call(resultonesql, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "update",
        payload3: response3
      });
    },
  },
  reducers: {
    update(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload3,
      };
    },
  }
};
