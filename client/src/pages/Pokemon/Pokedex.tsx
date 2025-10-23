import React, { useEffect, useState } from "react";
import type { Pokemon } from "../../Types";
import { useNavigate } from "react-router-dom";
import { pokemonService } from "../../services/pokemonService";

const Pokedex: React.FC = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  
  const navigate = useNavigate();
    const fetchPokemons = async () => {
    try {
      const data = await pokemonService.getAllPokemons();
      setPokemons(data);
    } catch (error) {
      console.error(error);
    }
  };
  useEffect(() => {
fetchPokemons()
 
  }, []);

  return (
    <div>
      <h2>Liste des Pokémons</h2>
      <ul className="pokemon-list">
        {pokemons.map((el: Pokemon, index) => (
          <div key={index}>
            <h1 onClick={() => navigate(`/pokemondetails/${el._id}`)}>
              {" "}
              {el.name}{" "}
            </h1>
            <img src={el.imageUrl} alt="" />
          </div>
        ))}
      </ul>
    </div>
  );
};

export default Pokedex;