import React from "react";

export default function Navbar() {
  return (
    <nav className="bg-blue-600 text-white p-4 flex justify-between">
      <h1 className="text-xl font-bold">MedAI</h1>
      <div>
        <a href="/" className="px-3">Home</a>
        <a href="/upload" className="px-3">Upload</a>
        <a href="/about" className="px-3">About</a>
      </div>
    </nav>
  );
}
