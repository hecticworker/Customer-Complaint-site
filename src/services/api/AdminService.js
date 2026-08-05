import api from "./axios";
import { AUTH_API, ADMIN_API, TICKET_API } from "./endpoints";

export const adminRegister = (data) =>
    api.post(AUTH_API.ADMIN_REGISTER, data);

export const adminLogin = (data) =>
  api.post(ADMIN_API.LOGIN, data);

// edit apis
export const addEmployee = (data) =>
  api.post(ADMIN_API.ADD_EMPLOYEE, data);

export const updateEmployee = (id, data) =>
    api.put(ADMIN_API.UPDATE_EMPLOYEE, data, {
        params: {
            id,
        },
    });

export const deleteEmployee = (id) =>
    api.delete(ADMIN_API.DELETE_EMPLOYEE, {
        params: {
            id,
        },
    });

export const deleteUser = (id) =>
    api.delete(ADMIN_API.DELETE_USER, {
        params: {
            id,
        },
    });

export const viewEmployee = () =>
    api.get(ADMIN_API.VIEW_EMPLOYEE);

export const viewUsers = () =>
    api.get(ADMIN_API.VIEW_USERS);


// tickets

export const submitTicket = async (formData) => {
    const response = await api.post("/Ticket", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });

    return response.data;
};

export const getAllTickets = () =>
    api.get(TICKET_API.GET_ALL);

export const getTicketById = (id) =>
    api.get(`${TICKET_API.GET_BY_ID}/${id}`);

export const updateTicket = (id, data) =>
    api.put( `${TICKET_API.UPDATE}/${id}`, data );

export const updateTicketStatus = (data) =>
    api.get( TICKET_API.UPDATE_STATUS,
        { params: data }
    );

export const deleteTicket = (id) =>
    api.delete(`${TICKET_API.DELETE}/${id}`);

export const getTicketsByUser = (userId) =>
    api.get( `${TICKET_API.GET_BY_USER}/${userId}`);