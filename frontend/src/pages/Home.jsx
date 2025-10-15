import React from "react";
import Navbar from "../components/Navbar.jsx";
import UploadScan from "./UploadScan.jsx";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="p-8 text-center">
        <h1 className="text-3xl font-bold mb-2">🏥 MedAI Diagnostic Platform</h1>
        <p className="text-gray-600">Upload a scan to get instant AI-based diagnostics.</p>
        <UploadScan />
      </div>
    </>
  );
}
