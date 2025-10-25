import axios from "axios";

const API_URL = "http://localhost:3000/api/pokemon";

const getAuthHeader = () => {
  const token = localStorage.getItem("token");
  return token ? { Authorization: `Bearer ${token}` } : {};
};


export const pokemonService = {
  getAllPokemons: async () => {
    const response = await axios.get(API_URL);
    return response.data;
  },

  getPokemonById: async (id: string) => {
    const response = await axios.get(`${API_URL}/${id}`);
    return response.data;
  },

  addPokemon: async (pokemonData: any) => {
    const response = await axios.post(API_URL, pokemonData, {
      headers: getAuthHeader(),
    });
    return response.data;
  },

  updatePokemon: async (id: string, pokemonData: any) => {
    const response = await axios.put(`${API_URL}/${id}`, pokemonData, {
      headers: getAuthHeader(),
    });
    return response.data;
  },

  deletePokemon: async (id: string) => {
    const response = await axios.delete(`${API_URL}/${id}`, {
      headers: getAuthHeader(),
    });
    return response.data;
  },
};
