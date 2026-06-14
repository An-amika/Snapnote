import { Moon, Sun } from "lucide-react";

function ThemeToggle({ darkMode, setDarkMode }) {

  return (
    <button
      onClick={() => setDarkMode(!darkMode)}
      className="p-2 rounded-full bg-white shadow-md"
    >
      {
        darkMode
          ? <Sun className="text-yellow-500" />
          : <Moon className="text-gray-700" />
      }
    </button>
  );
}

export default ThemeToggle;