import { useEffect,useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "./layouts/DashboardLayout";
import "./Dashboard.css";

function DashboardTemp(){
    const [users, setUser] = useState([]);

    //1) this will store the user you are currently editing.
    const [editUser, setEditUser] = useState(null);
    const navigate = useNavigate();
    // const role = localStorage.getItem(role);
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
            const role = loggedInUser?.role; 
   

    // const [deleteUser,setDeleteUser] = useState(null);

    async function getUser(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/dashboard");
            const data = await response.json(); 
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
            await getUser();
            setEditUser(null);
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
        <>

        <DashboardLayout>

           

        </DashboardLayout>

        <div className="container ms-12" style={{marginLeft:"16%"}}>
    
        <div className="header ms-12">
            <h1>Users</h1>
            <button className="logout-btn" onClick={handleLogout}>
                Logout
            </button>
        </div>

        <table className="user-table ms-12 table table-striped">
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                     {(role === "admin" || role === "super_admin")&&(
                                <>
                    <th>Actions</th>
                    </>
                     )}
                </tr>
            </thead>

            <tbody>
                {users.map((user) => (
                    <tr key={user.id}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.role}</td>

                        
                            {(role === "admin" || role === "super_admin")&&(
                                <>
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
                            </>
                            
                            )}
                        
                    </tr>
                ))}
            </tbody>
        </table>

        {/* Edit Form */}
        {editUser &&  (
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

        <select className="form-control"
        value={editUser.role}
        onChange={(e) => setEditUser({
            ...editUser,role:e.target.value
        })}
    >
        <option value="">Select Role</option>
        <option value="super_admin">Super Admin</option>
        <option value="admin">Admin</option>
        <option value="student">Student</option>
        <option value="Parent">Parent</option>
        <option value="teacher">Teacher</option>
        <option value="Accountant">Accountant</option>
    </select>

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
        </>
    
);

}

export default DashboardTemp;