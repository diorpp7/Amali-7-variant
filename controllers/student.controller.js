const Student = require('../models/student');

exports.createStudent = async (req, res) => {
    try {
        const { age, email } = req.body;
        if (age <= 0) return res.status(400).json({ message: "Yosh 0 dan katta bo'lishi kerak" });

        const student = new Student(req.body);
        await student.save();
        res.status(201).json(student);
    } catch (err) {
        res.status(400).json({ message: "Xato! Balki email takrorlangandir", error: err.message });
    }
};

exports.getAllStudents = async (req, res) => {
    try {
        const students = await Student.find();
        res.json(students);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);
        if (!student) return res.status(404).json({ message: "Talaba topilmadi" });
        res.json(student);
    } catch (err) {
        res.status(404).json({ message: "ID noto'g'ri formatda" });
    }
};

exports.updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!student) return res.status(404).json({ message: "Talaba topilmadi" });
        res.json({ message: "Student updated successfully", data: student });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};

exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);
        if (!student) return res.status(404).json({ message: "Topilmadi" });
        res.json({ message: "Talaba o'chirib yuborildi" });
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
};