import { createSlice } from "@reduxjs/toolkit";
import img1 from "../../../assets/img1.jpg";
import img2 from "../../../assets/img2.jpg";
import img3 from "../../../assets/img3.jpg";

const initialProducts = [
  {
    pName: "Jacket",
    pPrice: "$50.00",
    img: img1,
  },
  {
    pName: "Jacket",
    pPrice: "$50.00",
    img: img1,
  },
  {
    pName: "Jacket",
    pPrice: "$50.00",
    img: img1,
  },
  {
    pName: "t-shirt",
    pPrice: "$50.00",
    img: img2,
  },
  {
    pName: "t-shirt",
    pPrice: "$50.00",
    img: img2,
  },
  {
    pName: "t-shirt",
    pPrice: "$50.00",
    img: img2,
  },
  {
    pName: "t-shirt",
    pPrice: "$50.00",
    img: img2,
  },
  {
    pName: "shoes",
    pPrice: "$50.00",
    img: img3,
  },
  {
    pName: "shoes",
    pPrice: "$50.00",
    img: img3,
  },
  {
    pName: "shoes",
    pPrice: "$50.00",
    img: img3,
  },
];

const productslice = createSlice({
  name: "Products",
  initialState: {
    products: initialProducts,
  },
  reducers: {},
});

export const productsReducer = productslice.reducer;
