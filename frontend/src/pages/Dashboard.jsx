import { useEffect, useState } from "react";
import { getDashboard } from "../services/dashboardService";

function Dashboard() {

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadDashboard() {

            try {

                const data = await getDashboard();

                setDashboard(data);

            } catch (err) {

                setError("Failed to load dashboard.");

            } finally {

                setLoading(false);

            }

        }

        loadDashboard();

    }, []);

    if (loading) {
        return <h2>Loading Dashboard...</h2>;
    }

    if (error) {
        return <h2>{error}</h2>;
    }

    return (
        <div>

            <h1>Dashboard</h1>

            <pre>
                {JSON.stringify(dashboard, null, 2)}
            </pre>

        </div>
    );

}

export default Dashboard;