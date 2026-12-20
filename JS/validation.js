export function validateStudent(nm, age, crs) {
  if (nm === "") {
    alert("Please enter your name");
    return false;
  }

  if (age <= 0 || !Number.isInteger(age)) {
    alert("Please enter a valid age");
    return false;
  }

  if (crs === "") {
    alert("Please select a course");
    return false;
  }

  return true;
}
