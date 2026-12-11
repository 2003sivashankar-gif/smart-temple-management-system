import React from "react";

import StaffSidebar from "../../components/StaffSidebar";
import Navbar from "../../components/Navbar";

import "./StaffDashboard.css";


function StaffDashboard(){


    return(

        <div className="staff-layout">


            <StaffSidebar/>


            <div className="staff-main">


                <Navbar/>


                <div className="staff-dashboard">


                    <h1>
                        👨‍🔧 Welcome Temple Staff
                    </h1>


                    <p>
                        Manage daily temple operations and services.
                    </p>




                    <div className="staff-cards">



                        <div className="card">

                            <h2>
                                📦 Inventory
                            </h2>

                            <p>
                                Manage temple resources and stock.
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                🎉 Events
                            </h2>

                            <p>
                                Update temple event schedules.
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                💰 Donations
                            </h2>

                            <p>
                                View and manage donation records.
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                👥 Devotees
                            </h2>

                            <p>
                                View devotee information.
                            </p>

                        </div>



                    </div>



                </div>


            </div>


        </div>

    );


}


export default StaffDashboard;