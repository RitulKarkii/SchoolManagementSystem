import { useState } from "react";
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



    async function handleSubmit(e) {
        e.preventDefault();

        const userData = {
            name: name,
            email: email,
            password: password,
            role: userRole,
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
                <button type="submit">
                    Register
                </button>

            </form>
        </div>
    );
}

export default Register;