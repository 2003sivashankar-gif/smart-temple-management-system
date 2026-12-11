import React, { useState } from "react";
import axios from "axios";
import "./Login.css";

function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState("Admin");


    const handleLogin = async (e) => {

        e.preventDefault();

        try {

            const response = await axios.post(
                 "http://localhost:5000/api/auth/login",
                {
                    username,
                    password
                }
            );


            localStorage.setItem(
                "token",
                response.data.token
            );


            alert("Login Successful");


            const userRole = response.data.user.role;


if(userRole === "Admin"){

    window.location.href="/admin";

}
else if(userRole === "Temple Staff"){

    window.location.href="/staff";

}
else if(userRole === "Devotee"){

    window.location.href="/devotee";

}
else{

    window.location.href="/";

}


        } catch(error){

            console.log(error);

            alert("Invalid Username or Password");

        }

    };


    return (

        <div className="login-container">


            <div className="overlay">


                <div className="login-card">


                    <h1>
                        🛕 Smart Temple Management System
                    </h1>


                    <p>
                        Secure Login Portal
                    </p>



                    <form onSubmit={handleLogin}>


                        <div className="role-select">

                            <select
                                value={role}
                                onChange={(e)=>setRole(e.target.value)}
                            >

                               <option value="Admin">
                                     Admin
                                </option>


                                <option value="Temple Staff">
                                    Temple Staff
                                </option>


                                <option value="Devotee">
                                    Devotee
                                </option>


                            </select>

                        </div>





                        <div className="input-group">


                            <span>
                                👤
                            </span>


                            <input

                                type="text"

                                placeholder="Username"

                                value={username}

                                onChange={(e)=>
                                    setUsername(e.target.value)
                                }

                                required

                            />


                        </div>





                        <div className="input-group">


                            <span>
                                🔒
                            </span>


                            <input

                                type="password"

                                placeholder="Password"

                                value={password}

                                onChange={(e)=>
                                    setPassword(e.target.value)
                                }

                                required

                            />


                        </div>





                        <button 
                            className="login-btn"
                            type="submit"
                        >

                            Login

                        </button>



                    </form>

<p className="register-link">

    New user?

    <a href="/register">
        Register Here
    </a>

</p>



                    <div className="roles">


                        <div>

                            <span>
                                👨‍💼
                            </span>

                            <p>
                                Admin
                            </p>

                        </div>



                        <div>

                            <span>
                                👨‍🔧
                            </span>

                            <p>
                                Staff
                            </p>

                        </div>



                        <div>

                            <span>
                                🙏
                            </span>

                            <p>
                                Devotee
                            </p>

                        </div>


                    </div>



                </div>



            </div>


        </div>


    );

}


export default Login;