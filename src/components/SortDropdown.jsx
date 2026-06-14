function SortDropdown({
  sortType,
  setSortType,
}) {

  return (

    <select
      value={sortType}
      onChange={(e) =>
        setSortType(e.target.value)
      }

      className="
      bg-white
      p-3
      text-gray-500
      rounded-xl
      shadow-md
      mt-6
      "
    >

      <option value="latest">
        Latest
      </option>

      <option value="oldest">
        Oldest
      </option>

      <option value="alphabetical">
        Alphabetical
      </option>

    </select>

  );

}

export default SortDropdown;