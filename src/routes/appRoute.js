import { Routes, Route } from 'react-router-dom';
import Login from '../components/UserLogin.js/Login';
import Register from '../components/Register/Register.js';
import Users from '../ManageUser/User';
import PrivateRoute from './PrivateRoute';


const AppRoute = (props) => {
    const testProject = () => {
        return (
            <div>
                <h1>Project</h1>
            </div>
        )
    }
    return (
        <Routes>
            <Route path="/home" element={<div>Homea</div>} />
            <Route path="*" element={<div>Access Define</div>} />
            <Route path="/login" element={<div><Login /></div>} />
            <Route path="/register" element={<div><Register /></div>} /> 
            <Route element={<PrivateRoute />}>
                <Route path="/users" element={<Users />} />
                <Route path="/project" element={testProject()} />
            </Route>
        </Routes>
    )
}

export default AppRoute;