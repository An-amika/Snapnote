import { NotebookPen } from "lucide-react";
import ThemeToggle from "./ThemeToggle";

function Navbar({ darkMode, setDarkMode }) {
  return (
    <nav className="bg-white shadow-md rounded-3xl p-5 mb-8">

      <div className="flex items-center justify-between">

        {/* Logo */}

        <div className="flex items-center gap-3">

          <NotebookPen
            size={32}
            className="text-blue-600"
          />

          <div>

            <h1 className="text-gray-500 text-3xl font-bold">
              SnapNote
            </h1>

            <p className="text-gray-500 text-sm">
              Smart Note Manager
            </p>

          </div>

        </div>

        {/* Right Side */}

        <ThemeToggle
          darkMode={darkMode}
          setDarkMode={setDarkMode}
        />

      </div>

    </nav>
  );
}

export default Navbar;