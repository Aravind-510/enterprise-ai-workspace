import { useState } from "react";
import { forgotPassword } from "../services/authService";

function ForgotPassword() {

    const [email, setEmail] = useState("");

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!email) {
            setError("Email is required");
            return;
        }

        try {

            setLoading(true);

            setError("");

            const res = await forgotPassword({ email });

            setMessage(res.message || "Reset link sent successfully.");

        } catch (err) {

            if (err.response) {
                setError(err.response.data.detail || "Failed to send reset link.");
            } else {
                setError("Server Error");
            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="container">

            <h2>Forgot Password</h2>

            {message && (
                <p style={{ color: "green" }}>{message}</p>
            )}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />

                <br />
                <br />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Sending..." : "Send Reset Link"}
                </button>

            </form>

        </div>

    );

}

export default ForgotPassword;