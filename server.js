const express = require(`express`);
const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// In-memory database - Javascript array
let students = [];
let nextId = 1; // to auto-generate IDs

// 1. ADD A NEW STUDENT
app.post('/students', (req, res) => {
    const { name, age, course } = req.body;

    if (!name || !age || !course) {
        return res.status(400).json({ message: "Name, age, and course are required" });
    }

    const newStudent = {
        id: nextId++,
        name,
        age,
        course
    }

    students.push(newStudent);
    res.status(201).json(newStudent);
});

// 2. GET ALL STUDENTS
app.get('/students', (req, res) => {
    res.status(200).json(students);
});

// 3. GET A STUDENT BY ID
app.get('/students/:id', (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));

    if (!student){
        return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json(student);
});

// 4. UPDATE STUDENT INFORMATION
app.put("/students/:id", (req, res) => {
    const student = students.find(s => s.id === parseInt(req.params.id));

    if (!student){
        return res.status(404).json({ message: "Student not found" });
    }

    const { name, age, course } = req.body;
    student.name = name || student.name;
    student.age = age || student.age;
    student.course = course || student.course;

    res.status(200).json(student);
});

// DELETE A STUDENT - DELETE STUDENT/:ID
app.delete("/students/:id", (req, res) => {
    const studentIndex = students.findIndex(s => s.id === parseInt(req.params.id));

    if (studentIndex === -1){
        return res.status(404).json({ message: "Student not found" });
    }

    const deletedStudent = students.splice(studentIndex, 1);
    res.status(200).json({ message: " Student deleted", student: deletedStudent[0]  });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});