import React from "react";

export default function ResultCard({ result }) {
  return (
    <div className="border rounded-md p-4 mb-3 shadow">
      <h3 className="font-bold">Model Output:</h3>
      <p>{result}</p>
    </div>
  );
}
