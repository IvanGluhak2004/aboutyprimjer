import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  categories: ["Man", "Woman", "Kids", "Best Offers", "Accessories"],
};

const categorySlice = createSlice({
  name: "Category",
  initialState: initialState,
});
export const categoryReducer = categorySlice.reducer;
