import { Navigate, Outlet } from "react-router-dom";

function ProtectedRoute() {

    const login = localStorage.getItem("isLoggedIn");

    return login === "true" ? <Outlet /> : <Navigate to="/login" />;

}

export default ProtectedRoute;










// import { Navigate, Outlet } from "react-router-dom";

// function ProtectedRoute() {

//     const token = localStorage.getItem("token");

//     return token ? <Outlet /> : <Navigate to="/login" replace />;
// }

// export default ProtectedRoute;
