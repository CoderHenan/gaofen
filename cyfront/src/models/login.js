// * test1({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
//    console.log(payload);
//    const response4 = yield call(user, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
//    yield put({                                     // 这行对应下面的reducers处理函数名字
//      type: "save1",
//      payload: response4
//    });
//  },
//    import {login1} from "@/services/login1";
//
//
// export default {
//   namespace: "login1",
//   state: {
//     data: {}
//   },
//   effects: {
//     * test({payload}, {call, put}) {             // call 其实是一个函数，和 yield 关键字配合使用处理异步逻辑，call 第一个参数是一个函数，要求函数返回 Promise，之后的参数是该函数调用时的入参。yield call 调用后就阻塞了，Promise 被解析后，得到异步调用的结果，存储到 data 中，然后程序才能继续进行
//       console.log(payload);
//       const response = yield call(login1, payload);// put 也是一个函数，put 和 yield 配合使用，用来派发一个 action，和 dispatch 的功能 一模一样！只不过是在 effect 函数中使用而已。
//       yield put({                                     // 这行对应下面的reducers处理函数名字
//         type: "save",
//         payload: response
//       });
//     },
//
//   },
//   reducers: {
//     save(state, action) {
//       return {
//         ...state,                                    // ...state遍历state，是为了 防止覆盖其他reducers函数返回的state
//         data: action.payload,
//       };
//     },
//
//   }
import {stringify} from 'querystring';
import {history} from 'umi';
import {fakeAccountLogin, login} from '@/services/login';
import {outLogin1} from '@/services/ant-design-pro/api';
import {setAuthority} from '@/utils/authority';
import {getPageQuery} from '@/utils/utils';
import {message} from 'antd';

const Model = {
  namespace: 'login',
  state: {
    status: undefined,
  },
  effects: {
    * login({payload}, {call, put}) {
      // console.log("未从服务端获取的 model层 payload")
      // console.log(payload)
      const response = yield call(fakeAccountLogin, payload);//fakeAccountLogin在service目录下
      // console.log('调用server层 返回后payload')
      //  console.log("6656565656546565")
      // console.log(response)

      yield put({
        type: 'changeLoginStatus',
        payload: response,
      }); // login1 successfully

      if (response.status === 'ok') {
        reloadAuthorized();
        const urlParams = new URL(window.location.href);
        // console.log("输出登录成功后跳转链接")
        // console.log(window.location.href)
        // console.log("输出登录成功后跳转链接urlParams.origin")
        const params = getPageQuery();
        // console.log("params?")
        // console.log(params)
        message.success('🎉 🎉 🎉  登录成功！');
        let {redirect} = params;
        // console.log("redirect?");
        // console.log(redirect);
        if (redirect){
          // console.log(redirect);
          const redirectUrlParams = new URL(redirect);
          // console.log(redirectUrlParams);
          if (redirectUrlParams.origin === urlParams.origin) {
            redirect = redirect.substr(urlParams.origin.length);
            if (redirect.match(/^\/.*#/)) {
              redirect = redirect.substr(redirect.indexOf('#') + 1);
            }
          } else {
            // window.location.href = 'http://localhost:8000/data/data';
            window.location.href = redirect;
            return;
          }
        }
        history.replace(redirect || '/');  // 用于实现跳转到新页面 history.replace()
      }
    },

    logout() {
      // console.log("-----------------logout")
      const {redirect} = getPageQuery(); // Note: There may be security issues, please note

      if (window.location.pathname !== '/login1' && !redirect) {
        history.replace({
          pathname: '/login1',
          search: stringify({
            redirect: window.location.href,
          }),
        });
      }
    },
  },
  reducers: {
    changeLoginStatus(state, {payload}) {
      setAuthority(payload.currentAuthority);
      return {...state, status: payload.status, type: payload.type};
    },
  },
};
export default Model;

