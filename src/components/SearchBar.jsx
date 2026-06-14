import { Search } from "lucide-react";

function SearchBar({
  searchTerm,
  setSearchTerm,
}) {
  return (
    <div className="relative mt-8">

      {/* Search Icon */}
      <Search
        size={20}
        className="
          absolute
          left-4
          top-1/2
          -translate-y-1/2
          text-gray-400
        "
      />

      {/* Search Input */}
      <input
        type="text"
        placeholder="Search notes..."
        value={searchTerm}
        onChange={(e) =>
          setSearchTerm(e.target.value)
        }

        className="
          w-full
          bg-white
          border
          rounded-3xl
          shadow-md
          py-4
          pl-12
          pr-4
          text-gray-400
          placeholder:text-gray-400
          outline-none
          transition-all
          focus:ring-2
          focus:ring-blue-500
          focus:border-blue-500
        "
      />

    </div>
  );
}

export default SearchBar;