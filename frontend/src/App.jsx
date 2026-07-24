import { BrowserRouter, Routes, Route } from "react-router-dom";
import SharedConversation from "./pages/chat/SharedConversation";

// Authentication Pages
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import Unauthorized from "./pages/Unauthorized";
import NotFound from "./pages/NotFound";

// Dashboard Pages
import Dashboard from "./pages/Dashboard";
import ChatPage from "./pages/chat/ChatPage";
import DocumentsPage from "./pages/knowledge/DocumentsPage";
import Agents from "./pages/Agents";
import Workflows from "./pages/Workflows";
import Analytics from "./pages/Analytics";
import Settings from "./pages/Settings";
import UsageDashboard from "./pages/chat/usage/UsageDashboard";
import TestRAG from "./pages/knowledge/TestRAG";
import AnalyticsDashboard from "./pages/knowledge/AnalyticsDashboard";

// Layout
import DashboardLayout from "./layouts/DashboardLayout";

// Protected Route
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    return (
        <BrowserRouter>
            <Routes>

                {/* Authentication */}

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

                {/* Dashboard */}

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
                        element={<ChatPage />}
                    />

                    {/* Sprint 3 Knowledge Base */}

                    <Route
                        path="documents"
                        element={<DocumentsPage />}
                    />

                    <Route
                        path="usage"
                        element={<UsageDashboard />}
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

                {/* Shared Conversation */}

                <Route
                    path="/shared-conversation/:conversationId"
                    element={<SharedConversation />}
                />
                <Route
                    path="/test-rag"
                    element={<TestRAG />}
                />  
                <Route
                    path="/analytics-dashboard"
                    element={<AnalyticsDashboard />}
                />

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