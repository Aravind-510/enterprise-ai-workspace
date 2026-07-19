import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import "../styles/dashboard.css";

function DashboardLayout() {
    return (
        <div className="dashboard-container">

            <Sidebar />

            <div className="dashboard-main">

                <Header />

                <div className="dashboard-content">
                    <Outlet />
                </div>

            </div>

        </div>
    );
}

export default DashboardLayout;