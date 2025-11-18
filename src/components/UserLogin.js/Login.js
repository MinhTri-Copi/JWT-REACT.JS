import React from 'react';
import "./Login.scss"
import { useNavigate } from "react-router-dom";
function Login(props) {
            let naagivate = useNavigate();

    const handleCreateNewAccount = () => {
        naagivate("/register");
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
                        <input type="text" className='form-control' placeholder='Email address or your phone number'></input>
                        <input type="Password" className='form-control' placeholder='Password'></input>
                        <button className='btn  btn-primary'>Login</button>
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