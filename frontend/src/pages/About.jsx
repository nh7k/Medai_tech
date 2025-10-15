import React from "react";
import Navbar from "../components/Navbar.jsx";

export default function About() {
  return (
    <>
      <Navbar />
      <div className="p-8 text-center">
        <h1 className="text-2xl font-bold mb-3">About MedAI</h1>
        <p>
          MedAI helps doctors detect diseases early with AI-powered diagnostics for 
          lung cancer, brain tumor, skin cancer, and pneumonia.
        </p>
      </div>
    </>
  );
}
