import { queryHome } from '@/services/api';

export default {
  namespace: 'home',

  state: {
    list: [],
  },

  effects: {
    *fetch({ payload }, { call, put }) {
      const response = yield call(queryHome, payload);
      yield put({
        type: 'show',
        payload: response,
      });
    },
  },

  reducers: {
    show(state, action) {
      return {
        ...state,          //...state的含义是将旧的state copy一份出来，然后通过action中的theme替换到之前state中的theme来生成一个新的state
        list: action.payload,
      };
    },
  },
};
