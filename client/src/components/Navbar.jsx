import React from "react";
import "./Navbar.css";

import {

FaBell,
FaUserCircle

} from "react-icons/fa";

function Navbar(){

    return(

        <div className="navbar">

            <div>

                <h2>

                    Smart Temple Management System

                </h2>

            </div>

            <div className="right">

                <FaBell className="icon"/>

                <FaUserCircle className="profile"/>

            </div>

        </div>

    );

}

export default Navbar;