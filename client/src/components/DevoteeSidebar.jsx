import React from "react";
import {Link} from "react-router-dom";

import {
FaHome,
FaCalendarAlt,
FaHandHoldingHeart,
FaBell,
FaComment,
FaSignOutAlt
} from "react-icons/fa";


import "./DevoteeSidebar.css";


function DevoteeSidebar(){


const logout=()=>{

localStorage.clear();

window.location.href="/";

};


return(

<div className="devotee-sidebar">


<div className="sidebar-logo">

🙏

<h2>Devotee</h2>

</div>


<ul>


<li>
<Link to="/devotee">
<FaHome/>
Dashboard
</Link>
</li>


<li>
<Link to="/devotee/events">
<FaCalendarAlt/>
Temple Events
</Link>
</li>


<li>
<Link to="/devotee/donations">
<FaHandHoldingHeart/>
My Donations
</Link>
</li>


<li>
<Link to="/devotee/notifications">
<FaBell/>
Notifications
</Link>
</li>


<li>
<Link to="/devotee/feedback">
<FaComment/>
Feedback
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


export default DevoteeSidebar;