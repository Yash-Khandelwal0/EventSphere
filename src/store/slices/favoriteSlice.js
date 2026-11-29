import { createSlice } from "@reduxjs/toolkit";

const favoriteSlice = createSlice({
  name: "favorite",
  initialState: {
    items: [],
  },
  reducers: {
    toggleFavorites(state, action) {
      const event = action.payload;
      const isEventExisted = state.items.find(
        (e) => (e.id || e._id) === (event.id || event._id),
      );
      if (isEventExisted) {
        // remove
        state.items = state.items.filter(
          (e) => (e.id || e._id) !== (event.id || event._id),
        );
      } else {
        state.items.push(event);
      }
      //   console.log(isEventExisted);
    },
    removeFavorites(state) {},
    clearFavorites(state) {
      state.items = []
    },
  },
});

export const { toggleFavorites, removeFavorites, clearFavorites } =
  favoriteSlice.actions;

export default favoriteSlice.reducer;
