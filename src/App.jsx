import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Home from "./pages/Home";
import Trash from "./pages/Trash";
import Pinned from "./pages/Pinned";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import {
  loadTheme,
  saveTheme,
} from "./utils/themeStorage";

import {
  saveNotes,
  saveTrash,
} from "./utils/localStorage";

function App() {

  // Dark Mode
  const [darkMode, setDarkMode] = useState(
    loadTheme()
  );

  // Redux State
  const notes = useSelector(
    (state) => state.notes.notes
  );

  const trash = useSelector(
    (state) => state.notes.trash
  );

  // Save theme
  useEffect(() => {

    saveTheme(darkMode);

  }, [darkMode]);

  // Save notes
  useEffect(() => {

    saveNotes(notes);

  }, [notes]);

  // Save trash
  useEffect(() => {

    saveTrash(trash);

  }, [trash]);

  return (

    <div
      className={
        darkMode
          ? "bg-slate-900 text-white min-h-screen transition-all duration-300"
          : "bg-slate-100 text-black min-h-screen transition-all duration-300"
      }
    >

      <div
        className="
        grid
        md:grid-cols-[250px_1fr]
        min-h-screen
        "
      >

        {/* Sidebar */}
        <Sidebar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

        {/* Main Content */}
        <main className="p-8 overflow-y-auto">

          <Routes>

            <Route
              path="/"
              element={<Home />}
            />

            <Route
              path="/trash"
              element={<Trash />}
            />

            <Route
              path="/pinned"
              element={<Pinned />}
            />

          </Routes>

        </main>

      </div>

      {/* Toast */}
      <ToastContainer
        position="top-right"
        autoClose={2000}
        theme="colored"
      />

    </div>

  );

}

export default App;