import React from "react";
import ATSUploader from "./components/ATSUploader.jsx";


function App() {
  return (
    // Applied a nice gradient background
    <div className="min-h-screen flex flex-col items-center justify-center 
    bg-gradient-to-r from-blue-900 via-purple-700 to-pink-500 p-4">
      <h1 className="text-4xl font-extrabold mb-8 text-white shadow-lg p-2 rounded-lg bg-opacity-10 backdrop-blur-sm">
        📄 Resume ATS Score Checker + AI Advisor
      </h1>
      <ATSUploader />
      <footer className="mt-10 text-white text-sm opacity-75">
      MERN Project Demo with Gemini AI Integration"
      </footer>
    </div>
  );
}

export default App;