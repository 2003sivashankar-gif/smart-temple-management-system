import React from "react";
import { Link } from "react-router-dom";
import {
    FaHome,
    FaUsers,
    FaHandHoldingHeart,
    FaCalendarAlt,
    FaBoxes,
    FaUserTie,
    FaBrain,
    FaChartBar,
    FaCog,
    FaSignOutAlt
} from "react-icons/fa";

import "./AdminSidebar.css";


function AdminSidebar(){


    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("role");

        window.location.href="/";

    };


    return(

        <div className="admin-sidebar">


            <div className="sidebar-logo">

                🛕
                <h2>Temple Admin</h2>

            </div>



            <ul>


                <li>
                    <Link to="/admin">
                        <FaHome/>
                        Dashboard
                    </Link>
                </li>


                <li>
                    <Link to="/admin/devotees">
                        <FaUsers/>
                        Devotees
                    </Link>
                </li>


                <li>
                    <Link to="/admin/donations">
                        <FaHandHoldingHeart/>
                        Donations
                    </Link>
                </li>


                <li>
                    <Link to="/admin/events">
                        <FaCalendarAlt/>
                        Events
                    </Link>
                </li>


                <li>
                    <Link to="/admin/inventory">
                        <FaBoxes/>
                        Inventory
                    </Link>
                </li>


                <li>
                    <Link to="/admin/staff">
                        <FaUserTie/>
                        Temple Staff
                    </Link>
                </li>


                <li>
                    <Link to="/admin/ai">
                        <FaBrain/>
                        AI Prediction
                    </Link>
                </li>


                <li>
                    <Link to="/admin/reports">
                        <FaChartBar/>
                        Reports
                    </Link>
                </li>


                <li>
                    <Link to="/admin/settings">
                        <FaCog/>
                        Settings
                    </Link>
                </li>


            </ul>



            <button
                onClick={logout}
                className="sidebar-logout"
            >

                <FaSignOutAlt/>
                Logout

            </button>


        </div>

    );

}


export default AdminSidebar;