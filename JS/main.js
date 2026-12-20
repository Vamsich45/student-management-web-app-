import { addStudent, deleteStudent, students } from "./students.js";
import { validateStudent } from "./validation.js";
import { displayStudents } from "./ui.js";

const form = document.getElementById("studentForm");
const show = document.getElementById("show");

form.addEventListener("submit", handleSubmit);
show.addEventListener("click", handleDelete);

function handleSubmit(event) {
  event.preventDefault();

  const nm = document.getElementById("nm").value.trim();
  const age = Number(document.getElementById("age").value);
  const crs = document.getElementById("course").value;

  if (!validateStudent(nm, age, crs)) {
    return;
  }

  addStudent(nm, age, crs);
  displayStudents(students);
  form.reset();
}

function handleDelete(event) {
  const deleteBtn = event.target.closest(".delete-btn");

  if (!deleteBtn) {
    return;
  }

  const index = Number(deleteBtn.dataset.index);

  deleteStudent(index);
  displayStudents(students);
}

// Show the saved list (or the "No students" message) when the page loads
displayStudents(students);
