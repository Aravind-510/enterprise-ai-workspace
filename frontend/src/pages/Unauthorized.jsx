import { Link } from "react-router-dom";

function Unauthorized() {

    return (

        <div
            style={{
                textAlign: "center",
                marginTop: "100px"
            }}
        >

            <h1>401</h1>

            <h2>Unauthorized</h2>

            <p>
                You do not have permission to access this page.
            </p>

            <Link to="/login">
                Go to Login
            </Link>

        </div>

    );

}

export default Unauthorized;