import { useSelector } from "react-redux";
import NoteCard from "./NoteCard";
import EmptyState from "./EmptyState";

function NoteList({
  searchTerm,
  selectedCategory,
  sortType,
}) {

  const notes = useSelector(
    (state) => state.notes.notes
  );

  const filteredNotes = notes.filter((note) => {

    // Search filter
    const matchesSearch =

      note.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())

      ||

      note.content
        .toLowerCase()
        .includes(searchTerm.toLowerCase());

    // Category filter
    const matchesCategory =

      selectedCategory === "All"

        ? true

        : selectedCategory === "Pinned"

        ? note.isPinned

        : note.category === selectedCategory;

    return matchesSearch && matchesCategory;

  });

  if (filteredNotes.length === 0) {
    return <EmptyState />;
  }

  // Separate pinned and unpinned notes
  const pinnedNotes = filteredNotes.filter(
    note => note.isPinned
  );

  const unPinnedNotes = filteredNotes.filter(
    note => !note.isPinned
  );

  // Keep pinned notes on top
  let sortedNotes = [
    ...pinnedNotes,
    ...unPinnedNotes,
  ];

  // Sort notes
  if (sortType === "latest") {

    sortedNotes.sort(
      (a, b) =>
        new Date(b.createdAt) -
        new Date(a.createdAt)
    );

  }

  else if (sortType === "oldest") {

    sortedNotes.sort(
      (a, b) =>
        new Date(a.createdAt) -
        new Date(b.createdAt)
    );

  }

  else if (sortType === "alphabetical") {

    sortedNotes.sort(
      (a, b) =>
        a.title.localeCompare(b.title)
    );

  }

  return (

    <div
      className="
      grid
      gap-6
      mt-10

      md:grid-cols-2
      lg:grid-cols-3
      "
    >

      {sortedNotes.map((note) => (

        <NoteCard
          key={note.id}
          note={note}
        />

      ))}

    </div>

  );

}

export default NoteList;