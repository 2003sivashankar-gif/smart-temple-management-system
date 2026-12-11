import React from "react";

import DevoteeSidebar from "../../components/DevoteeSidebar";
import Navbar from "../../components/Navbar";

import "./DevoteeDashboard.css";


function DevoteeDashboard(){


    return(

        <div className="devotee-layout">


            <DevoteeSidebar/>


            <div className="devotee-main">


                <Navbar/>


                <div className="devotee-dashboard">


                    <h1>
                        🙏 Welcome Devotee
                    </h1>


                    <p>
                        Explore temple services, events and donation activities.
                    </p>




                    <div className="devotee-cards">



                        <div className="card">

                            <h2>
                                🎉 Temple Events
                            </h2>

                            <p>
                                View upcoming festivals and programs.
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                💰 Donations
                            </h2>

                            <p>
                                View your donation history.
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                📢 Announcements
                            </h2>

                            <p>
                                Receive temple notifications.
                            </p>

                        </div>




                        <div className="card">

                            <h2>
                                ⭐ Feedback
                            </h2>

                            <p>
                                Share your temple experience.
                            </p>

                        </div>



                    </div>



                </div>


            </div>


        </div>

    );


}


export default DevoteeDashboard;