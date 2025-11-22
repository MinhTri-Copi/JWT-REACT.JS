import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
const Users = () => {
    let navigate = useNavigate();
    useEffect(() => {
        let session = sessionStorage.getItem("account");
        if (!session) {
            navigate("/login");
            window.location.reload();
        }

    }
        , []);
    return (
        <div className="user-container">
            <h1>User</h1>
        </div>
    );
}
export default Users;