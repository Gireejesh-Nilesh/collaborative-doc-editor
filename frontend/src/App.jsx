// import React from "react";
// Add this layout mapping import up top:
import Register from "./pages/Auth/Register";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import { HelmetProvider } from "react-helmet-async";
import { AuthProvider, useAuth } from "./context/AuthContext";

// Layout and Common Components
import Navbar from "./components/Common/Navbar";
import Footer from "./components/Common/Footer";

// Pages
import LandingPage from "./pages/Landing/LandingPage";
import Login from "./pages/Auth/Login";

// Placeholder mock views until we build their deep sub-components
import EditingDashboard from "./pages/Dashboard/DashboardPage";
const MyWorkspace = () => (
  <div style={{ padding: "4rem 2rem" }}>
    <h2>🗂️ Your Saved Documents and Architecture Blueprints</h2>
  </div>
);
import AddFriend from "./pages/Friends/AddFriend";

// 🔒 Protected Route Gatekeeper Component
const ProtectedRoute = ({ children }) => {
  const { isLoggedIn } = useAuth();
  return isLoggedIn ? children : <Navigate to="/login" replace />;
};

function App() {
  return (
    <HelmetProvider>
      <AuthProvider>
        <Router>
          <div
            className="app-wrapper"
            style={{
              display: "flex",
              flexDirection: "column",
              minHeight: "100vh",
            }}
          >
            <Navbar />
            <main style={{ flex: 1 }}>
              <Routes>
                {/* Public Pathways */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Conditional Route: Dashboard goes to editor if logged in, else handles its own gate */}
                <Route path="/dashboard" element={<EditingDashboard />} />

                {/* Strictly Guarded Private Pathways */}
                <Route
                  path="/workspace"
                  element={
                    <ProtectedRoute>
                      <MyWorkspace />
                    </ProtectedRoute>
                  }
                />
                <Route
                  path="/friends"
                  element={
                    <ProtectedRoute>
                      <AddFriend />
                    </ProtectedRoute>
                  }
                />

                {/* Catch-all fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </Router>
      </AuthProvider>
    </HelmetProvider>
  );
}

export default App;
