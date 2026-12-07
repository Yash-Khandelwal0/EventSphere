import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    search: "",
    category: "",
    format: "",
    isPaid: "",
  },
  reducers: {
    setFormat(state, action) {
        state.format = action.payload
    },
    setisPaid(state, action) {
      state.isPaid = action.payload
    },
  },
});

export const {setFormat, setisPaid} = filterSlice.actions;

export default filterSlice.reducer;
