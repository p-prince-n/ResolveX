
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slices/themeSlice";
import authReducer from "../features/auth/authSlice"

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    auth:authReducer
  },
  middleware: (getDefaultMiddleware)=>getDefaultMiddleware({serializableCheck: true})
  
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
