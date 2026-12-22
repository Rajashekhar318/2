import Student from "../Student.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

// 1. REGISTER STUDENT
export const registerStudent = async (req, res) => {
    try {
        const { name, email, password, course, roll } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "Enter all details"
            });
        }

        const oldStudent = await Student.findOne({ email });

        if (oldStudent) {
            return res.status(400).json({
                message: "Email already exists"
            });
        }

        const hashPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashPassword,
            course,
            roll
        });

        res.status(201).json({
            message: "Registered successfully",
            student: {
                id: student._id,
                name: student.name,
                email: student.email,
                course: student.course,
                roll: student.roll
            }
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 2. LOGIN STUDENT
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).json({
                message: "Enter email and password"
            });
        }

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        const match = await bcrypt.compare(password, student.password);

        if (!match) {
            return res.status(400).json({
                message: "Wrong password"
            });
        }

        const token = jwt.sign(
            { id: student._id },
            process.env.JWT_SECRET,
            { expiresIn: "1d" }
        );

        res.status(200).json({
            message: "Login successful",
            token
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. GET ALL STUDENTS
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().select("-password");
        res.status(200).json(students);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 4. GET STUDENT BY ID
export const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 5. UPDATE STUDENT (PUT)
export const updateStudent = async (req, res) => {
    try {
        const { name, email, course, roll } = req.body;

        const student = await Student.findByIdAndUpdate(
            req.params.id,
            { name, email, course, roll },
            { new: true, runValidators: true }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Updated successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 6. UPDATE SELECTED FIELDS (PATCH)
export const patchStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        ).select("-password");

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Updated successfully",
            student
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 7. DELETE STUDENT
export const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
