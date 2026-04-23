import {getRelics, searchRelics} from "@/services/relics";

const relicsModel = {
  namespace: 'relics',
  state: {
    relics_list: [],
    searchResults: [],
    loading: false,
  },
  effects: {
    *fetchRelics(_, { call, put }) {
      yield put({ type: 'setLoading', payload: true });
      try {
        const response = yield call(getRelics);
        yield put({ type: 'saveRelics', payload: response.relics });
      } catch (error) {
        console.error('Error fetching relics data:', error);
      }
      yield put({ type: 'setLoading', payload: false });
      console.log('tttttttttttttttttttttttttttttttttttt');
    },
    *searchRelics({ payload }, { call, put }) { // 新增搜索 effect
      yield put({ type: 'setLoading', payload: true });
      const { keyword } = payload;
      try {
        const response = yield call(searchRelics, keyword);
        yield put({ type: 'saveSearchResults', payload: response.results });
      } catch (error) {
        console.error('Error searching relics:', error);
      }
      yield put({ type: 'setLoading', payload: false });
    },
  },
  reducers: {
    saveRelics(state, action) {
      return {
        ...state,
        relics_list: action.payload,
      };
    },
    saveSearchResults(state, action) { // 新增保存搜索结果 reducer
      return {
        ...state,
        // searchResults: action.payload,
        searchResults: action.payload,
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
export default relicsModel;
