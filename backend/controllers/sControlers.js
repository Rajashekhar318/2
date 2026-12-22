import Student from "../Student.js";
import bcrypt from "bcryptjs";
// import jwt from "jsonwebtoken";

// REGISTER
export const registerStudent = async (req, res) => {
    try {
        const { name, email, password, course, roll } = req.body;

        if (!name || !email || !password || !course || !roll) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const existingStudent = await Student.findOne({ email });

        if (existingStudent) {
            return res.status(409).json({
                message: "Email already registered"
            });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const student = await Student.create({
            name,
            email,
            password: hashedPassword,
            course,
            roll: Number(roll)
        });

        res.status(201).json({
            message: "Registration successful"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// LOGIN
export const loginStudent = async (req, res) => {
    try {
        const { email, password } = req.body;

        const student = await Student.findOne({ email });

        if (!student) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            student.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        // const token = jwt.sign(
        //     { id: student._id },
        //     process.env.JWT_SECRET,
        //     { expiresIn: "1d" }
        // );

        res.status(200).json({
            message: "Login successful",

            // token,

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


// GET STUDENTS
export const getStudents = async (req, res) => {
    try {
        const students = await Student.find().select("-password");

        res.status(200).json({ students });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};