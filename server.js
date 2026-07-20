const express = require("express");
const app = express();
const port = 3000;

app.use(express.json());

// In-memory "database" — just an array
let students = [];
let nextId = 1;

// Home route (just to confirm server works)
app.get("/", (req, res) => {
    res.send("Server is working!");
});

// 1. Add a new student
app.post("/students", (req, res) => {
    const { name, age, course } = req.body;

    const newStudent = {
        id: nextId,
        name: name,
        age: age,
        course: course
    };

    nextId = nextId + 1;
    students.push(newStudent);

    res.status(201).json(newStudent);
});

// 2. Get all students
app.get("/students", (req, res) => {
    res.json(students);
});

// 3. Get a student by ID
app.get("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }

    res.json(student);
});

// 4. Update student information
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const student = students.find((s) => s.id === id);

    if (!student) {
        return res.status(404).json({ error: "Student not found" });
    }

    const { name, age, course } = req.body;

    if (name !== undefined) student.name = name;
    if (age !== undefined) student.age = age;
    if (course !== undefined) student.course = course;

    res.json(student);
});

// 5. Delete a student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);
    const index = students.findIndex((s) => s.id === id);

    if (index === -1) {
        return res.status(404).json({ error: "Student not found" });
    }

    const deleted = students.splice(index, 1);
    res.json({ message: "Student deleted", student: deleted[0] });
});

app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});
