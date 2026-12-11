import React from "react";


import {
    BrowserRouter,
    Routes,
    Route
} from "react-router-dom";


import Login from "./pages/auth/Login";

import AdminDashboard from "./pages/admin/AdminDashboard";
import StaffDashboard from "./pages/staff/StaffDashboard";
import DevoteeDashboard from "./pages/devotee/DevoteeDashboard";
import Register from "./pages/auth/Register";


function App(){


return(

<BrowserRouter>


<Routes>


<Route 
path="/"
element={<Login/>}
/>

<Route
path="/register"
element={<Register/>}
/>

<Route
path="/admin"
element={<AdminDashboard/>}
/>



<Route
path="/staff"
element={<StaffDashboard/>}
/>



<Route
path="/devotee"
element={<DevoteeDashboard/>}
/>



</Routes>


</BrowserRouter>

);


}


export default App;