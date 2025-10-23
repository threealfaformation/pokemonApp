import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import type { Pokemon } from "../../Types";
import { pokemonService } from "../../services/pokemonService";

const Pokedetails: React.FC = () => {
  const nav = useNavigate();
  const { id } = useParams();
  console.log(id);
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);

  const getonepoki = async (id: any) => {
    try {
      const data = await pokemonService.getPokemonById(id);
      setPokemon(data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
    getonepoki(id);
  }, []);

  return (
    <>
      {pokemon && (
        <div>
          <h1> {pokemon.name} </h1>
          <img src={pokemon.imageUrl} alt="" />
          <p>{pokemon.level}</p>
          <div>
            <p>
              <strong>Types:</strong> {pokemon.types.join(", ")}
            </p>
          </div>
        </div>
      )}

      <button onClick={() => nav("/")}> go back </button>
    </>
  );
};

export default Pokedetails;
