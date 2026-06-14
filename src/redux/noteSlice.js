import { createSlice } from "@reduxjs/toolkit";
import { v4 as uuidv4 } from "uuid";
import { loadNotes } from "../utils/localStorage";
import { loadTrash } from "../utils/localStorage";

const initialState = {

  notes: loadNotes(),

  trash: loadTrash(),

};
const noteSlice = createSlice({
  name: "notes",

  initialState,

  reducers: {

    // Add Note
    addNote: (state, action) => {

      const newNote = {

        id: uuidv4(),

        title: action.payload.title,

        content: action.payload.content,

        category: action.payload.category,

        createdAt: new Date().toISOString(),

        isPinned: false,

      };

      state.notes.push(newNote);

    },

    // Edit Note
    editNote: (state, action) => {

      const {
        id,
        title,
        content,
        category
      } = action.payload;

      const note = state.notes.find(
        note => note.id === id
      );

      if (note) {

        note.title = title;

        note.content = content;

        note.category = category;

      }

    },

    // Delete Note
    deleteNote: (state, action) => {

  const noteToDelete = state.notes.find(
    note => note.id === action.payload
  );

  if (noteToDelete) {

    state.trash.push(noteToDelete);

  }

  state.notes = state.notes.filter(
    note => note.id !== action.payload
  );

},
restoreNote: (state, action) => {

  const noteToRestore = state.trash.find(
    note => note.id === action.payload
  );

  if (noteToRestore) {

    state.notes.push(noteToRestore);

  }

  state.trash = state.trash.filter(
    note => note.id !== action.payload
  );

},
deleteForever: (state, action) => {

  state.trash = state.trash.filter(
    note => note.id !== action.payload
  );

},
    // Undo Delete
    undoDelete: (state) => {

      if (state.lastDeletedNote) {

        state.notes.push(
          state.lastDeletedNote
        );

        state.lastDeletedNote = null;

      }

    },

    // Pin / Unpin
    togglePin: (state, action) => {

      const note = state.notes.find(
        note => note.id === action.payload
      );

      if (note) {

        note.isPinned = !note.isPinned;

      }

    },

  },

});

export const {
  addNote,
  editNote,
  deleteNote,
  togglePin,
  restoreNote,
  deleteForever,
} = noteSlice.actions;

export default noteSlice.reducer;