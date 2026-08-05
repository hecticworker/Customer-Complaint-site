import api from "./axios";
import { AUTH_API, TICKET_API } from "./endpoints";

export const login = (data) => {
  return api.post(AUTH_API.LOGIN, data);
};

export const register = (data) =>{
  return api.post(AUTH_API.REGISTER, data);
}

export const createTicket = (data) =>
  api.post(TICKET_API.CREATE, data);