import { configureStore } from "@reduxjs/toolkit";
import topicReducer from "./slices/topicSlice";

export const store = configureStore({
  reducer: {
    topic: topicReducer,
  },
});
