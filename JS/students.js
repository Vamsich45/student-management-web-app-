const STORAGE_KEY = "students";

function loadStudents() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    return [];
  }
}

function saveStudents() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(students));
  } catch (error) {
    // Storage unavailable: the app still works, just without saving
  }
}

export const students = loadStudents();

export function addStudent(nm, age, crs) {
  students.push({ nm: nm, age: age, crs: crs });
  saveStudents();
}

export function deleteStudent(index) {
  students.splice(index, 1);
  saveStudents();
}
