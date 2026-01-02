import React from "react";
import { MenuItem, Select, InputLabel, FormControl } from "@mui/material";
import { useDispatch, useSelector } from "react-redux";
import { setTopic } from "../../app/slices/topicSlice";

const TopicFilter = () => {
  const dispatch = useDispatch();
  const topic = useSelector((state) => state.topic);

  const handleChange = (event) => {
    dispatch(setTopic(event.target.value));
  };

  return (
    <FormControl fullWidth sx={{ mb: 3 }}>
      <InputLabel>Topic</InputLabel>
      <Select value={topic} label="Topic" onChange={handleChange}>
        <MenuItem value="technology">Technology</MenuItem>
        <MenuItem value="sports">Sports</MenuItem>
        <MenuItem value="politics">Politics</MenuItem>
      </Select>
    </FormControl>
  );
};

export default TopicFilter;
