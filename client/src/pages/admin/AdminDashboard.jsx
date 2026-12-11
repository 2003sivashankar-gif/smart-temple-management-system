import React from "react";

import AdminSidebar from "../../components/AdminSidebar";
import Navbar from "../../components/Navbar";

import "./AdminDashboard.css";


function AdminDashboard(){

    return(

        <div className="admin-layout">


           <AdminSidebar/>


            <div className="main-content">


                <Navbar />


                <div className="dashboard">


                    <h1>
                        🛕 Welcome Admin
                    </h1>


                    <p>
                        Manage your Smart Temple Management System here.
                    </p>



                    <div className="dashboard-cards">


                        <div className="card">

                            <h2>
                                👥 Devotees
                            </h2>

                            <p>
                                Manage devotees
                            </p>

                        </div>



                        <div className="card">

                            <h2>
                                💰 Donations
                            </h2>

                            <p>
                                Track donations
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                🎉 Events
                            </h2>

                            <p>
                                Manage events
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                📦 Inventory
                            </h2>

                            <p>
                                Manage resources
                            </p>

                        </div>


                    </div>



                </div>


            </div>


        </div>

    );

}


export default AdminDashboard;