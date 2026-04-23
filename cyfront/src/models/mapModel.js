export default {
    namespace: 'map',
  
    state: {
      lng: 0,
      lat: 0,
    },
  
    reducers: {
      updatePosition(state, action) {
        return { ...state, lng: action.payload.lng, lat: action.payload.lat };
      },
    },
};