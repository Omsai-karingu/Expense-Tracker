import { configureStore } from "@reduxjs/toolkit";
import authreducer from "./slice/authslice";
import transactionReducer from "./slice/transactionslice";
import categoryReducer from "./slice/categoryslice";
import reportReducer from "./slice/reportslice";

export const store = configureStore({
  reducer: {
    auth: authreducer,
    transaction: transactionReducer,
    category: categoryReducer, 
    report:reportReducer
  },
});