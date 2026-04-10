import { createSlice } from "@reduxjs/toolkit";

const initialValue = {
  allCategory: [],
  allSubCategory: [],
  product: [],
};

const productSlice = createSlice({
  name: "product",
  initialState: initialValue,
  reducers: {
    setAllCategory: (state, action) => {
      state.allCategory = [...action.payload];
    },
    setAllSubCategory: (state, action) => {
      state.allSubCategory = [...action.payload];
    },
    setProduct: (state, action) => {
      state.product = [...action.payload];
    },
  },
});

export const { setAllCategory, setAllSubCategory, setProduct } = productSlice.actions;
export default productSlice.reducer;
