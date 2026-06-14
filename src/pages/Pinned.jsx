import { useSelector } from "react-redux";
import NoteCard from "../components/NoteCard";

function Pinned() {

  const notes = useSelector(
    state => state.notes.notes
  );

  const pinnedNotes = notes.filter(
    note => note.isPinned
  );

  return (

    <div>

      <h1 className="text-3xl font-bold mb-8">
        ⭐ Pinned Notes
      </h1>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">

        {

          pinnedNotes.map(note => (

            <NoteCard
              key={note.id}
              note={note}
            />

          ))

        }

      </div>

    </div>

  );

}

export default Pinned;