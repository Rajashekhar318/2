import Student from "../Student.js";

export const registerStudent = async(req, res) =>
{
    try
    {
        const{name, email, password, course, roll} = req.body;
        const student = await Student.create(req.body);

        res.status(201).json({
            message:"Student created successfully",
            student
        });
    }
    catch(error)
    {
    res.status(500).json({
        message:error.message

    });
}
};


export const loginStudent = async(req, res) =>
{
    try
    {
        const {email, password} = req.body;
        const student = await Student.findOne(req.body);


        if(!student)
        {
            res.status(404).json({message:"student Not Found"});
        }

        if(student.password != password)
        {
            res.status(401).json({message:"Invalid password"});
        }
        res.status(200).json({message:"Student Login successfull"});
    }
    catch(error)
    {
        res.status(500).json({message:"message:error.message"});
    }
};