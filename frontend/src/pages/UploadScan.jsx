import React, { useState } from "react";

export default function UploadScan() {
  const [selectedModel, setSelectedModel] = useState("lung");
  const [result, setResult] = useState("");

  const handlePredict = async () => {
    const res = await fetch(`/api/predict/${selectedModel}`, { method: "POST" });
    const data = await res.json();
    setResult(data.output);
  };

  return (
    <div className="mt-6">
      <select
        onChange={(e) => setSelectedModel(e.target.value)}
        className="border p-2 rounded"
      >
        <option value="lung">Lung Cancer</option>
        <option value="brain">Brain Tumor</option>
        <option value="skin">Skin Cancer</option>
        <option value="pneumonia">Pneumonia</option>
      </select>

      <button
        onClick={handlePredict}
        className="ml-4 bg-blue-600 text-white px-4 py-2 rounded"
      >
        Predict
      </button>

      {result && (
        <div className="mt-4 border p-4 rounded bg-gray-50">
          <strong>Result:</strong> {result}
        </div>
      )}
    </div>
  );
}
