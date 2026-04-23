
// // 这块的queryTest是下边的方法的实现，有几个写几个用，分割哦！
// import {queryUser1} from "@/services/qixian";
//
// export default {
//   namespace: "qixian",
//   state: {
//     // 用来保存数据
//     data: {}
//   },
//     // payload 请求的参数
//     // call用于调用异步逻辑
//     // put用于触发 action
//
//     // yield 是一个类似 return 的关键字，只是这个函数返回的是个生成器
//     // 当你调用这个函数的时候，函数内部的代码并不立马执行 ，这个函数只是返回一个生成器对象
//     // 当你使用for进行迭代的时候，函数中的代码才会执行
//     // *定义异步方法
//     effects: {
//     * queryUser1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
//       const response = yield call(queryUser1, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
//       yield put({                                     // 这行对应下面的reducers处理函数名字
//         type: "save",
//         payload: response
//       });
//     }
//   },
//   reducers: {
//     save(state, action) {
//       return {
//         ...state,                                   // ...stat e遍历state，是为了 防止覆盖其他reducers函数返回的state
//         data: action.payload,
//       };
//     }
//   }
// }; #从这往上是展示django数据库的代码


/*import {queryList,addOne} from '@/services/qixian';*!/*/
// const delay = (millisecond) => {
//   return new Promise((resolve) => {
//     setTimeout(resolve, millisecond);
//   });
// };
// export default {
//   namespace : 'cards',
//   state     : {
//     cardsList: [ ]
//   },
//   effects: {
//     *queryList({ _ }, { call, put }) {
//       const listData = [{
//         name : 'umi',
//         desc : '极快的类 Next.js 的 React 应用框架',
//         url  : 'https://umijs.org'
//       },
//         {
//           name : 'antd',
//           desc : '一个服务于企业级产品的设计体系',
//           url  : 'https://ant.design/index-cn'
//         },
//         {
//           name : 'antd-pro',
//           desc : '一个服务于企业级产品的设计体系',
//           url  : 'https://ant.design/index-cn'
//         }
//       ];
//       yield call(delay, 50);
//       yield put({ type: 'queryList', payload: listData });
//     },
//     *addOne({ payload }, { call, put }) {
//       const rsp = yield call(addOne, payload);
//       yield put({ type: 'queryList' });
//       return rsp;
//     },
//   },
//   reducers: {
//     queryList(state, {payload}) {
//       const cardsList = payload;
//       return {
//         ...state,
//         cardsList,
//       };
//     }
//   }
// };

import {queryTest} from "@/services/qixian";

export default {
  namespace: "qixian",
  state: {
    data: []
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
  },
  reducers: {
    save(state, action) {
      return {
        ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
        data: action.payload,
      };
    }
  }
};
