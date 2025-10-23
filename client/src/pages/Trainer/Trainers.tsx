import React, { useEffect, useState } from "react";
import { trainerService } from "../../services/trainerService";
import type { Trainer, Pokemon } from "../../Types";

const TrainerList: React.FC = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const fetchTrainers = async () => {
    try {
      const data = await trainerService.getAllTrainers();
      setTrainers(data);
    } catch (err) {
      console.log(err);
    }
  };
  useEffect(() => {
    fetchTrainers();
  }, []);

  return (
    <div>
      <h2>Trainers</h2>
      <ul>
        {trainers.map((trainer) => (
          <li
            key={trainer._id}
            onClick={() =>
              setSelectedId(selectedId === trainer._id ? null : trainer._id)
            }
          >
            {trainer.name}
            {selectedId === trainer._id && (
              <ul>
                {trainer.pokemons.map((p: Pokemon) => (
                  <li key={p._id}>{p.name}</li>
                ))}
              </ul>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrainerList;
