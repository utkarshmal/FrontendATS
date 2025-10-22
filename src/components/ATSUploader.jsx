import React, { useState } from "react";
import axios from "axios";

function ATSUploader() {
  const [file, setFile] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
    setResult(null);
    setErrorMessage(null);
  };

  const handleUpload = async () => {
    if (!file) return alert("Please select a PDF file!");

    const formData = new FormData();
    formData.append("resume", file);

    try {
      setLoading(true);
      setErrorMessage(null);
      
      const res = await axios.post("https://backendats.onrender.com/upload", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      setResult(res.data);
    } catch (err) {
      const errorMsg = err.response?.data?.message || err.message;
      console.error("Upload Error:", err.response?.data || err.message);
      setErrorMessage(`Error: ${errorMsg}. Check console for details.`);
      setResult(null);
    } finally {
      setLoading(false);
    }
  };

  // Dynamic score class for color feedback
  const scoreClass = (score) => {
    if (score >= 80) return "text-green-600";
    if (score >= 50) return "text-yellow-600";
    return "text-red-600";
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-lg text-center transform transition duration-500 hover:scale-[1.01]">

      <input 
        type="file" 
        accept="application/pdf" 
        onChange={handleFileChange} 
        className="mb-6 block w-full text-sm text-gray-700
          file:mr-4 file:py-2 file:px-4
          file:rounded-full file:border-0
          file:text-sm file:font-semibold
          file:bg-purple-100 file:text-purple-700
          hover:file:bg-purple-200 cursor-pointer
        "
      />
      {file && <p className="text-sm text-gray-600 mb-6">Selected File: **{file.name}**</p>}

      <button
        onClick={handleUpload}
        className="w-full bg-purple-600 text-white font-bold px-6 py-3 rounded-xl hover:bg-purple-700 
          transition duration-300 disabled:bg-gray-400 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
        disabled={loading || !file}
      >
        {loading ? "Analyzing Resume... 🤖" : "Check ATS Score & Get AI Advice"}
      </button>

      {errorMessage && (
        <div className="mt-6 p-4 border border-red-300 rounded-lg bg-red-50 text-red-700 text-sm font-medium text-left">
          {errorMessage}
        </div>
      )}

      {result && (
        <div className="mt-6 text-left p-6 border-2 border-purple-300 rounded-xl bg-purple-50 shadow-inner">
          <h3 className="text-2xl font-extrabold text-gray-800 mb-4 flex justify-between items-center">
            Total ATS Score: 
            <span className={`text-4xl font-mono ${scoreClass(result.score)}`}>{result.score}% </span> 
          </h3>
          
          <div className="mb-4">
            <p className="text-md font-semibold text-gray-700 mb-2">
                ✅ Matched Keywords ({result.matchedKeywords.length}):
            </p>
            <div className="flex flex-wrap gap-2">
                {result.matchedKeywords.map((k) => (
                    <span key={k} className="bg-green-200 text-green-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {k}
                    </span>
                ))}
            </div>
          </div>

          <div className="mb-6">
            <p className="text-md font-semibold text-gray-700 mb-2">
                ❌ Missing Keywords ({result.missingKeywords.length}):
            </p>
            <div className="flex flex-wrap gap-2">
                {result.missingKeywords.map((k) => (
                    <span key={k} className="bg-red-200 text-red-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                        {k}
                    </span>
                ))}
            </div>
          </div>

          <h4 className="text-xl font-bold text-purple-800 border-t pt-4 mt-4">
            🤖 AI Improvement Suggestions
          </h4>
          <ul className="list-disc list-inside mt-3 text-sm text-gray-700 space-y-2">
            {/* Displaying AI Suggestions */}
            {result.suggestions && result.suggestions.map((suggestion, index) => (
              <li key={index} className="text-left leading-relaxed">
                <span className="font-medium text-gray-800">{suggestion}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ATSUploader;
