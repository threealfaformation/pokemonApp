import axios from "axios";

const API_URL = "http://localhost:3000/api/zones";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const zoneService = {
  getAllZones: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  getZoneById: async (id: string) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  createZone: async (zoneData: any) => {
    const response = await axios.post(API_URL, zoneData, {
      headers: getAuthHeader(),
    });
    return response.data;
  },
  deleteZone: async (id: string) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: getAuthHeader(),
    });

    return response.data;
  },
};
