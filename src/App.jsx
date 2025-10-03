// src/App.jsx
import React, { useState, useRef } from "react";
import { downloadPNG } from "./utils/exportCard";
import Terminal from "./components/Terminal";

// --- Main App Component ---
function App() {
  // Start with empty fields
  const [cardData, setCardData] = useState({
    name: "",
    title: "",
    email: "",
    social: "",
  });

  // Ref for capturing the terminal preview
  const cardRef = useRef(null);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setCardData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // Download as PNG
  const handleDownloadPng = () => {
    if (cardRef.current) {
      downloadPNG(cardRef.current, "business-card.png");
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans">
      <div className="container mx-auto p-4 md:p-8">
        <header className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800">
            Personal Business Card
          </h1>
        </header>

        <div className="flex flex-col lg:flex-row justify-center items-start gap-12">
          {/* --- Form Section --- */}
          <div className="w-full max-w-md p-8 bg-white rounded-xl shadow-lg">
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  value={cardData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="input-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Title
                </label>
                <input
                  type="text"
                  name="title"
                  value={cardData.title}
                  onChange={handleChange}
                  placeholder="Enter your title"
                  className="input-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  value={cardData.email}
                  onChange={handleChange}
                  placeholder="Enter your email"
                  className="input-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Social Handle
                </label>
                <input
                  type="text"
                  name="social"
                  value={cardData.social}
                  onChange={handleChange}
                  placeholder="@yourhandle"
                  className="input-field w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>

          {/* --- Preview & Download Section --- */}
          <div className="w-full max-w-md flex flex-col items-center space-y-6">
            <h3 className="text-xl font-bold text-gray-700">Your Card</h3>

            <div className="mt-6 flex justify-center w-full">
              <Terminal ref={cardRef} cardData={cardData} />
            </div>

            <div className="w-full flex items-center gap-4">
              <button
                onClick={handleDownloadPng}
                className="btn-primary w-full px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-opacity-75 transition duration-200"
              >
                Download PNG
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
