import { useState,useEffect } from "react";
import "./Register.css";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

function Register() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [userRole,setRole]=useState("student");

    const navigate = useNavigate();
    const loggedInUser = JSON.parse(localStorage.getItem("user"));
    const role = loggedInUser?.role;   
    const token = localStorage.getItem("token");
    // add classesId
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

    async function handleSubmit(e) {
        e.preventDefault();

        const userData = {
            name: name,
            email: email,
            password: password,
            role: userRole,
            classes_id: classesId
        };

        try {
            const token = localStorage.getItem("token");
            const response = await fetch(
                "http://127.0.0.1:8000/api/register",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        "Accept": "application/json"
                    },
                    body: JSON.stringify(userData)
                }
            );

            const data = await response.json();

            console.log(data);
            
if (response.ok) {
    localStorage.setItem("user", JSON.stringify(data.user));

    toast.success("Registration successful!");

    navigate("/login");
} else {
    toast.error(data.message || "Registration failed!");
}

        } catch (error) {
            console.log(error);
        }
    }

    return (
        <div className="registerContainer">
            <h1>Register</h1>

            <form onSubmit={handleSubmit} className="registerForm">
                <input
                    type="text"
                    placeholder="Enter Your Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="email"
                    placeholder=" Enter Your Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder=" Enter Your Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />
             
        {(role === "admin" || role === "super_admin") && token && (
            <select
                value={userRole}
                onChange={(e) => setRole(e.target.value)}
            >
                <option value="">Select Role</option>
                <option value="super_admin">Super Admin</option>
                <option value="admin">Admin</option>
                <option value="student">Student</option>
                <option value="Parent">Parent</option>
                <option value="teacher">Teacher</option>

                <option value="Accountant">Accountant</option>
            </select>
        )}

        {(role === "admin" || role === "super_admin" || role === "student") && token && (
            <div className="input-group">
                <select className="border w-100"
                    value={classesId}
                    onChange={(e)=>setClassesId(e.target.value)}>
                    <option value="">Select Class</option>
                    {classes.map((item) => (
                    <option key={item.id} value={item.id}>
                        {item.className} - {item.section}
                    </option>
                    ))}
                </select>
            </div>
        )}

            

                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;