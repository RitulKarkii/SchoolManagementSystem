import { NavLink } from "react-router-dom";
import { useNavigate } from "react-router-dom";


function Sidebar(){

    const navigate = useNavigate();

    async function handleLogout(){
             const token = localStorage.getItem("token");
             console.log("Token:", token);

        try {
        const response = await fetch("http://127.0.0.1:8000/api/logout", {
            method: "POST",
            headers: {
                "Authorization": `Bearer ${token}`,
                "Accept": "application/json",
            },
        });
            const data = await response.json();
            console.log(data);

             if(response.ok){
                localStorage.removeItem('token');
                localStorage.removeItem('role');
                localStorage.removeItem('user')
                navigate('/login');
             }
        }
        catch(error){
            console.log(error);
        }
    }


    return(

        <>
        <aside className="sidebar">

        <h2><a href="/" className="text-decoration-none fg-white">School<br />Management</a></h2>

        <nav>
            <a href="/dashboard">Dashboard</a>
            {/* <a href="/users">Users</a> */}
            <a href="/students">Students</a>
            <a href="/teacher">Teachers</a>
            <a href="/classes">Classes</a>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
            Logout
        </button>

    </aside>
        </>

    );
}

export default Sidebar;