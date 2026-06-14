import { useState } from "react";
import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import SortDropdown from "../components/SortDropdown";
import NoteList from "../components/NoteList";
import CreateNote from "./CreateNote";
import ExportPDF from "../components/ExportPDF";

function Home() {

  const [searchTerm, setSearchTerm] = useState("");

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const [sortType, setSortType] =
    useState("latest");

  return (

    <div>

      {/* Search + Sort */}

      <div
        className="
        flex
        flex-col
        md:flex-row
        gap-5
        items-center
        "
      >
<div className="mt-5">

  <ExportPDF />

</div>
        <div className="flex-1 w-full">

          <SearchBar
            searchTerm={searchTerm}
            setSearchTerm={setSearchTerm}
          />

        </div>

        <SortDropdown
          sortType={sortType}
          setSortType={setSortType}
        />

      </div>

      {/* Category Filters */}

      <CategoryFilter
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      {/* Create Note */}

      <div className="mt-8">

        <CreateNote />

      </div>

      {/* Notes */}

      <NoteList
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        sortType={sortType}
      />

    </div>

  );

}

export default Home;