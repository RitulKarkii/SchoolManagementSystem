import { useState,useEffect } from "react";
import DashboardLayout from "./layouts/DashboardLayout";

function Teacher(){
    const [teachers, setTeacher] = useState([]);
    const [editTeacher, setEditTeacher] = useState(null);
     const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const role = loggedInUser?.role;

    async function getTeacher(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/teacherDashboard");
            const data = await response.json();
            setTeacher(data);
        }catch(error){
            console.log(error);
        }
    }

    async function updateTeacher(e){
         e.preventDefault();
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/update/${editTeacher.id}`,{
                method:"PUT",
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({
                    name:editTeacher.name,
                    email:editTeacher.email,
                    role:editTeacher.role
                })
            });

            const data = await response.json();
            if (!response.ok) {
            console.log("Update failed:", data);
            return;
        }

        console.log("Teacher updated successfully:", data);
        await getTeacher();
        setEditTeacher(null);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        getTeacher();
    },[]);

    async function handleDelete(id){
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/delete/${id}`,
                {
                    method:'DELETE'
                }
            );

            const data = await response.json();
            setTeacher(teachers.filter(teacher => teacher.id !==id));
        }

        catch(error){
            console.log(error);
        }
    }
    return(
        <>

        <DashboardLayout>

            <h2>Teacher Management</h2>

            <p>Here you can manage teachers.</p>

        </DashboardLayout>

        <div className="container" style={{ marginLeft: "18%" }}>
            <h1>Teacher Dashboard</h1>

            {(role === "admin" || role === "super_admin") && (
                <div className="d-flex justify-content-end ">
            <button className="btn-solid theme-primary mb-2">
                <a className="fg-white text-decoration-none" href="/register">Add Teacher</a>
            </button>
        </div>
            )}
        

       <table className="table table-striped table-bordered">
            <thead>
                <tr>
                    {/* <th>Id</th> */}
                    <th>Name</th>
                    <th>Email</th>
                    <th>Role</th>
                    {(role == "admin" || role == "super_admin")&&(
                    <th>Action</th>
                           
                        )}
                </tr>
            </thead>
            <tbody>
               
                    {teachers.map((teacher)=>
                    <tr key={teacher.id}>
                        {/* <td>{teacher.id}</td> */}
                        <td>{teacher.name}</td>
                        <td>{teacher.email}</td>
                        <td>{teacher.role}</td>
                        {(role == "admin" || role == "super_admin")&&(
                           <td>
                            <div className="d-flex gap-2">
                                <button className="btn-solid theme-success" onClick={()=>setEditTeacher(teacher)}>Edit</button>
                                <button onClick={()=>handleDelete(teacher.id)}
                                 className="btn-solid theme-danger">Delete</button>
                            </div>
                        </td>
                        )}
                         
                    </tr>
                    )}
                
            </tbody>
        </table>

        <div>
            
            {editTeacher && (
                <form className="w-25 modal fade show" tabIndex="-1">

                <input type="text" className="form-control" value={editTeacher.name} 
                onChange={(e)=>setEditTeacher({
                    ...editTeacher,
                    name:e.target.value
                })}
                />

                <input type="text" className="form-control"
                value={editTeacher.email}
                onChange={(e)=>setEditTeacher({
                    ...editTeacher,
                    email: e.target.value
                })}
                />

                <select className="form-control" value={editTeacher.role}
                onChange={(e)=>setEditTeacher({
                    ...editTeacher,
                    role:e.target.value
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

                <div className="d-flex gap-2 mt-2">
                <button className="btn-solid theme-success" onClick={updateTeacher}>Update</button>
                <button className="btn-solid theme-danger">Cancel</button>
                </div>
            </form>
            )}
        </div>
        </div>
        </>
    )
}

export default Teacher;