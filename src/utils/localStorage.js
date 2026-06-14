export const loadNotes = () => {

  try {

    const notes = localStorage.getItem("notes");

    return notes
      ? JSON.parse(notes)
      : [];

  } catch {

    return [];

  }

};

export const saveNotes = (notes) => {

  localStorage.setItem(
    "notes",
    JSON.stringify(notes)
  );

};


// ----------------------
// Trash
// ----------------------

export const loadTrash = () => {

  try {

    const trash = localStorage.getItem("trash");

    return trash
      ? JSON.parse(trash)
      : [];

  } catch {

    return [];

  }

};

export const saveTrash = (trash) => {

  localStorage.setItem(
    "trash",
    JSON.stringify(trash)
  );

};