import React, { useContext } from "react";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";
import { Pokemonc } from "./context/pokemonContext";

ChartJS.register(ArcElement, Tooltip, Legend);
export default function Exemple() {
  const context = useContext(Pokemonc);
  const { pokemons } = context;
  console.log(pokemons, "pokemons");

  const level = () => {
    const x = pokemons.map((el) => {
      return el.level;
    });

    return x;
  };

  const labels = () => {
    const x = pokemons.map((el) => {
      return el.name;
    });

    return x;
  };
  console.log(level(), "level");
   



  const data = {
    labels: labels(),
    datasets: [
      {
        label: "nombre de pokemon par level ",
        data: level(),
        backgroundColor: [
          "rgba(255, 99, 132, 0.2)",
          "rgba(54, 162, 235, 0.2)",
          "rgba(255, 206, 86, 0.2)",
          "rgba(75, 192, 192, 0.2)",
          "rgba(153, 102, 255, 0.2)",
          "rgba(255, 159, 64, 0.2)",
        ],
        borderColor: [
          "rgba(255, 99, 132, 1)",
          "rgba(54, 162, 235, 1)",
          "rgba(255, 206, 86, 1)",
          "rgba(75, 192, 192, 1)",
          "rgba(153, 102, 255, 1)",
          "rgba(255, 159, 64, 1)",
        ],
        borderWidth: 1,
      },
    ],
  };

  return <Doughnut data={data} />;
}
