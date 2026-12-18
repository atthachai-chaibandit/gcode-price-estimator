import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./features/auth/authSlice";
import { rootApi } from "./service/a_rootapi";

export const makeStore = () =>
  configureStore({
    reducer: {
      auth: authReducer,
      [rootApi.reducerPath]: rootApi.reducer,
    },
    middleware: (getDefault) => getDefault().concat(rootApi.middleware),
  });

export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore["getState"]>;
export type AppDispatch = AppStore["dispatch"];
