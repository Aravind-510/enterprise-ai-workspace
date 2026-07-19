import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { registerUser } from "../services/authService";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        password: "",
        confirm_password: "",
    });

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState("");

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (
            !formData.full_name ||
            !formData.email ||
            !formData.password ||
            !formData.confirm_password
        ) {

            setError("Please fill all fields");

            return;

        }

        if (formData.password !== formData.confirm_password) {

            setError("Passwords do not match");

            return;

        }

        try {

            setLoading(true);

            setError("");

            await registerUser({
                full_name: formData.full_name,
                email: formData.email,
                password: formData.password,
            });

            alert("Registration Successful");

            navigate("/login");

        } catch (err) {

            if (err.response) {

                setError(err.response.data.detail || "Registration Failed");

            } else {

                setError("Server Error");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="container">

            <h2>Register</h2>

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="full_name"
                    placeholder="Full Name"
                    value={formData.full_name}
                    onChange={handleChange}
                />

                <br />
                <br />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    onChange={handleChange}
                />

                <br />
                <br />

                <input
                    type="password"
                    name="password"
                    placeholder="Password"
                    value={formData.password}
                    onChange={handleChange}
                />

                <br />
                <br />

                <input
                    type="password"
                    name="confirm_password"
                    placeholder="Confirm Password"
                    value={formData.confirm_password}
                    onChange={handleChange}
                />

                <br />
                <br />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Creating Account..." : "Register"}
                </button>

            </form>

        </div>

    );

}

export default Register;
