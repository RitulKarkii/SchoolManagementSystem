import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function DashboardTemp(){
    const [users, setUser] = useState([]);

    //1) this will store the user you are currently editing.
    const [editUser, setEditUser] = useState(null);
    const navigate = useNavigate();
   

    // const [deleteUser,setDeleteUser] = useState(null);

    async function getUser(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/dashboard");
            const data = await response.json();
            const loggedInUser = JSON.parse(localStorage.getItem("user"));
            const role = loggedInUser?.role; 
            setUser(data);
        }catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        getUser();
    },[]);

    async function updateUser(){
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/update/${editUser.id}`,{
                method:"PUT",
                headers:{
                    "Content-Type":"application/json"
                },
                body:JSON.stringify({
                    name:editUser.name,
                    email:editUser.email,
                    role:editUser.role
                })
            });

            const data = await response.json();
            console.log(data);
        } catch(error){
            console.log(error);
        }
    }

    async function handleDelete(id){
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/delete/${id}`,{
                method:'DELETE',
            }
        );

        const date = await response.json();
         // Remove deleted user from React state
        setUser(users.filter(user => user.id !== id));
        

        }catch(error){
            console.log(error);
        }
    }

    // useEffect(()=>{
    //     fetch("http://127.0.0.1:8000/api/dashboard/1").then(response=>response.json())
    //     .then(data=>{
    //         setUser(data);
    //     })
    //     .catch(error=>{
    //         console.log(error);
    //     });
    // },[]);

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


    return (
    <div className="container">


    {/* Sidebar */}
    <aside className="sidebar">

        <h2>School<br />Management</h2>

        <nav>
            <a href="/dashboard">Dashboard</a>
            <a href="/users">Users</a>
            <a href="/students">Students</a>
            <a href="/teachers">Teachers</a>
        </nav>

        <button className="sidebar-logout" onClick={handleLogout}>
            Logout
        </button>

    </aside>
    
        <div className="header">
            <h1>Users</h1>
            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>
        </div>

        <table className="user-table">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th>Actions</th>
                </tr>
            </thead>

            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>

                        <td>
                            <button
                                className="edit-btn"
                                onClick={() => setEditUser(user)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => handleDelete(user.id)}
                            >
                                Delete
                            </button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>

        {/* Edit Form */}
        {editUser && (
            <form className="edit-form">
                <h2>Edit User</h2>

                <input
                    type="text"
                    value={editUser.name}
                    onChange={(e) =>
                        setEditUser({
                            ...editUser,
                            name: e.target.value
                        })
                    }
                />

                <input
                    type="text"
                    value={editUser.email}
                    onChange={(e) =>
                        setEditUser({
                            ...editUser,
                            email: e.target.value
                        })
                    }
                />

                <input
                    type="text"
                    value={editUser.role}
                    onChange={(e) =>
                        setEditUser({
                            ...editUser,
                            role: e.target.value
                        })
                    }
                />

                <button type="button" onClick={updateUser} className="update-btn">
                    Update
                </button>

                <button
                    type="button"
                    onClick={() => setEditUser(null)} className="cancel-btn"
                >
                    Cancel
                </button>
            </form>
        )}
    </div>
);

}

export default DashboardTemp;