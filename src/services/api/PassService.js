import api from "./axios";
import { AUTH_API } from "./endpoints";

export const forgotPassword = (data) =>
  api.post(AUTH_API.FORGOT_PASSWORD, data);

export const verifyOTP = (data) =>
  api.post(AUTH_API.VERIFY_OTP, data);

export const resetPassword = (data) =>
  api.post(AUTH_API.RESET_PASSWORD, data);

export const changePassword = (data) =>
  api.post(AUTH_API.CHANGE_PASSWORD, data);

