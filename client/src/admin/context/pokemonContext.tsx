import React, { createContext, useContext, useEffect, useState } from "react";
import { pokemonService } from "../../services/pokemonService";
import type { ReactNode } from "react";

export const Pokemonc = createContext(undefined);

const PokemonContext: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [pokemons, setpokemons] = useState("");

  const getpokemon = async () => {
    const data = await pokemonService.getAllPokemons();
    setpokemons(data);
  };

  useEffect(() => {
    getpokemon();
  }, []);

  return (
    <Pokemonc.Provider value={{ pokemons, setpokemons }}>
      {children}
    </Pokemonc.Provider>
  );
};
export default PokemonContext;
