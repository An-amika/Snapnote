function CategoryFilter({
  selectedCategory,
  setSelectedCategory,
}) {

  const categories = [
    "All",
    "Pinned",
    "Personal",
    "Work",
    "Study",
    "Ideas",
  ];

  return (
    <div className="flex flex-wrap gap-3 mt-6">

      {
        categories.map((category) => (

          <button
            key={category}
            onClick={() =>
              setSelectedCategory(category)
            }

            className={
              selectedCategory === category
                ?
                "bg-blue-600 text-white px-4 py-2 rounded-full shadow"
                :
                "bg-white text-gray-700 px-4 py-2 rounded-full shadow hover:bg-gray-100 transition"
            }
          >

            {category}

          </button>

        ))
      }

    </div>
  );
}

export default CategoryFilter;