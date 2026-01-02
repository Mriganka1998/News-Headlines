import { createSlice } from "@reduxjs/toolkit";

const topicSlice = createSlice({
  name: "topic",
  initialState: "technology",
  reducers: {
    setTopic: (state, action) => action.payload,
  },
});

export const { setTopic } = topicSlice.actions;
export default topicSlice.reducer;
