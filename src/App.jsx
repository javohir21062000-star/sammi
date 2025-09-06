import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route, NavLink } from "react-router-dom";
import { HiHome, HiBookOpen, HiFolder, HiCodeBracket, HiChartBar } from "react-icons/hi2";
import { FaAngleRight } from "react-icons/fa";

import js from "./images/js.png";
import react from "./images/react.png";
import ts from "./images/ts.png";
import a from "./images/a.png";

import Kurslar from "./Companents/Kurslar";
import Loyihalar from "./Companents/Loyihalar";
import Kodmabalar from "./Companents/Kodmabalar";
import Dashboard from "./Companents/Dashboard";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <Router>
      <div className={`flex min-h-screen ${darkMode ? "bg-black text-white" : "bg-white text-black"}`}>
        <div className="w-64 p-5 bg-gray-900 text-white">
          <h2 className="text-xl font-bold mb-6">Sahifalar</h2>
          <ul className="space-y-3">
            <li>
              <NavLink to="/" end className="flex items-center gap-2 hover:bg-gray-700 px-2 py-1 rounded">
                <HiHome /> Bosh sahifa
              </NavLink>
            </li>
            <li>
              <NavLink to="/kurslar" className="flex items-center gap-2 hover:bg-gray-700 px-2 py-1 rounded">
                <HiBookOpen /> Kurslar
              </NavLink>
            </li>
            <li>
              <NavLink to="/loyihalar" className="flex items-center gap-2 hover:bg-gray-700 px-2 py-1 rounded">
                <HiFolder /> Loyihalar
              </NavLink>
            </li>
            <li>
              <NavLink to="/kodmabalar" className="flex items-center gap-2 hover:bg-gray-700 px-2 py-1 rounded">
                <HiCodeBracket /> Kodmabalar
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard" className="flex items-center gap-2 hover:bg-gray-700 px-2 py-1 rounded">
                <HiChartBar /> Dashboard
              </NavLink>
            </li>
          </ul>
          <button 
            onClick={() => setDarkMode(!darkMode)} 
            className="mt-6 px-4 py-2 rounded-lg border w-full"
          >
            {darkMode ? "☀️ Light" : "🌙 Dark"}
          </button>
        </div>

        <div className="flex-1 p-8">
          <Routes>
            <Route 
              path="/" 
              element={
                <>
                  <div className={`flex justify-between items-center h-20 p-3 rounded-lg ${darkMode ? "bg-gray-900" : "bg-gray-200"}`}>
                    <h1 className="text-2xl font-bold">Sammi</h1>
                  </div>
                  <div className={`p-8 rounded-lg flex justify-between mt-6 ${darkMode ? "bg-gray-900" : "bg-gray-100"}`}>
                    <div>
                      <h2 className="text-xl font-bold">Sammi - dasturlash kurslari</h2>
                      <p className="mt-2 max-w-lg text-gray-400">
                        Sammi – bu sizga dasturlashni o‘rganishda yordam beradigan platforma.
                        Pullik darslardagi ma’lumotlarni bepul olishingiz mumkin.
                      </p>
                      <div className="flex gap-4 mt-5">
                        <button className="bg-white text-black px-5 py-2 rounded-3xl">Kurslar</button>
                        <button className="bg-gray-900 px-5 py-2 rounded-3xl text-white">Loyihalar</button>
                      </div>
                    </div>
                    <img src={react} alt="React" className="w-40 h-40" />
                  </div>
                  <div className="mt-12">
                    <h2 className="text-xl font-bold flex items-center">
                      Kurslar <FaAngleRight className="ml-2 text-blue-600" />
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
                      <div className={`p-6 rounded-lg flex flex-col items-center ${darkMode ? "bg-gray-900" : "bg-gray-200"}`}>
                        <img src={a} alt="Angular" className="w-100" />
                        <h3 className="text-xl font-semibold">Angular</h3>
                      </div>
                      <div className={`p-6 rounded-lg flex flex-col items-center ${darkMode ? "bg-gray-900" : "bg-gray-200"}`}>
                        <img src={ts} alt="TypeScript" className="w-100" />
                        <h3 className="text-xl font-semibold">TypeScript</h3>
                      </div>
                      <div className={`p-6 rounded-lg flex flex-col items-center ${darkMode ? "bg-gray-900" : "bg-gray-200"}`}>
                        <img src={js} alt="JavaScript" className="w-100" />
                        <h3 className="text-xl font-semibold">JavaScript</h3>
                      </div>
                    </div>
                  </div>
                </>
              } 
            /> 
            <Route path="/kurslar" element={<Kurslar darkMode={darkMode} />} />
            <Route path="/loyihalar" element={<Loyihalar darkMode={darkMode} />} />
            <Route path="/kodmabalar" element={<Kodmabalar darkMode={darkMode} />} />
            <Route path="/dashboard" element={<Dashboard darkMode={darkMode} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;