import { useSelector, useDispatch } from "react-redux";
import {
  restoreNote,
  deleteForever
} from "../redux/noteSlice";

function Trash() {

  const dispatch = useDispatch();

  const trash = useSelector(
    state => state.notes.trash
  );

  return (

    <div className="mt-10">

      <h1 className="text-3xl text-gray-500 font-bold mb-6">
        Trash 🗑
      </h1>

      {

        trash.map((note) => (

          <div
            key={note.id}
            className=" text-gray-500 bg-white rounded-xl shadow p-5 mb-5"
          >

            <h2 className="font-bold text-xl">
              {note.title}
            </h2>

            <p className="mt-2">
              {note.content}
            </p>

            <div className="flex gap-4 mt-5">

              <button
                className="bg-green-500 text-white px-4 py-2 rounded"
                onClick={() =>
                  dispatch(
                    restoreNote(note.id)
                  )
                }
              >
                Restore
              </button>

              <button
                className="bg-red-500 text-white px-4 py-2 rounded"
                onClick={() =>
                  dispatch(
                    deleteForever(note.id)
                  )
                }
              >
                Delete Forever
              </button>

            </div>

          </div>

        ))

      }

    </div>

  );

}

export default Trash;