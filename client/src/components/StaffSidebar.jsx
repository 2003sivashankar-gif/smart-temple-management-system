import React from "react";
import {Link} from "react-router-dom";

import {
    FaHome,
    FaBoxes,
    FaCalendarAlt,
    FaHandHoldingHeart,
    FaUsers,
    FaSignOutAlt
} from "react-icons/fa";

import "./StaffSidebar.css";


function StaffSidebar(){


const logout=()=>{

localStorage.clear();

window.location.href="/";

};


return(

<div className="staff-sidebar">


<div className="sidebar-logo">

👨‍🔧

<h2>Temple Staff</h2>

</div>


<ul>


<li>
<Link to="/staff">
<FaHome/>
Dashboard
</Link>
</li>


<li>
<Link to="/staff/inventory">
<FaBoxes/>
Inventory
</Link>
</li>


<li>
<Link to="/staff/events">
<FaCalendarAlt/>
Events
</Link>
</li>


<li>
<Link to="/staff/donations">
<FaHandHoldingHeart/>
Donations
</Link>
</li>


<li>
<Link to="/staff/devotees">
<FaUsers/>
Devotees
</Link>
</li>


</ul>


<button 
className="sidebar-logout"
onClick={logout}
>

<FaSignOutAlt/>
Logout

</button>


</div>

);


}


export default StaffSidebar;