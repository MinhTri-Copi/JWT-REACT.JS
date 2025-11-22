import React, { useState } from 'react';
import "./Login.scss"
import { useNavigate } from "react-router-dom";
import { toast } from 'react-toastify';
import { loginUser } from '../../services/userService';
function Login(props) {
    const [keyLogin, setKeyLogin] = useState("");
    const [password, setPassword] = useState("");
    const defaultValidInput = {
            isValidateKeyLogin: true,
        isValidatePassword: true,
    }
    const [objCheckValidInput, setObjCheckValidInput] = useState(defaultValidInput);

    let naagivate = useNavigate();
    const handleCreateNewAccount = () => {
        naagivate("/register");
    }
 
    const validateInput = () => {
        setObjCheckValidInput(defaultValidInput);
        if (!keyLogin) {
            toast.error("Please enter your Email or Phone");
            setObjCheckValidInput({...objCheckValidInput, isValidateKeyLogin: false});
            return false;
        }
        if (!password) {
            toast.error("Password is required");
            setObjCheckValidInput({...objCheckValidInput, isValidatePassword: false});
            return false;
        }
        return true;
    }
    const handleLogin = async () => {
        let check = validateInput();
        if (check === true) {
            let response = await loginUser(keyLogin, password);
            let serverData = response.data; 
            console.log(">>>> Response: ", response);
            if(+serverData.EC === 0){
                let data= {
                    isAuthenticated: true,
                    token: 'fake token',
                }
                sessionStorage.setItem("account", JSON.stringify(data));
                toast.success(serverData.EM);
                naagivate("/users");
            }else{
                toast.error(serverData.EM);
            }
        }
        }
    const handleKeyDown = (event) => { 
        if(event.key === 'Enter'){
            handleLogin();
        }
     }
    return (
        <div className="login-container  ">
            <div className="container">
                <div className="row">
                    <div className="content-left col-12 d-none col-sm-7 d-sm-block ">

                        <div className="brand">Minhtri.dev</div>
                        <div className='detail'>Learning REACT</div>

                    </div>

                    <div className="content-right  col-sm-5 col-12 d-flex flex-column gap-3 py-3">
                        <input type="text" className={objCheckValidInput.isValidateKeyLogin ? 'form-control' : 'form-control is-invalid'} placeholder='Email address or your phone number' value={keyLogin} onChange={(event) => setKeyLogin((event.target.value))}></input>
                        <input type="Password" className={objCheckValidInput.isValidatePassword ? 'form-control' : 'form-control is-invalid'} placeholder='Password' value={password}
                         onChange={(event) => setPassword((event.target.value))} 
                         onKeyDown={(event) => handleKeyDown(event)}></input>
                        <button className='btn  btn-primary' onClick={() => handleLogin()}>Login</button>
                        <span className='text-center'><a className='forgotpassword' href='#'>Forgot your Password?</a></span>
                        <hr />
                        <div className='text-center'>
                            <button className='btn btn-success' onClick={() => handleCreateNewAccount()}> Create new account </button>


                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}

export default Login;