import axiosInstance from "../axiosInstance/axiosInstance";
import { endpoints } from "../endpoints/endpoints";

// Fetch everything news
export const fetchEverythingNews = async (search, page = 1, pageSize = 10) => {
  const response = await axiosInstance.get(endpoints.everything, {
    params: {
      q: search,
      page,
      pageSize,
    },
  });
  return response.data;
};

// Fetch top headlines news
export const fetchTopHeadlines = async (params) => {
  const response = await axiosInstance.get(endpoints.topHeadlines, {
    params,
  });
  return response.data;
};
