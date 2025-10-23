import React, { useEffect, useState } from "react";
import { pokemonService } from "../services/pokemonService";
import { trainerService } from "../services/trainerService";
import type { Pokemon, Trainer, Zone } from "../Types";

const PokemonAdmin: React.FC = () => {
  const [pokemons, setPokemons] = useState<Pokemon[]>([]);
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [zones, setZones] = useState<Zone[]>([]);
  const [newPokemon, setNewPokemon] = useState({
    name: "",
    level: 1,
    types: "",
    trainer: "",
    zone: "",
    imageUrl: "",
  });
  const [editingPokemonId, setEditingPokemonId] = useState<string | null>(null);

  const data = async () => {
    try {
      const response = await trainerService.getdata();
      console.log(response.data);

      setTrainers(response.data.trainers);
      setZones(response.data.zones);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    const fetchAll = async () => {
      setPokemons(await pokemonService.getAllPokemons());
      data();
    };
    fetchAll();
  }, []);

  const handleAdd = async () => {
    try {
      if (editingPokemonId) {
        await pokemonService.updatePokemon(editingPokemonId, newPokemon);
        setEditingPokemonId(null);
      } else {
        await pokemonService.addPokemon(newPokemon);
      }
      setNewPokemon({
        name: "",
        level: 1,
        types: "",
        trainer: "",
        zone: "",
        imageUrl: "",
      });
      setPokemons(await pokemonService.getAllPokemons());
    } catch (err) {
      console.error(err);
    }
  };

  const handleEdit = (pokemon: Pokemon) => {
    setEditingPokemonId(pokemon._id);
    setNewPokemon({
      name: pokemon.name,
      level: pokemon.level,
      types: pokemon.types.join(", "),
      trainer: pokemon.trainer?._id || "",
      zone: pokemon.zone?._id || "",
      imageUrl: pokemon.imageUrl,
    });
  };

  const handleDelete = async (id: string) => {
    await pokemonService.deletePokemon(id);
    setPokemons(await pokemonService.getAllPokemons());
  };

  return (
    <div className="admin-module">
      <h2>Admin: Pokémons</h2>

      <div>
        <input
          placeholder="Name"
          value={newPokemon.name}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, name: e.target.value })
          }
        />
        <input
          placeholder="Level"
          type="number"
          value={newPokemon.level}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, level: +e.target.value })
          }
        />
        <input
          type="url"
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, imageUrl: e.target.value })
          }
          placeholder="imageUrl"
        />

        <select
          value={newPokemon.types}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, types: e.target.value })
          }
        >
          <option value="">Select Type</option>
          <option value="fire">Fire</option>
          <option value="water">Water</option>
          <option value="earth">Earth</option>
        </select>

        <select
          value={newPokemon.trainer}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, trainer: e.target.value })
          }
        >
          <option value="">Select Trainer</option>
          {trainers?.map((t) => (
            <option key={t._id} value={t._id}>
              {t.name}
            </option>
          ))}
        </select>

        <select
          value={newPokemon.zone}
          onChange={(e) =>
            setNewPokemon({ ...newPokemon, zone: e.target.value })
          }
        >
          <option value="">Select Zone</option>
          {zones?.map((z) => (
            <option key={z._id} value={z._id}>
              {z.name}
            </option>
          ))}
        </select>

        <button onClick={handleAdd}>
          {editingPokemonId ? "Update" : "Add"} Pokemon
        </button>
      </div>

      <ul>
        {pokemons.map((p) => (
          <li key={p._id}>
            {p.name} (Lvl {p.level}) [{p.types.join(", ")}]{" "}
            <button onClick={() => handleEdit(p)}>Edit</button>
            <button onClick={() => handleDelete(p._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PokemonAdmin;
