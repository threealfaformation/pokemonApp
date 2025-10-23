import React, { useEffect, useState } from "react";
import { trainerService } from "../services/trainerService";
import type {Trainer} from "../Types";

const TrainerAdmin: React.FC = () => {
  const [trainers, setTrainers] = useState<Trainer[]>([]);
  const [name, setname] = useState("");
  const [level, setlevel] = useState(1);

  const fetchTrainers = async () => {
    const data = await trainerService.getAllTrainers();
    setTrainers(data);
  };

  useEffect(() => {
    fetchTrainers();
  }, []);

  const handleAdd = async () => {
    await trainerService.createTrainer({ name, level });
    fetchTrainers();
    setname("");
    setlevel(1);
  };

  const handleDelete = async (id: string) => {
    await trainerService.deleteTrainer(id);
    fetchTrainers();
  };

  return (
    <div className="admin-module">
      <h2>Trainers</h2>
      <input placeholder="Name" onChange={(e) => setname(e.target.value)} />
      <input
        placeholder="Level"
        type="number"
        onChange={(e) => setlevel(Number(e.target.value))}
      />
      <button onClick={handleAdd}>Add</button>

      <ul>
        {trainers.map((t) => (
          <li key={t._id}>
            {t.name} (Lvl {t.level})
            <button onClick={() => handleDelete(t._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrainerAdmin;
