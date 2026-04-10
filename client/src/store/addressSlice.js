import { createSlice } from "@reduxjs/toolkit";

const initialValue = {
  addressList: [],
};

const addressSlice = createSlice({
  name: "addresses",
  initialState: initialValue,
  reducers: {
    setAddresses: (state, action) => {
      state.addressList = action.payload;
    },
  },
});

export const { setAddresses } = addressSlice.actions;
export default addressSlice.reducer;
