import { BrowserRouter, Routes, Route } from "react-router-dom";

// Authentication Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import AIChat from "./pages/AIChat";
import KnowledgeBase from "./pages/KnowledgeBase";
import Agents from "./pages/Agents";
import Workflows from "./pages/Workflows";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>

            <Routes>

                {/* Authentication Routes */}

                <Route path="/" element={<Login />} />

                <Route path="/login" element={<Login />} />

                <Route path="/register" element={<Register />} />

                <Route
                    path="/forgot-password"
                    element={<ForgotPassword />}
                />

                <Route
                    path="/reset-password"
                    element={<ResetPassword />}
                />

                <Route
                    path="/unauthorized"
                    element={<Unauthorized />}
                />

                {/* Dashboard Layout */}

                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <DashboardLayout />
                        </ProtectedRoute>
                    }
                >

                    <Route
                        index
                        element={<Dashboard />}
                    />

                    <Route
                        path="chat"
                        element={<AIChat />}
                    />

                    <Route
                        path="kb"
                        element={<KnowledgeBase />}
                    />

                    <Route
                        path="agents"
                        element={<Agents />}
                    />

                    <Route
                        path="workflows"
                        element={<Workflows />}
                    />

                    <Route
                        path="analytics"
                        element={<Analytics />}
                    />

                    <Route
                        path="settings"
                        element={<Settings />}
                    />

                </Route>

                {/* 404 */}

                <Route
                    path="*"
                    element={<NotFound />}
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;