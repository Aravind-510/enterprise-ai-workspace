import { Link } from "react-router-dom";

function NotFound() {

    return (

        <div
            style={{
                textAlign: "center",
                marginTop: "100px"
            }}
        >

            <h1>404</h1>

            <h2>Page Not Found</h2>

            <p>
                The page you requested does not exist.
            </p>

            <Link to="/">
                Go Home
            </Link>

        </div>

    );

}

export default NotFound;