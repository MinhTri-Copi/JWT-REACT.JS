import axios from 'axios';

const registerNewUser = async (email, phone, userName, password) => {
    return await axios.post("http://localhost:8081/api/v1/register", {
        email,
        phone,
        userName,
        password,
    })
}
const loginUser = async (keyLogin, password) => {
    return await axios.post("http://localhost:8081/api/v1/login", {
        keyLogin,
        password,
    })
}
export { registerNewUser, loginUser };