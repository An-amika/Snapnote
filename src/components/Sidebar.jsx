import {
  NotebookPen,
  Trash2,
  Star
} from "lucide-react";

import { Link } from "react-router-dom";
import ThemeToggle from "./ThemeToggle";

function Sidebar({
  darkMode,
  setDarkMode,
}) {

  return (

    <div className="bg-white text-gray-500 shadow-lg rounded-3xl p-6 flex flex-col justify-between">

      <div>

        {/* Logo */}
        <h1 className="text-3xl text-gray-500 font-bold mb-10">
          📒 SnapNote
        </h1>

        {/* Navigation */}
        <div className="space-y-8">

          <Link
            to="/"
            className=" text-gray-500 flex items-center gap-3 hover:text-blue-600"
          >
            <NotebookPen />
            Notes
          </Link>

          <Link
            to="/trash"
            className=" text-gray-500 flex items-center  gap-3 hover:text-red-500"
          >
            <Trash2 />
            Trash
          </Link>

          <Link
            to="/pinned"
            className="text-gray-500 flex items-center gap-3 hover:text-yellow-500"
          >
            <Star />
            Pinned
          </Link>

        </div>

      </div>

      {/* Dark Mode Toggle */}
      <div className="mt-20">

        <div className="flex items-center gap-4">

          <span className="text-lg">
            {darkMode ? "☀️" : "🌙"}
          </span>

          <ThemeToggle
            darkMode={darkMode}
            setDarkMode={setDarkMode}
          />

        </div>

      </div>

    </div>

  );

}

export default Sidebar;