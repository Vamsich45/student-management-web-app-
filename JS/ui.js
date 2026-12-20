
export function displayStudents(students) {
    const show = document.getElementById("show");

    show.innerHTML = "";

    if (students.length === 0) {
        const message = document.createElement("p");
        message.textContent = "No students added yet.";
        show.appendChild(message);
        return;
    }

    for (let i = 0; i < students.length; i++) {

        const studentDiv = document.createElement("div");
        studentDiv.className = "student-card";

        const name = document.createElement("h2");
        name.textContent = students[i].nm;

        const age = document.createElement("h3");
        age.textContent = `Age: ${students[i].age}`;

        const course = document.createElement("h4");
        course.textContent = `Course: ${students[i].crs}`;


        const deleteBtn = document.createElement("button");
        deleteBtn.textContent = "Delete";
        deleteBtn.type = "button";
        deleteBtn.className = "delete-btn";

       
        deleteBtn.dataset.index = i;

        studentDiv.append(name, age, course, deleteBtn);

        show.appendChild(studentDiv);
    }
}
