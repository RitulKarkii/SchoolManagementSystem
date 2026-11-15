import { NavLink } from "react-router-dom";

function Sidebar(){

    return(

        <>
        <aside className="sidebar">

        <h2><a href="/" className="text-decoration-none fg-white">School<br />Management</a></h2>

        <nav>
            <a href="/dashboard">Dashboard</a>
            <a href="/users">Users</a>
            <a href="/students">Students</a>
            <a href="/teacher">Teachers</a>
        </nav>

        <button className="sidebar-logout">
            Logout
        </button>

    </aside>
        </>

    );
}

export default Sidebar;