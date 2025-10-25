import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Pokedex from "./pages/Pokemon/Pokedex";
import PokemonDetail from "./pages/PokemonDetails/Pokedetails";
import Trainers from "./pages/Trainer/Trainers";
import Zones from "./pages/Zone/Zones";
import AdminDashboard from "./admin/AdminDashboard";
import Private from "./components/Protect";
import Auth from "./pages/Auth/Auth";
import PokemonContext from "./admin/context/pokemonContext";
const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Pokedex />} />
        <Route path="/pokemondetails/:id" element={<PokemonDetail />} />
        <Route path="/trainers" element={<Trainers />} />
        <Route path="/zones" element={<Zones />} />
        <Route path="/auth" element={<Auth />} />

        <Route
          path="/admin"
          element={
            <PokemonContext>
              <Private>
                <AdminDashboard />
              </Private>
            </PokemonContext>
          }
        />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
