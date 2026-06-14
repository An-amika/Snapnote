import { useState } from "react";
import { useDispatch } from "react-redux";
import {
  Trash2,
  Pencil,
  Copy,
  Share2,
  Pin,
} from "lucide-react";

import {
  deleteNote,
  togglePin,
} from "../redux/noteSlice";

import { toast } from "react-toastify";
import EditNote from "../pages/EditNote";

function NoteCard({ note }) {
  const dispatch = useDispatch();

  const [isEditing, setIsEditing] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(
      note.title + "\n" + note.content
    );

    toast.success("Copied to clipboard!");
  };

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: note.title,
        text: note.content,
      });
    } else {
      toast.info("Sharing not supported on this browser");
    }
  };

  const handleDelete = () => {
    dispatch(deleteNote(note.id));

    toast.error("Note deleted!", {
      autoClose: 3000,
    });
  };

  // Show Edit Form
  if (isEditing) {
    return (
      <EditNote
        note={note}
        setIsEditing={setIsEditing}
      />
    );
  }

  return (
    <div className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all p-6">

      {/* Header */}
      <div className="flex justify-between items-start">

        <div>

          <div className="flex items-center gap-2">

            {note.isPinned && (
              <Pin
                size={18}
                className="text-yellow-500 fill-yellow-500"
              />
            )}

            <h2 className="text-xl text-gray-500 font-bold break-words">
              {note.title}
            </h2>

          </div>

          {/* Date */}
          <p className="text-sm text-gray-400 mt-1">
            {new Date(note.createdAt).toLocaleDateString()}
          </p>

          {/* Category Badge */}
          {note.category && (
            <span
              className="
                inline-block
                mt-3
                bg-blue-100
                text-blue-700
                px-3
                py-1
                rounded-full
                text-xs
              "
            >
              {note.category}
            </span>
          )}

        </div>

        {/* Action Buttons */}
        <div className="flex gap-2 flex-wrap">

          {/* Edit */}
          <button
            onClick={() => setIsEditing(true)}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Pencil
              size={18}
              className="text-blue-500"
            />
          </button>

          {/* Pin */}
          <button
            onClick={() => dispatch(togglePin(note.id))}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Pin
              size={18}
              className={
                note.isPinned
                  ? "text-yellow-500 fill-yellow-500"
                  : "text-gray-400"
              }
            />
          </button>

          {/* Delete */}
          <button
            onClick={handleDelete}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Trash2
              size={18}
              className="text-red-500"
            />
          </button>

          {/* Copy */}
          <button
            onClick={handleCopy}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Copy
              size={18}
              className="text-indigo-500"
            />
          </button>

          {/* Share */}
          <button
            onClick={handleShare}
            className="p-2 rounded-full hover:bg-gray-100"
          >
            <Share2
              size={18}
              className="text-green-500"
            />
          </button>

        </div>
      </div>

      {/* Content */}
      <p
        className="
          text-gray-600
          mt-5
          leading-relaxed
          break-words
          whitespace-pre-wrap
        "
      >
        {note.content}
      </p>

    </div>
  );
}

export default NoteCard;