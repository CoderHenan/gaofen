//import {getProLists, tododelete, todoquery,todoedit} from '@/services/prosearch';
import {getProLists,proquery,proadd,todoedit} from '@/services/prosearch';

export default {
  namespace: 'prosearch',

  state: {
    ProList: [],
    // data:[],
    // data1:[],
  },

  effects: {
    * getProList({payload}, {call, put}) {
      const response = yield call(getProLists, payload);
      yield put({
        type: 'setProList',
        payload: response,
      });
    },
    * ondelete({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      console.log("删除操作传到model了！");
      const response1 = yield call(prodelete, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      return yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "delete",
        payload1: response1
      })
    },
    * searchdate1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      console.log("检索操作传到model了！",payload);
      console.log(payload);
      const response2 = yield call(proquery, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "searchdate",
        payload2: response2
      });
    },
    * todoedit({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
      // console.log(payload);
      const response3 = yield call(todoedit, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
      yield put({                                     // 这行对应下面的reducers处理函数名字
        type: "update",
        payload3: response3
      });
    },
    // *downdata({ payload }, { call, put }) {
    //   console.log("下载操作传到model了！");
    //   try {
    //     const response = yield call(downdata, payload);
    //     // 在这里可以处理下载完成后的逻辑，比如显示成功的提示等
    //     yield put({
    //       type: 'downloadSuccess',
    //     });
    //   } catch (error) {
    //     // 在这里可以处理下载失败后的逻辑，比如显示错误信息等
    //     yield put({
    //       type: 'downloadFailed',
    //       payload: error,
    //     });
    //   }
    // },
    },

    reducers: {
      setProList(state, action) {
        return {
          ...state,          //...state的含义是将旧的state copy一份出来，然后通过action中的theme替换到之前state中的theme来生成一个新的state
          ProList: action.payload,
        };
      },
      delete(state, action) {
        return {
          ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
          ProList: action.payload1,
        };
      },
      searchdate(state, action) {
        return {
          ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
          ProList: action.payload2,
        };
      },
      update(state, action) {
        return {
          ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
          ProList: action.payload3,
        };
      },
      // downloadSuccess(state, action) {
      // // 可以在这里处理下载成功后的状态更新逻辑
      //   return {
      //     ...state,
      //     // 更新相关状态字段
      //   };
      // },

      // downloadFailed(state, action) {
      //   // 可以在这里处理下载失败后的状态更新逻辑
      //   return {
      //     ...state,
      //     // 更新相关状态字段，比如错误信息等
      //   };
      // },
    },
  };
