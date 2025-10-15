import React from "react";
import ResultCard from "./ResultCard.jsx";

export default function Dashboard({ results }) {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-4">Prediction Results</h2>
      {results.length === 0 ? (
        <p>No results yet. Upload a scan to start diagnosis.</p>
      ) : (
        results.map((res, i) => <ResultCard key={i} result={res} />)
      )}
    </div>
  );
}
