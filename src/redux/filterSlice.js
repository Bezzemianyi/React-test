import { createSlice } from "@reduxjs/toolkit";

const filterSlice = createSlice({
  name: "filters",
  initialState: {
    sortBy: "name",
  },
  reducers: {
    setSortBy(state, action) {
      state.sortBy = action.payload;
    },
  },
});

export const { setSortBy } = filterSlice.actions;
export const filterReducer = filterSlice.reducer;
