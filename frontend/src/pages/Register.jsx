import {useState} from "react";
import{Link, useNavigate} from "react-router-dom";

function Register()
{
    const[name, setName] = useState("");
    const[email, setEmail] = useState("");
    const[password, setPassword] = useState("");
    const[course, setCourse] = useState("");
    const[roll, setRoll] = useState("");
    
    const navigate = useNavigate();

    const handleRegister = async(e) =>
    {
        e.preventDefault();
        try
        {
            const response = await fetch("http://localhost:5000/api/register", {
                method:"POST",
                headers:
                {
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({name, email, password, course, roll})
            });
            const data = await response.json();
            alert(data.message);
            
            if(response.ok)
            {navigate("/login");}
        }
        catch(error)
        {
            alert("Backend connected Failed");
        }
    };

    return(
        <div className = "container">
            <form className="form" onSubmit={handleRegister}>
                <h2>Registration Form</h2>
                <input type="text" placeholder="Enter your Name" value={name} onChange={(e) => setName(e.target.value)} required />
                <input type="email" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Enter your Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <input type="text" placeholder="Enter your Course" value={course} onChange={(e) => setCourse(e.target.value)} required />
                <input type="text" placeholder="Enter your RollNo" value={roll} onChange={(e) => setRoll(e.target.value)} required />
                <button type = "submit">Register</button>

                <p> Already Registered? <Link to="/login">Login</Link>
                </p>

            </form>
        </div>
    );
    
}

export default Register;