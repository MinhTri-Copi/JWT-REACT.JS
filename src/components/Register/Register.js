import React, { useState } from 'react';
import "./Register.scss"
import { useNavigate } from "react-router-dom";
import {toast } from 'react-toastify';
import { registerNewUser } from '../../services/userService';


function Register(props) {
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [userName, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const defaultValidInput = {
        isValidateEmail: true,
        isValidatePhone: true,
        isValidateUserName: true,
        isValidatePassword: true,
        isValidateConfirmPassword: true,
    }

    const [objCheckValidInput, setObjCheckValidInput] = useState(defaultValidInput);

    let naagivate = useNavigate();

    const handleBackToLogin = () => {
        naagivate("/login");
    }

   
    
    const validateInput = () => {
        setObjCheckValidInput(defaultValidInput);
        if (!email) {
            toast.error("Email is required");
            setObjCheckValidInput({...objCheckValidInput, isValidateEmail: false});
            return false;
        }
        let regx = /\S+@\S+\.\S+/;
        if (!regx.test(email)) {
            toast.error("Please enter a valid email address");
            setObjCheckValidInput({...objCheckValidInput, isValidateEmail: false});

            return false;
        }
        if (!phone) {
            toast.error("Phone is required");
            setObjCheckValidInput({...objCheckValidInput, isValidatePhone: false});
            return false;
        }
        if (!userName) {
            toast.error("User name is required");
            setObjCheckValidInput({...objCheckValidInput, isValidateUserName: false});
            return false;
        }
        if (!password) {
            toast.error("Password is required");
            setObjCheckValidInput({...objCheckValidInput, isValidatePassword: false});
            return false;
        }
        if (password && password.length < 4) {
            toast.error("Password must be at least 4 characters long");
            setObjCheckValidInput({...objCheckValidInput, isValidatePassword: false});
            return false;
        }
        if (!confirmPassword) {
            toast.error("Confirm password is required");
            setObjCheckValidInput({...objCheckValidInput, isValidateConfirmPassword: false});
            return false;
        }
        if (password !== confirmPassword) {
            toast.error("Password and confirm password do not match");
            setObjCheckValidInput({...objCheckValidInput, isValidateConfirmPassword: false});
            return false;
        }
        
        return true;
    }

    const handleRegister = async () => {
        let check=validateInput();
      if(check === true) {
        let data = await registerNewUser(email, phone, userName, password);
        let serverData = data.data;
        if(+serverData.EC === 0){
            toast.success(serverData.EM);
            naagivate("/login");
        }else{
            toast.error(serverData.EM);
            setObjCheckValidInput({...objCheckValidInput, isValidateEmail: false});

        }
      }

    }
    return (
        <div className="register-container  ">
            <div className="container">
                <div className="row">
                    <div className="content-left col-12 d-none col-sm-7 d-sm-block ">

                        <div className="brand">Minhtri.dev</div>
                        <div className='detail'>Learning REACT</div>

                    </div>

                    <div className="content-right  col-sm-5 col-12 d-flex flex-column gap-3 py-3">
                        <div className='form-group'>
                            <label >Email:</label>
                            <input type="text" className={objCheckValidInput.isValidateEmail ? 'form-control' : 'form-control is-invalid'} placeholder='Enter your email address'
                                value={email} onChange={(event) => setEmail((event.target.value))}></input>
                        </div>
                        <div className='form-group'>
                            <label >PhoneNumber:</label>
                            <input type="text" className={objCheckValidInput.isValidatePhone ? 'form-control' : 'form-control is-invalid'} placeholder='Enter your phone number'
                                value={phone} onChange={(event) => setPhone((event.target.value))}></input>
                        </div>
                        <div className='form-group'>
                            <label >UserName:</label>
                            <input type="text" className={objCheckValidInput.isValidateUserName ? 'form-control' : 'form-control is-invalid'} placeholder='Enter your name'
                                value={userName} onChange={(event) => setUsername((event.target.value))}></input>
                        </div>
                        <div className='form-group'>
                            <label >Password:</label>
                            <input type="Password" className='form-control' placeholder='Enter your Password'
                                value={password} onChange={(event) => setPassword((event.target.value))}></input>
                        </div>
                        <div className='form-group'>
                            <label >Re-enter password:</label>
                            <input type="Password" className={objCheckValidInput.isValidateConfirmPassword ? 'form-control' : 'form-control is-invalid'} placeholder='Enter your Password again'
                                value={confirmPassword} onChange={(event) => setConfirmPassword((event.target.value))}></input>
                        </div>
                        <button className='btn  btn-primary' onClick={() => handleRegister()}>Register</button>

                        <hr />
                        <div className='text-center'>
                            <button className='btn btn-success' onClick={() => handleBackToLogin()}> Have already an account </button>



                        </div>

                    </div>
                </div>
            </div>

        </div>
    );
}

export default Register;