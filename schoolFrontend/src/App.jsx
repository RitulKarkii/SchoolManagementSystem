import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import DashboardTmp from "./DashboardTmp";
import Home from "./Home";
import Teacher from "./Teacher";
import Student from "./Student";
import Profile from "./Profile";
import Standerd from "./Standerd";
import ProtectedRoute from "./ProtectedRoute";
import DashboardLayout from "./layouts/DashboardLayout";
// for notification 
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";


function App() {
    return (
        <BrowserRouter>
                 <ToastContainer position="top-right" />

            <Routes>
                <Route path="/register" element={<Register />} />
                <Route path="/teacher" element={<Teacher />} />
                <Route path="/students" element={<Student />} />
                <Route path="/classes" element={<Standerd/>}/>
                <Route path="/" element={<Home />} />
                <Route path="/login" element={<Login />} />
                <Route path="/profile" element={<ProtectedRoute><Profile /> </ProtectedRoute> } />
                <Route path="/dashboard" element={<ProtectedRoute> <DashboardTmp /></ProtectedRoute>} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;