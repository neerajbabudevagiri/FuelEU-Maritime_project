import { useEffect, useState } from "react";

interface Comparison {
  route_id: string;
  vessel_type: string;
  fuel_type: string;
  year: number;
  baseline_ghg: number;
  ghg_intensity: number;
  percentDiff: string;
  compliant: boolean;
}

export default function CompareTab() {
  const [data, setData] = useState<Comparison[]>([]);

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_URL}/routes/comparison`)
      .then(res => res.json())
      .then(setData)
      .catch(console.error);
  }, []);

  return (
    <div>
      <h2 className="text-2xl font-semibold mb-4">Compare with Baseline</h2>
      <table className="min-w-full bg-white shadow rounded-lg overflow-hidden">
        <thead className="bg-gray-200 text-gray-700">
          <tr>
            <th className="px-4 py-2">Route ID</th>
            <th className="px-4 py-2">Baseline GHG</th>
            <th className="px-4 py-2">GHG Intensity</th>
            <th className="px-4 py-2">% Difference</th>
            <th className="px-4 py-2">Compliant</th>
          </tr>
        </thead>
        <tbody>
          {data.map((r) => (
            <tr key={r.route_id} className="border-t text-center">
              <td className="px-4 py-2">{r.route_id}</td>
              <td className="px-4 py-2">{r.baseline_ghg}</td>
              <td className="px-4 py-2">{r.ghg_intensity}</td>
              <td className="px-4 py-2">{r.percentDiff}%</td>
              <td className="px-4 py-2">
                {r.compliant ? "✅" : "❌"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
