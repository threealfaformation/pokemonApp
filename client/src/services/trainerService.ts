import axios from "axios";

const API_URL = "http://localhost:3000/api/trainer";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};

export const trainerService = {
  getAllTrainers: async () => {
    const response = await axios.get(`${API_URL}/`);
    return response.data;
  },

  getTrainerById: async (id: string) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  createTrainer: async (trainerData: any) => {
    const response = await axios.post(API_URL, trainerData, {
      headers: getAuthHeader(),
    });
    return response.data;
  },
  deleteTrainer: async (id: string) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: getAuthHeader(),
    });

    return response.data;
  },
  getdata: async () => {
    const response = await axios.get(`${API_URL}/getdata`);
    return response;
  },
};
