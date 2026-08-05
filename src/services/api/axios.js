import axios from "axios";

const api = axios.create({
  baseURL: "https://apistudent3.codedonor.in/api",
  headers: {
    "Content-Type": "application/json",
    
  },
});

export default api;