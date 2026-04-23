// import { fetchPosts, queryPost, createPost } from '@/services/forum';
//
// const ForumModel = {
//   namespace: 'forum',
//   state: {
//     posts: [],
//   },
//   effects: {
//     *fetchPosts(_, { call, put }) {
//       const response = yield call(fetchPosts);
//       yield put({
//         type: 'savePosts',
//         payload: response.content,
//       });
//     },
//     *queryPost({ payload }, { call, put }) {
//       const response = yield call(queryPost, payload);
//       yield put({
//         type: 'savePosts',
//         payload: response.content,
//       });
//     },
//     *createPost({ payload }, { call, put }) {
//       yield call(createPost, payload);
//       yield put({ type: 'fetchPosts' }); // 重新获取帖子列表
//     },
//   },
//   reducers: {
//     savePosts(state, action) {
//       return {
//         ...state,
//         posts: action.payload,
//       };
//     },
//
//   },
// };
//
// export default ForumModel;
import { fetchPosts, queryPost, createPost } from '@/services/forum';

const ForumModel = {
  namespace: 'forum',
  state: {
    posts: [],
  },
  effects: {
    *fetchPosts(_, { call, put }) {
      const response = yield call(fetchPosts);
      yield put({
        type: 'savePosts',
        payload: response.content,
      });
    },
    *queryPost({ payload }, { call, put }) {
      const response = yield call(queryPost, payload);
      yield put({
        type: 'savePosts',
        payload: response.content,
      });
    },
    *createPost({ payload }, { call, put }) {
      yield call(createPost, payload);
      yield put({ type: 'fetchPosts' }); // 重新获取帖子列表
    },
  },
  reducers: {
    savePosts(state, action) {
      return {
        ...state,
        posts: action.payload,
      };
    },

  },
};

export default ForumModel;
