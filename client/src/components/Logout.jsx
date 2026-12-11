import React from "react";


function Logout(){

const logout=()=>{

localStorage.removeItem("token");

localStorage.removeItem("role");

window.location.href="/";

};


return(

<button onClick={logout}>
Logout
</button>

);


}


export default Logout;