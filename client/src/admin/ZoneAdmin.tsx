import React, { useEffect, useState } from "react";
import { zoneService } from "../services/zoneService";
import type {  Zone } from "../Types";

const ZoneAdmin: React.FC = () => {
  const [zones, setZones] = useState<Zone[]>([]);
  const [name, setname] = useState("");
  const [description, setdescription] = useState("");
  const fetchZones = async () => {
    const data = await zoneService.getAllZones();
    setZones(data);
  };

  useEffect(() => { fetchZones(); }, []);

  const handleAdd = async () => {
    await zoneService.createZone({name , description});
    fetchZones();
     setname("");
    setdescription("");
  };

  const handleDelete = async (id: string) => {
    await zoneService.deleteZone(id);
    fetchZones();
  };

  return (
    <div className="admin-module">
      <h2>Zones</h2>
      <input placeholder="Name" value={name} onChange={(e) => setname(e.target.value)}/>
      <input placeholder="Description" value={description} onChange={(e) =>  setdescription(e.target.value)}/>
      <button onClick={handleAdd}>Add</button>

      <ul>
        {zones.map(z => (
          <li key={z._id}>{z.name} - {z.description} 
            <button onClick={() => handleDelete(z._id)}></button>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ZoneAdmin;
