import { useState } from "react";
import RoutesTab from "./RoutesTab";
import CompareTab from "./CompareTab";
import BankingTab from "./BankingTab";
import PoolingTab from "./PoolingTab";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("routes");

  const tabs = [
    { id: "routes", label: "Routes" },
    { id: "compare", label: "Compare" },
    { id: "banking", label: "Banking" },
    { id: "pooling", label: "Pooling" },
  ];

  return (
    <div className="p-6 max-w-7xl mx-auto">
      {/* Page Title */}
      <h1 className="text-3xl font-bold text-center mb-8 text-blue-700">
        ⚓ FuelEU Maritime Compliance Dashboard
      </h1>

      {/* Tab Buttons */}
      <div className="flex justify-center gap-3 mb-8 border-b pb-2 flex-wrap">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`px-5 py-2 font-medium rounded-t-md transition ${
              activeTab === tab.id
                ? "bg-blue-600 text-white shadow-md"
                : "bg-gray-200 text-gray-700 hover:bg-gray-300"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active Tab Content */}
      <div className="bg-white shadow-lg rounded-xl p-6 border min-h-[60vh]">
        {activeTab === "routes" && <RoutesTab />}
        {activeTab === "compare" && <CompareTab />}
        {activeTab === "banking" && <BankingTab />}
        {activeTab === "pooling" && <PoolingTab />}
      </div>

      {/* Footer */}
      <footer className="text-center text-gray-500 mt-8">
        FuelEU Maritime Compliance Module © 2025  
      </footer>
    </div>
  );
}
