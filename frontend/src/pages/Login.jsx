import {useState} from "react";
import {useNavigate, Link} from "react-router-dom";

function Login()
{
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async(e) =>{
        e.preventDefault();

        try
        {
            const response = await fetch("http://localhost:5000/api/login",
            {
                method: "POST",
                headers:{
                    "Content-Type":"application/json"
                },
            });
            const data = await response.json();
            alert(data.message);
            if(response.ok)
            {Navigate("/dashboard");}
        }
        catch(error)
        {alert("Student Login Successful");}

    };

    return(
        <div className="container">
            <form className="form" onSubmit={handleLogin}>
                <input type="email" placeholder="Enter your Email" value={email} onChange={(e) => setEmail(e.target.value)} required />
                <input type="password" placeholder="Enter your Password" value={password} onChange={(e) => setPassword(e.target.value)} required />
                <button type="submit">Login</button>
                <p>
                    New User?<Link to="/">Register</Link>
                </p>
            </form>
        </div>
    )
}
export default Login;