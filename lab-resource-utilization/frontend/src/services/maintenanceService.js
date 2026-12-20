import axios from "axios";

const API = "https://intelligent-laboratory-equipment-sharing-t9hx.onrender.com/api/maintenance";

export const createRequest = (data) => axios.post(API, data);

export const getAllRequests = () => axios.get(API);

export const getRequestById = (id) => axios.get(`${API}/${id}`);

export const updateStatus = (id, status) =>
  axios.put(`${API}/${id}/status`, { status });