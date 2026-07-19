import { FaBell, FaUserCircle } from "react-icons/fa";

function Header() {

    const logout = () => {

        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");

        window.location.href = "/login";

    };

    return (

        <div className="header">

            <h2>Enterprise AI Workspace</h2>

            <div className="header-right">

                <FaBell size={22} />

                <FaUserCircle size={30} />

                <button onClick={logout}>
                    Logout
                </button>

            </div>

        </div>

    );

}

export default Header;