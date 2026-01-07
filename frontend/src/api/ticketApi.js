import api from "./client";

// USER
export const createTicket = (data) =>
  api.post("/tickets/", data).then((r) => r.data);

export const getMyTickets = () =>
  api.get("/tickets/").then((r) => r.data);

export const getTicketById = (ticketId) =>
  api.get(`/tickets/${ticketId}`).then((r) => r.data);

// ADMIN (UPDATED ENDPOINTS)
export const listAllTickets = () =>
  api.get("/tickets/admin").then((r) => r.data);

export const resolveTicket = (ticketId, responseMessage) =>
  api
    .patch(`/tickets/admin/${ticketId}/status`, {
      status: "RESOLVED",
      response_message: responseMessage,
    })
    .then((r) => r.data);
