
import { configureStore } from "@reduxjs/toolkit";
import themeReducer from "./slices/themeSlice";
import authReducer from "../features/auth/authSlice"
import ticketReducer from "../features/ticket/ticketSlice"
import adminReducer from "../features/admin/adminSlice"

export const store = configureStore({
  reducer: {
    theme: themeReducer,
    auth:authReducer,
    ticket: ticketReducer,
    admin:adminReducer
  },
  middleware: (getDefaultMiddleware)=>getDefaultMiddleware({serializableCheck: true})
  
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
