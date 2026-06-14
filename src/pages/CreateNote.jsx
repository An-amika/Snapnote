import { useState } from "react";
import { useDispatch } from "react-redux";
import { addNote } from "../redux/noteSlice";
import { toast } from "react-toastify";
import VoiceInput from "../components/VoiceInput";

function CreateNote() {

  const dispatch = useDispatch();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Personal");

  const handleSubmit = () => {

    if (!title.trim() || !content.trim()) {

      toast.error(
        "Please fill all fields!"
      );

      return;

    }

    dispatch(

      addNote({

        title,
        content,
        category,

      })

    );

    toast.success(
      "Note added successfully!"
    );

    setTitle("");
    setContent("");
    setCategory("Personal");

  };

  return (

    <div className="bg-white p-6 rounded-3xl shadow-lg">

      <h2 className="text-2xl text-gray-500 font-bold mb-5">

        Create New Note

      </h2>

      {/* Title */}

      <div className="relative mb-4">

        <input
          type="text"
          placeholder="Enter title..."
          value={title}
          onChange={(e) =>
            setTitle(e.target.value)
          }

          className="
          w-full
          border
          text-gray-500
          rounded-xl
          p-3
          pr-12
          outline-none
          focus:ring-2
          focus:ring-blue-500
          "
        />

        <div
          className="
          absolute
          right-4
          top-1/2
          -translate-y-1/2
          "
        >

          <VoiceInput
            setter={setTitle}
          />

        </div>

      </div>

      {/* Content */}

      <div className="relative mb-4">

        <textarea
          rows="5"
          placeholder="Write your note..."
          value={content}
          onChange={(e) =>
            setContent(e.target.value)
          }

          className="
          w-full
          border
          text-gray-500
          rounded-xl
          p-3
          pr-12
          outline-none
          focus:ring-2
          focus:ring-blue-500
          "
        />

        <div
          className="
          absolute
          top-4
          right-4
          "
        >

          <VoiceInput
            setter={setContent}
          />

        </div>

      </div>

      {/* Category */}

      <select
        value={category}
        onChange={(e) =>
          setCategory(e.target.value)
        }

        className="
        w-full
        border
        text-gray-500
        rounded-xl
        p-3
        mb-5
        outline-none
        focus:ring-2
        focus:ring-blue-500
        "
      >

        <option value="Personal">
          Personal
        </option>

        <option value="Work">
          Work
        </option>

        <option value="Study">
          Study
        </option>

        <option value="Ideas">
          Ideas
        </option>

      </select>

      {/* Add Button */}

      <button
        onClick={handleSubmit}

        className="
        bg-blue-600
        hover:bg-blue-700
        text-white
        px-6
        py-3
        rounded-xl
        transition
        font-medium
        "
      >

        Add Note

      </button>

    </div>

  );

}

export default CreateNote;