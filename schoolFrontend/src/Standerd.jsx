import { useState,useEffect } from "react";
import DashboardLayout from "./layouts/DashboardLayout";

function Standerd(){
    const [className, setClassName] = useState("");
    const [section, setSection] = useState("");
    const [status, setStatus] = useState("");
    const [showClasses, setShowClasses] = useState(false);
    const [editClasses, setEditClasses] = useState(null);

    const [classes, setClasses] = useState([]);
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const role = loggedInUser?.role;

    async function getClassesData(){
        try{
            const response = await fetch("http://127.0.0.1:8000/api/getData");
            const result = await response.json();
            console.log(result);
            setClasses(result.data);
        }
        catch(error){
            console.log(error);
        }
    }

    useEffect(()=>{getClassesData();},[]);

    async function handleSubmit(e){
        e.preventDefault();

        const classesData = {
        className,
        section,
        status
    };

        try{
            const response = await fetch("http://127.0.0.1:8000/api/classes",
                {
                    method: "POST",
                    headers: {
                            "Content-Type": "application/json",
                            "Accept": "application/json"
                        },
                    body:JSON.stringify(classesData)
                }
            );
                const data = await response.json();
                if (response.ok) {
                console.log(data);

                setClassName("");
                setSection("");
                setStatus("");
                setShowClasses(false);

                getClassesData();
            } else {
                console.log(data);
            }

        }
        catch(error){
            console.log(error);
        }
    }

    async function updateClass(e){
        e.preventDefault();

        try{
            const response = await fetch("http://127.0.0.1:8000/api/updateClasses/3",
                {
                    method:"PUT",
                    headers:{
                        "content-type":"application/json"
                    },
                    body:JSON.stringify({
                        className: editClasses.className,
                        section: editClasses.section,
                        status: editClasses.status,
                    })
                }
            );

            const data = await response.json();
            if(!response.ok){
                console.log("Update Faield");
                return;
            }

            console.log("Classes Updated Successfully",data.data);
            await getClassesData();
            setEditClasses(null);
            
        }
        catch(error){
            console.log(error);
        }
    }

    async function handleDelete(id){
        try{
            const response = await fetch(`http://127.0.0.1:8000/api/deleteClass/${id}`,{
                method:"DELETE",
            });

            const data = await response.json();
            setClasses(classes.filter(item =>item.id !== id));

        }

        catch(error){
            console.log(error);
        }
    }

    return(
        <>
        <DashboardLayout>
            <h1>Classes</h1>
            <p>Manage Your School Classes</p>
       
        <div className="row" >

           <div className="col-12">
            <div className="card p-3 w-100">

                {(role === "admin" || role === "super_admin") && (
                    <div className="d-flex justify-content-end">
                        <button 
                        onClick={()=>setShowClasses(true)}
                        className="btn-solid theme-primary mb-2">Add Classes</button>
                     </div>
                )}
                 

            <table className="table table-striped table-bordered ">
            <thead>
                <tr>
                    {/* <th>#</th> */}
                    <th>ClassesName</th>
                    <th>Section</th>
                    <th>Total Students</th>
                    <th>Status</th>
                    {(role === "admin" || role === "super_admin") && (
                    <th>Action</th>
                    )}
                </tr>
            </thead>
            <tbody>
                {classes.map((item)=>
                <tr key={item.id}>
                    {/* <td>{item.id}</td> */}
                    <td>{item.className}</td>
                    <td>{item.section}</td>
                    <td>{item.students_count}</td>
                    <td>{item.status}</td>
                    {(role === "admin" || role === "super_admin") && (
                        <td>
                        <div className="d-flex gap-2">
                            <button onClick={()=>setEditClasses(item)} className="rounded-3 bg-success fg-white border-0 p-2">Edit</button>
                            <button onClick={()=>handleDelete(item.id)}
                            className="rounded-3 bg-danger fg-white border-0 p-2">Delete</button>
                        </div>
                    </td>
                    )}
                    
                </tr>
                )}
            </tbody>
        </table>
            </div>
           </div>

        
        </div>

        {showClasses && (
            <div className="container w-75">
            <form onSubmit={handleSubmit} className="mb-3">
                <div className="input-group mb-3">
                    <input type="text"
                    value={className} onChange={(e)=>setClassName(e.target.value)}
                     placeholder="Enter Your ClassName" className="w-100 form-control"/>
                </div>

                <div className="input-group mb-3">
                    <input type="text"
                    value={section} onChange={(e)=> setSection(e.target.value)}
                    placeholder="Enter Your Section" className="w-100 form-control"/>
                </div>

                <div className="input-group mb-3">
                    <select value={status} onChange={(e)=>setStatus(e.target.value)}
                    className="w-100 form-control">
                        <option value="">Select Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>

                    
                </div>

                

                <div className="d-flex gap-2">
                        <button className="rounded-3 bg-primary fg-white border-0 p-2"
                        >Submit</button>
                        <button className="rounded-3 bg-primary fg-white border-0"
                         onClick={()=>setShowClasses(false)} >Cancel</button>
                    </div>

            </form>
        </div>
        )}

        {editClasses && (
            <div className="container w-75">
            <form  className="mb-3">
                <div className="input-group mb-3">
                    <input type="text"
                    value={editClasses.className} onChange={(e)=>
                        setEditClasses({
                        ...editClasses,className:
                        e.target.value
                    }
                        )}
                     placeholder="Enter Your ClassName" className="w-100 form-control"/>
                </div>

                <div className="input-group mb-3">
                    <input type="text"
                    value={editClasses.section} onChange={(e)=> 
                        setEditClasses({ 
                        ...editClasses,section:
                        e.target.value})}
                    placeholder="Enter Your Section" className="w-100 form-control"/>
                </div>

                <div className="input-group mb-3">
                    <select value={editClasses.status} onChange={(e)=>
                    setEditClasses({
                        ...editClasses, status:
                        e.target.value})}
                    className="w-100 form-control">
                        <option value="">Select Status</option>
                        <option value="active">Active</option>
                        <option value="inactive">Inactive</option>
                    </select>

                    
                </div>

                <div className="d-flex gap-2">
                        <button className="rounded-3 bg-primary fg-white border-0 p-2"
                        onClick={updateClass}
                        >Submit</button>
                        <button className="rounded-3 bg-primary fg-white border-0"
                         onClick={()=>setShowClasses(false)} >Cancel</button>
                    </div>

            </form>
        </div>
        )}




        
   </DashboardLayout>

        
        </>

    )
}

export default Standerd;