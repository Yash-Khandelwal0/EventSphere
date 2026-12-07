import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    search: "",
    category: "",
    format: "",
    entry: "",
  },
  reducers: {
    setFormat(state, action) {
        state.format = action.payload
    },
    setEntry(state, action) {
      state.entry = action.payload
    },
  },
});

export const {setFormat, setEntry} = filterSlice.actions;

export default filterSlice.reducer;
