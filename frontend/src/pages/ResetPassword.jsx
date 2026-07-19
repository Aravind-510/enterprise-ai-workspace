import { useState } from "react";
import { resetPassword } from "../services/authService";

function ResetPassword() {

    const [password, setPassword] = useState("");

    const [confirmPassword, setConfirmPassword] = useState("");

    const [loading, setLoading] = useState(false);

    const [message, setMessage] = useState("");

    const [error, setError] = useState("");

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!password || !confirmPassword) {

            setError("All fields are required");

            return;

        }

        if (password !== confirmPassword) {

            setError("Passwords do not match");

            return;

        }

        try {

            setLoading(true);

            setError("");

            const res = await resetPassword({
                password,
            });

            setMessage(res.message || "Password reset successful.");

        } catch (err) {

            if (err.response) {

                setError(err.response.data.detail || "Reset failed");

            } else {

                setError("Server Error");

            }

        } finally {

            setLoading(false);

        }

    };

    return (

        <div className="container">

            <h2>Reset Password</h2>

            {message && (
                <p style={{ color: "green" }}>{message}</p>
            )}

            {error && (
                <p style={{ color: "red" }}>{error}</p>
            )}

            <form onSubmit={handleSubmit}>

                <input
                    type="password"
                    placeholder="New Password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <br />
                <br />

                <input
                    type="password"
                    placeholder="Confirm Password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                />

                <br />
                <br />

                <button
                    type="submit"
                    disabled={loading}
                >
                    {loading ? "Resetting..." : "Reset Password"}
                </button>

            </form>

        </div>

    );

}

export default ResetPassword;