import { useState } from "react";
import { useDispatch } from "react-redux";
import { editNote } from "../redux/noteSlice";

function EditNote({ note, setIsEditing }) {

  const dispatch = useDispatch();

  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);

  const handleUpdate = () => {

    if (!title || !content) return;

    dispatch(
      editNote({
        id: note.id,
        title,
        content
      })
    );

    setIsEditing(false);
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg">

      <input
        className="border p-2 w-full mb-4"
        type="text"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="border p-2 w-full mb-4"
        rows="5"
        value={content}
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleUpdate}
        className="bg-green-600 text-white px-4 py-2 rounded"
      >
        Save Changes
      </button>

    </div>
  );
}

export default EditNote;