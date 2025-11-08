import { useEffect, useState } from "react";

interface ShipCB {
  id: number;
  ship_id: string;
  year: number;
  cb_gco2eq: number;
}

export default function PoolingTab() {
  const [ships, setShips] = useState<ShipCB[]>([]);
  const [year, setYear] = useState(2025);
  const [message, setMessage] = useState("");

  const fetchAdjusted = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/compliance/adjusted-cb?year=${year}`);
    const data = await res.json();
    setShips(data);
  };

  const createPool = async () => {
    const members = ships.map((s) => ({
      ship_id: s.ship_id,
      cb_before: s.cb_gco2eq,
    }));

    const res = await fetch(`${import.meta.env.VITE_API_URL}/pools`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ year, members }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
  };

  useEffect(() => {
    fetchAdjusted();
  }, [year]);

  const poolSum = ships.reduce((sum, s) => sum + s.cb_gco2eq, 0);
  const isValid = poolSum >= 0;

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">🚢 Pooling (Article 21)</h2>

      <div className="flex gap-4 mb-4">
        <label>Year:</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border rounded px-2"
        />
        <button
          onClick={fetchAdjusted}
          className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
        >
          Refresh
        </button>
      </div>

      <div className="mb-4">
        <p>
          Pool Sum:{" "}
          <span className={`font-semibold ${isValid ? "text-green-600" : "text-red-600"}`}>
            {poolSum.toFixed(2)} gCO₂eq
          </span>
        </p>
      </div>

      {message && <div className="mb-4 text-blue-600">{message}</div>}

      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="px-4 py-2">Ship ID</th>
            <th className="px-4 py-2">CB (Before)</th>
          </tr>
        </thead>
        <tbody>
          {ships.map((s) => (
            <tr key={s.ship_id} className="border-t text-center">
              <td className="px-4 py-2">{s.ship_id}</td>
              <td className="px-4 py-2">{s.cb_gco2eq.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>

      <button
        onClick={createPool}
        disabled={!isValid}
        className={`mt-4 px-4 py-2 rounded ${
          isValid
            ? "bg-green-600 text-white hover:bg-green-700"
            : "bg-gray-300 text-gray-600 cursor-not-allowed"
        }`}
      >
        Create Pool
      </button>
    </div>
  );
}
