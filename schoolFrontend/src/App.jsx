import { BrowserRouter, Routes, Route } from "react-router-dom";
import Register from "./Register";
import Login from "./Login";
import DashboardTmp from "./DashboardTmp";


function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Register />} />
                <Route path="/login" element={<Login />} />
                <Route path="/dashboard" element={<DashboardTmp />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;