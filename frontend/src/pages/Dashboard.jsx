import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function Dashboard() {

    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {

        const fetchStudents = async () => {

            // const token = localStorage.getItem("token");

            // if (!token) {
            //     navigate("/login");
            //     return;
            // }

            try {
                const response = await fetch(
                    "http://localhost:5000/api/students",
                    {
                        method: "GET",
                        // headers: {
                        //     Authorization: `Bearer ${token}`
                        // }
                    }
                );

                // if (response.status === 401) {
                //     localStorage.removeItem("token");
                //     navigate("/login");
                //     return;
                // }

                const data = await response.json();

                console.log("API DATA:", data);

                if (response.ok) {
                    setStudents(data.students || []);
                } else {
                    alert("Failed to load students");
                }

            } catch (error) {
                console.log("Fetch Error:", error);
                alert("Backend connection failed");
            } finally {
                setLoading(false);
            }
        };

        fetchStudents();

    }, [navigate]);

    const handleLogout = () => {
        // localStorage.removeItem("token");
        localStorage.removeItem("isLoggedIn");
        navigate("/login");
    };

    return (
        <div className="dashboard">

            <h1>Student Dashboard</h1>

            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>

            <div className="student-card">

                <h2>Student List</h2>

                {loading ? (
                    <p>Loading students...</p>
                ) : students.length === 0 ? (
                    <p>No students found</p>
                ) : (

                    <table className="student-table">

                        <thead>
                            <tr>
                                <th>Name</th>
                                <th>Email</th>
                                <th>Course</th>
                                <th>Roll</th>
                            </tr>
                        </thead>

                        <tbody>
                            {students.map((student) => (
                                <tr key={student._id}>
                                    <td>{student.name}</td>
                                    <td>{student.email}</td>
                                    <td>{student.course}</td>
                                    <td>{student.roll}</td>
                                </tr>
                            ))}
                        </tbody>

                    </table>
                )}

            </div>

        </div>
    );
}

export default Dashboard;