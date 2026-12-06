import { useState,useEffect } from "react";
import DashboardLayout from "./layouts/DashboardLayout";

function Student(){
    const [student, setStudent] = useState([]);
    const [editStudent, setEditStudent] = useState(null);
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const role = loggedInUser?.role;
    const [classes, setClasses] = useState([]);
    const [classesId, setClassesId] = useState("");


   // classes DAta

    async function getClasses(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/getData");
            const result = await response.json();
            setClasses(result.data);
            console.log(result.data);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{getClasses();},[]);

    async function getStudent(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/studentDashboard");
             const data = await response.json();
            console.log(data);
            setStudent(data.data);
        }catch(error){
            console.log(error);
        }
    }

    async function updateStudent(e){
         e.preventDefault();
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/update/${editStudent.id}`,{
                method:"PUT",
                headers:{
                    "content-type":"application/json"
                },
                body:JSON.stringify({
                    name:editStudent.name,
                    email:editStudent.email,
                    role:editStudent.role,
                    classes_id: editStudent.classes_id
                })
            });

            const data = await response.json();
            if(!response.ok) {
            console.log("Update failed:", data);
            return;
        }

        console.log("Student updated successfully:", data);
        await getStudent();
        setEditStudent(null);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{
        getStudent();
    },[]);

    async function handleDelete(id){
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/delete/${id}`,
                {
                    method:'DELETE',
                }
            );

            const data = await response.json();
            setStudent(student.filter(item => item.id !== id));
        }
        catch(error){
            console.log(error);
        }
    }

    return(
        <>

        <DashboardLayout>

            <h2>Student Management</h2>

            <p>Here you can manage student.</p>

        </DashboardLayout>

        <div className="container" style={{ marginLeft: "18%" }}>
            <h1>Student Dashboard</h1>

            {(role === "admin" || role === "super_admin") && (
                <div className="d-flex justify-content-end ">
            <button className="btn-solid theme-primary mb-2">
                <a className="fg-white text-decoration-none" href="/register">Add Student</a>
            </button>
        </div>
            )}
        

       <table className="table table-striped table-bordered">
            <thead>
                <tr>
                    {/* <th>Id</th> */}
                    <th>Name</th>
                    <th>Email</th>
                    <th>Section</th>
                    <th>Class</th>
                    <th>Role</th>
                    {(role == "admin" || role == "super_admin")&&(
                    <th>Action</th>
                           
                        )}
                </tr>
            </thead>
            <tbody>
               
                    {student.map((item)=>
                    <tr key={item.id}>
                        {/* <td>{item.id}</td> */}
                        <td>{item.name}</td>
                        <td>{item.email}</td>
                        <td>{item.school_class?.section || "Not Assigned"}</td>
                        <td>{item.school_class?.className || "Not Assigned"}</td>
                        <td>{item.role}</td>
                        {(role == "admin" || role == "super_admin")&&(
                           <td>
                            <div className="d-flex gap-2">
                                <button className="btn-solid theme-success" onClick={()=>setEditStudent(item)}>Edit</button>
                                <button className="btn-solid theme-danger"
                                onClick={()=>handleDelete(item.id)}>Delete</button>
                            </div>
                        </td>
                        )}
                         
                    </tr>
                    )}
                
            </tbody>
        </table>

        <div>
            
            {editStudent && (
                <form className="w-25">

                <input type="text" className="form-control" value={editStudent.name} 
                onChange={(e)=>setEditStudent({
                    ...editStudent,
                    name:e.target.value
                })}
                />

                <input type="text" className="form-control"
                value={editStudent.email}
                onChange={(e)=>setEditStudent({
                    ...editStudent,
                    email: e.target.value
                })}
                />

                <select className="form-control" value={editStudent.role}
                onChange={(e)=>setEditStudent({
                    ...editStudent,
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

                <div className="input-group">
                <select className="border w-100"
                    value={editStudent.classes_id || ""}
                    onChange={(e)=>setEditStudent({
                        ...editStudent,
                        classes_id:e.target.value})}>
                    <option value="">Select Class</option>
                    {classes.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.className} - {item.section}
                    </option>
                    ))}
                </select>
            </div>

                <div className="d-flex gap-2 mt-2">
                <button className="btn-solid theme-success" onClick={updateStudent}>Update</button>
                <button className="btn-solid theme-danger">Cancel</button>
                </div>
            </form>
            )}
        </div>
        </div>
        </>
    )
}

export default Student;