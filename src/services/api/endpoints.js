export const AUTH_API = {
  REGISTER: "/User",
  LOGIN: "/Auth/Login",
  FORGOT_PASSWORD: "/Auth/forget-password",
  VERIFY_OTP: "/Auth/verify-otp",
  RESET_PASSWORD: "/Auth/reset-password",
  CHANGE_PASSWORD: "/Auth/Change-password",
};

export const ADMIN_API = {
  ADMIN_REGISTER: "/Admin/Admin-Register",
  LOGIN: "/Admin/Admin-Login",

  ADD_EMPLOYEE: "/Admin/Add-Employee",
  UPDATE_EMPLOYEE: "/Admin/Update-Employee",
  DELETE_EMPLOYEE: "/Admin/Delete-Employee",
  DELETE_USER: "/User/Delete-User",
  VIEW_EMPLOYEE: "/Admin/View-Employee",
  VIEW_USERS: "User",
};

export const TICKET_API = {
    CREATE: "/Ticket",
    GET_ALL: "/Ticket",
    GET_BY_ID: "/Ticket/",
    UPDATE: "/Ticket/",
    UPDATE_STATUS: "/Ticket/update-ticket-status",
    DELETE: "/Ticket",
    GET_BY_USER: "/Ticket/my-tickets",
};