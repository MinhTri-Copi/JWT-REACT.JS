import React from 'react';
import "./Register.scss"
import { useNavigate } from "react-router-dom";
function Register(props) {
    let naagivate = useNavigate();

    const handleBackToLogin = () => {
        naagivate("/login");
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
                            <input type="text" className='form-control' placeholder='Enter your email address'></input>
                        </div>
                        <div className='form-group'>
                            <label >PhoneNumber:</label>
                            <input type="text" className='form-control' placeholder='Enter your phone number'></input>
                        </div>
                        <div className='form-group'>
                            <label >UserName:</label>
                            <input type="text" className='form-control' placeholder='Enter your name'></input>
                        </div>
                         <div className='form-group'>
                            <label >Password:</label>
                        <input type="Password" className='form-control' placeholder='Enter your Password'></input>
                        </div>
                         <div className='form-group'>
                            <label >Re-enter password:</label>
                        <input type="Password" className='form-control' placeholder='Enter your Password again'></input>
                        </div>
                        <button className='btn  btn-primary'>Register</button>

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