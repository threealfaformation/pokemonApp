import React, { useState } from "react";
import "./AdminDashboard.css";
import PokemonAdmin from "./PokemonAdmin";
import ZoneAdmin from "./ZoneAdmin";
import TrainerAdmin from "./TrainerAdmin";
import UserAdmin from "./UserAdmin";
import AdminChart from "./AdminChart";

const TABS = {
  pokemons: { label: "Pokémons", component: <PokemonAdmin /> },
  zones: { label: "Zones", component: <ZoneAdmin /> },
  trainers: { label: "Trainers", component: <TrainerAdmin /> },
  users: { label: "Users", component: <UserAdmin /> },
    chart: { label: "chart", component: <AdminChart /> },
};

const AdminDashboard: React.FC = () => {
  const [active, setActive] = useState<keyof typeof TABS>("pokemons");

  return (
    <div className="admin-dashboard">
      <h1>Admin Dashboard</h1>
      <nav>
        {Object.entries(TABS).map(([key, { label }]) => (
          <button
            key={key}
            className={active === key ? "active" : ""}
            onClick={() => setActive(key as keyof typeof TABS)}
          >
            {label}
          </button>
        ))}
      </nav>
      <div className="tab-content">{TABS[active].component}</div>
    </div>
  );
};

export default AdminDashboard;
