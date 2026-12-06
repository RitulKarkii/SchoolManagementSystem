import {useState} from "react";
import { useNavigate } from "react-router-dom";
import "./Login.css";
import { toast } from "react-toastify";

function Login() {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");

   const navigate = useNavigate();

    async function handleSubmit(e){
        e.preventDefault();

        const userData  = {
            email: email,
            password:password
        };

        try{
            const token = localStorage.getItem("token");
            const response = await fetch(
                "http://127.0.0.1:8000/api/login",
                {
                    method:"POST",
                    headers:{
                        "Content-Type":"application/json",
                        "Accept":"application/json",
                    },
                    body:JSON.stringify(userData)
                }
            );
            const data = await response.json();
            console.log(data);


           if (response.ok && data.token) {
            localStorage.setItem("user", JSON.stringify(data.user));
            localStorage.setItem("token", data.token);
            toast.success("Login Successfully!")

            navigate("/");
        } else {
            console.log(data.message || "Login failed");
            toast.error("Somthing Went wrong!");
        }
           
        }catch(error){
            console.log(error);
        }
    }



    return (
    <div className="loginContainer">

        <h1>Login</h1>

        <form onSubmit={handleSubmit} className="loginForm">

            <input
                type="text"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <input
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />

            <button type="submit">
                Login
            </button>

            <div>
                Do Not Have any Account?<a href="/register">Click Here</a>
            </div>

        </form>

    </div>
);
}

export default Login;