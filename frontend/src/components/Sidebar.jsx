import { NavLink } from "react-router-dom";
import {
    FaHome,
    FaRobot,
    FaBook,
    FaUsers,
    FaProjectDiagram,
    FaChartBar,
    FaCog
} from "react-icons/fa";

function Sidebar() {

    return (

        <div className="sidebar">

            <h2>Enterprise AI</h2>

            <NavLink to="/dashboard">
                <FaHome /> Dashboard
            </NavLink>

            <NavLink to="/dashboard/chat">
                <FaRobot /> AI Chat
            </NavLink>

            {/* Sprint 3 Knowledge Base */}
            <NavLink to="/dashboard/documents">
                <FaBook /> Knowledge Base
            </NavLink>

            <NavLink to="/dashboard/agents">
                <FaUsers /> Agents
            </NavLink>

            <NavLink to="/dashboard/workflows">
                <FaProjectDiagram /> Workflows
            </NavLink>

            <NavLink to="/dashboard/analytics">
                <FaChartBar /> Analytics
            </NavLink>

            <NavLink to="/dashboard/settings">
                <FaCog /> Settings
            </NavLink>

        </div>

    );

}

export default Sidebar;