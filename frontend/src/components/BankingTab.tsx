import { useEffect, useState } from "react";

interface CBData {
  ship_id: string;
  cb_gco2eq: number;
}

export default function BankingTab() {
  const [cbList, setCbList] = useState<CBData[]>([]);
  const [year, setYear] = useState(2025);
  const [message, setMessage] = useState("");

  const fetchCB = async () => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/compliance/cb?year=${year}`);
    const data = await res.json();
    setCbList(data.cbData);
  };

  const bankCB = async (ship_id: string) => {
    const res = await fetch(`${import.meta.env.VITE_API_URL}/banking/bank`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ship_id, year }),
    });
    const data = await res.json();
    setMessage(data.message || data.error);
    fetchCB();
  };

  useEffect(() => {
    fetchCB();
  }, [year]);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">⚙️ Compliance Banking ({year})</h2>
      <div className="flex gap-4 mb-4">
        <label>Year:</label>
        <input
          type="number"
          value={year}
          onChange={(e) => setYear(Number(e.target.value))}
          className="border rounded px-2"
        />
      </div>
      {message && <div className="mb-4 text-blue-600">{message}</div>}
      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="px-4 py-2">Ship ID</th>
            <th className="px-4 py-2">Compliance Balance (gCO₂eq)</th>
            <th className="px-4 py-2">Action</th>
          </tr>
        </thead>
        <tbody>
          {cbList.map((cb) => (
            <tr key={cb.ship_id} className="border-t text-center">
              <td className="px-4 py-2">{cb.ship_id}</td>
              <td className="px-4 py-2">{cb.cb_gco2eq.toFixed(2)}</td>
              <td className="px-4 py-2">
                {cb.cb_gco2eq > 0 ? (
                  <button
                    onClick={() => bankCB(cb.ship_id)}
                    className="bg-green-600 text-white px-3 py-1 rounded hover:bg-green-700"
                  >
                    Bank
                  </button>
                ) : (
                  <span className="text-gray-400">No surplus</span>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
