// import { fetchSurveyStatistics } from '@/services/sumprosearch';
//
// export default {
//   namespace: 'surveyStatistics',
//   state: {
//     data: {
//       total_count: 0,
//       surveyed_count: 0,
//       not_surveyed_count: 0,
//       type_count: 0,
//     },
//     loading: true,
//   },
//   effects: {
//     *fetchSurveyStatistics(_, { call, put }) {
//       yield put({ type: 'setLoading', payload: true }); // 设置加载状态为 true
//       const response = yield call(fetchSurveyStatistics);
//       yield put({
//         type: 'save',
//         payload: response,
//       });
//       yield put({ type: 'setLoading', payload: false }); // 设置加载状态为 false
//     },
//   },
//   reducers: {
//     save(state, action) {
//       return {
//         ...state,
//         data: action.payload,
//       };
//     },
//     setLoading(state, action) {
//       return {
//         ...state,
//         loading: action.payload,
//       };
//     },
//   },
// };
import { fetchSurveyStatistics, fetchBasicSituationStatistics } from '@/services/sumprosearch';

export default {
  namespace: 'surveyStatistics',
  state: {
    data: {
      total_count: 0,
      surveyed_count: 0,
      not_surveyed_count: 0,
      type_count: 0,
    },
    basicSituationData: [], // 新增状态
    loading: true,
  },
  effects: {
    *fetchSurveyStatistics(_, { call, put }) {
      yield put({ type: 'setLoading', payload: true });
      const response = yield call(fetchSurveyStatistics);
      yield put({
        type: 'saveSurveyStatistics',
        payload: response,
      });
      yield put({ type: 'setLoading', payload: false });
    },
    *fetchBasicSituationStatistics(_, { call, put }) {
      yield put({ type: 'setLoading', payload: true });
      const response = yield call(fetchBasicSituationStatistics);
      yield put({
        type: 'saveBasicSituationStatistics',
        payload: response.basic_situation_data,
      });
      yield put({ type: 'setLoading', payload: false });
    },
  },
  reducers: {
    saveSurveyStatistics(state, action) {
      return {
        ...state,
        data: action.payload,
      };
    },
    saveBasicSituationStatistics(state, action) {
      return {
        ...state,
        basicSituationData: action.payload,
      };
    },
    setLoading(state, action) {
      return {
        ...state,
        loading: action.payload,
      };
    },
  },
};
