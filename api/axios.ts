import axios from "axios";
import { Platform } from "react-native";

const baseURL = {
  ios: "http://localhost:3030",
  android: "http://10.0.2.2:3000",
};

const axiosInstance = axios.create({
  baseURL: Platform.OS === "ios" ? baseURL.ios : baseURL.android,
});

export default axiosInstance;
