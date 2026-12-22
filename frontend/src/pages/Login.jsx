import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch(
                "http://localhost:5000/api/login",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json"
                    },
                    body: JSON.stringify({
                        email,
                        password
                    })
                }
            );

            const data = await response.json();

            // if (response.ok) {
            //     localStorage.setItem("token", data.token);
            //     navigate("/dashboard");
            // } else {
            //     alert(data.message);
            // }

            if (response.ok) {
                localStorage.setItem("isLoggedIn", "true");
                navigate("/dashboard");
            } else {
                alert(data.message);
            }

        } catch (error) {
            alert("Server connection failed");
        }
    };

    return (
        <div className="container">
            <form className="form" onSubmit={handleLogin}>

                <input
                    type="email"
                    placeholder="Enter your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                />

                <input
                    type="password"
                    placeholder="Enter your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <button type="submit">Login</button>

                <p>
                    New User? <Link to="/register">Register</Link>
                </p>

            </form>
        </div>
    );
}

export default Login;