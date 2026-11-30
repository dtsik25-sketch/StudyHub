console.log("Hello, World!");


const container = document.querySelector("#courses-container");

function renderCourses(courses) {
    container.innerHTML = "";

    courses.forEach(course => {
    const courseElement = document.createElement("div");

    courseElement.classList.add("course");

    const icon = document.createElement("div");
    icon.classList.add("course-icon");
    icon.textContent = course.name.charAt(0).toUpperCase();

    const details = document.createElement("div");

    const name = document.createElement("h4");
    name.textContent = course.name;

    const category = document.createElement("p");
    category.textContent = course.category;

    details.appendChild(name);
    details.appendChild(category);

    courseElement.appendChild(icon);
    courseElement.appendChild(details);
    container.appendChild(courseElement);
});
}


const courseNameInput = document.querySelector("#course-name");
const courseCategoryInput = document.querySelector("#course-category");
const addCourseButton = document.querySelector("#add-course-btn");

addCourseButton.addEventListener("click", function() {
    const name = courseNameInput.value.trim();
    const category = courseCategoryInput.value.trim();

    if (name === "" || category === "") {
        alert("Please fill in both fields!");
        return;
    }

    const newCourse = {
        name: name,
        category: category
    };

    fetch("http://localhost:8080/courses", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(newCourse)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Failed to add course");
        }

        return response.json();
    })
    .then(data => {
        console.log("Course added:", data);
        return fetch("http://localhost:8080/courses");
    })
    .then(response => response.json())
    .then(data => {
            renderCourses(data);
        })
        .catch(error => {
        console.log("Error:", error);
        alert("Something went wrong. Please try again.");
    });
    });

fetch("http://localhost:8080/courses")
    .then(response => response.json())
    .then(data => {
        console.log(data);
        renderCourses(data);
    })
    .catch(error => console.log(error));