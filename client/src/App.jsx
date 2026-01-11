import { useState, useEffect } from "react";
import { StudentDashboard } from "./components/StudentDashboard";
import { AdminDashboard } from "./components/AdminDashboard";
import { FacultyDashboard } from "./components/FacultyDashboard";
import { Login } from "./components/Login";
import { ToastContainer } from "./components/Toast";
import { authAPI } from "./services/api";

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [toasts, setToasts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    const initAuth = async () => {
      if (authAPI.isAuthenticated()) {
        try {
          const response = await authAPI.getCurrentUser();
          setCurrentUser(response.user);
        } catch (err) {
          console.error('Failed to restore session:', err);
          authAPI.logout();
        }
      }
      setLoading(false);
    };

    initAuth();
  }, []);

  const showToast = (type, message) => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, type, message }]);
  };
  const removeToast = (id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };
  const handleLogin = (user) => {
    setCurrentUser(user);
    showToast("success", `Welcome back, ${user.name}!`);
  };
  const handleLogout = () => {
    authAPI.logout();
    showToast("info", "You have been logged out successfully");
    setCurrentUser(null);
  };

  // Show loading state while checking auth
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-indigo-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <>
        <Login onLogin={handleLogin} showToast={showToast} />
        <ToastContainer toasts={toasts} onClose={removeToast} />
      </>;
  }
  return <>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        {currentUser.role === "student" ? <StudentDashboard user={currentUser} onLogout={handleLogout} showToast={showToast} /> : currentUser.role === "faculty" ? <FacultyDashboard user={currentUser} onLogout={handleLogout} showToast={showToast} /> : <AdminDashboard user={currentUser} onLogout={handleLogout} showToast={showToast} />}
      </div>
      <ToastContainer toasts={toasts} onClose={removeToast} />
    </>;
}
export {
  App as default
};
