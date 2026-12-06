import Sidebar from "../component/Sidebar";
// import { Outlet } from "react-router-dom";

function DashboardLayout({ children }) {
    return (
        <div className="ms-12 d-flex justify-content-center">

            <Sidebar />

            <div className="w-75">
                {children}
            </div>

        </div>

        
    );
}

export default DashboardLayout;