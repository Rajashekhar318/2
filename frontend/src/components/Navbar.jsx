import { Link } from "react-router-dom";

function Navbar()
{
    return(
    <nav className="navbar">
        <h2>Campus Connect</h2>
        <div>
            <Link to = "/">Register   </Link>
            <Link to = "/Login">Login </Link>
        </div>
    </nav>
        );
}
export default Navbar;