import axios from "axios";
import { baseUrl } from "../endpoints/endpoints";

const axiosInstance = axios.create({
  baseURL: baseUrl,
  params: {
    apiKey: `cc1dda3fd05f4f1b9ecd9d375c2b91d2`,
  },
});

export default axiosInstance;
