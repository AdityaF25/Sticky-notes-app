const addNoteBtn = document.getElementById("add-note");
const notesContainer = document.getElementById("notes-container");

// Load saved notes from localStorage
function loadNotes() {
  const notes = JSON.parse(localStorage.getItem("notes")) || [];
  notesContainer.innerHTML = "";
  notes.forEach((note, index) => {
    createNote(note, index);
  });
}

// Create a note element
function createNote(content = "", index = null) {
  const noteDiv = document.createElement("div");
  noteDiv.classList.add("note");

  const textarea = document.createElement("textarea");
  textarea.value = content;
  noteDiv.appendChild(textarea);

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";
  deleteBtn.classList.add("delete-btn");
  noteDiv.appendChild(deleteBtn);

  // Save note on input
  textarea.addEventListener("input", () => {
    saveNotes();
  });

  // Delete note
  deleteBtn.addEventListener("click", () => {
    noteDiv.remove();
    saveNotes();
  });

  notesContainer.appendChild(noteDiv);
}

// Save notes to localStorage
function saveNotes() {
  const notes = [];
  document.querySelectorAll(".note textarea").forEach(textarea => {
    notes.push(textarea.value);
  });
  localStorage.setItem("notes", JSON.stringify(notes));
}

// Add new note
addNoteBtn.addEventListener("click", () => {
  createNote();
  saveNotes();
});

// Initial load
loadNotes();
