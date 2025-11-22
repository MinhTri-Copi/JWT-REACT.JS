import { Navigate, Outlet } from "react-router-dom";

const PrivateRoute = (props) => {
    const session = sessionStorage.getItem("account");
    return session ? <Outlet /> : <Navigate to="/login" />;
}

export default PrivateRoute;