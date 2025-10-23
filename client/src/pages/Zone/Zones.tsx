import React, { useEffect, useState } from "react";
import { zoneService } from "../../services/zoneService";
import type {   Zone } from "../../Types"

const ZoneList: React.FC = () => {
  const [zones, setZones] = useState<Zone[]>([]);
  const [selectedZone, setSelectedZone] = useState<Zone | null>(null);

  useEffect(() => {
    const fetchZones = async () => {
      try {
        const data = await zoneService.getAllZones();
        setZones(data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchZones();
  }, []);

 return (
  <div>
    <div>
      <h2>Zones</h2>
      <ul>
        {zones.map((zone) => (
          <li
            key={zone._id}
            onClick={() =>
              setSelectedZone(selectedZone?._id === zone._id ? null : zone)
            }  >
            {zone.name}
          </li>
        ))}
      </ul>
    </div>
 <div>
      {selectedZone && (
        <>
          <h3>Pokémons</h3>
          <ul>
            {selectedZone.pokemons.map((p) => (
              <li key={p._id}>{p.name}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  </div>
);

};

export default ZoneList;
