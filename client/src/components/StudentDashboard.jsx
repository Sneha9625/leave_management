import { useState, useEffect } from "react";
import { LogOut, Plus, Calendar, Clock, AlertCircle, CheckCircle, XCircle, Settings, Bell, TrendingUp, Loader2, X } from "lucide-react";
import { LeaveRequestForm } from "./LeaveRequestForm";
import { TestSession } from "./TestSession";
import { ProfileSettings } from "./ProfileSettings";
import { studentAPI, notificationsAPI } from "../services/api";
import { Footer } from "./Footer";

function StudentDashboard({ user, onLogout, showToast }) {
  const [showRequestForm, setShowRequestForm] = useState(false);
  const [activeTest, setActiveTest] = useState(null);
  const [showProfile, setShowProfile] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch leave requests and notifications on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requestsResponse, notificationsResponse] = await Promise.all([
          studentAPI.getLeaveRequests(),
          notificationsAPI.getNotifications({ limit: 5 })
        ]);
        setLeaveRequests(requestsResponse.data || []);
        setNotifications(notificationsResponse.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        showToast("error", "Failed to load data. Please refresh the page.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // Mark all notifications as read when opening the dropdown
  const handleOpenNotifications = async () => {
    setShowNotifications(!showNotifications);
    
    // If opening and there are unread notifications, mark them as read
    if (!showNotifications && notifications.some(n => !n.isRead)) {
      try {
        await notificationsAPI.markAllAsRead();
        // Update local state to mark all as read
        setNotifications(notifications.map(n => ({ ...n, isRead: true })));
      } catch (error) {
        console.error('Failed to mark notifications as read:', error);
      }
    }
  };

  const handleNewRequest = async (request) => {
    try {
      console.log('Submitting leave request:', request);
      const response = await studentAPI.createLeaveRequest(request);
      console.log('Response:', response);
      setLeaveRequests([response.data, ...leaveRequests]);
      setShowRequestForm(false);
      showToast("success", "Leave request submitted successfully");
    } catch (error) {
      console.error('Error:', error);
      showToast("error", error.message || "Failed to submit leave request");
    }
  };
  const handleStartTest = (request) => {
    setActiveTest(request);
  };
  const handleCompleteTest = (updatedRequest) => {
    setLeaveRequests(
      leaveRequests.map((req) => req.id === updatedRequest.id ? updatedRequest : req)
    );
    setActiveTest(null);
    if (updatedRequest.status === "approved") {
      showToast("success", "Congratulations! All tests passed. Leave approved.");
    } else if (updatedRequest.status === "rejected") {
      showToast("error", "Test failed. Please review and try again.");
    }
  };
  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  if (activeTest) {
    return <TestSession request={activeTest} onComplete={handleCompleteTest} user={user} showToast={showToast} />;
  }
  if (showRequestForm) {
    return <LeaveRequestForm
      user={user}
      onSubmit={handleNewRequest}
      onCancel={() => setShowRequestForm(false)}
      onLogout={onLogout}
      showToast={showToast}
    />;
  }
  if (showProfile) {
    return <ProfileSettings user={user} onBack={() => setShowProfile(false)} onLogout={onLogout} showToast={showToast} />;
  }
  const getStatusBadge = (status) => {
    const styles = {
      pending: "bg-yellow-100 text-yellow-800",
      "test-required": "bg-blue-100 text-blue-800",
      "in-progress": "bg-purple-100 text-purple-800",
      approved: "bg-green-100 text-green-800",
      rejected: "bg-red-100 text-red-800"
    };
    return styles[status] || "bg-gray-100 text-gray-800";
  };
  const getStatusIcon = (status) => {
    switch (status) {
      case "pending":
        return <Clock className="w-4 h-4" />;
      case "test-required":
        return <AlertCircle className="w-4 h-4" />;
      case "approved":
        return <CheckCircle className="w-4 h-4" />;
      case "rejected":
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };
  return <div className="min-h-screen bg-gray-50 flex flex-col">
      {
    /* Header */
  }
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl">Student Dashboard</h1>
              <p className="text-sm text-gray-600">
                {user.name} • {user.studentId} • {user.department}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="relative">
                <button 
                  onClick={handleOpenNotifications}
                  className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <Bell className="w-5 h-5" />
                  {notifications.filter((n) => !n.isRead).length > 0 && (
                    <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </button>
                
                {/* Notification Dropdown */}
                {showNotifications && (
                  <div className="absolute right-0 mt-2 w-80 bg-white rounded-xl shadow-lg border border-gray-200 z-50">
                    <div className="flex items-center justify-between p-4 border-b border-gray-100">
                      <h3 className="font-semibold text-gray-900">Notifications</h3>
                      <button 
                        onClick={() => setShowNotifications(false)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                    <div className="max-h-80 overflow-y-auto">
                      {notifications.length === 0 ? (
                        <div className="p-4 text-center text-gray-500">
                          No notifications yet
                        </div>
                      ) : (
                        notifications.map((notification) => (
                          <div 
                            key={notification._id || notification.id} 
                            className={`p-4 border-b border-gray-50 hover:bg-gray-50 ${!notification.isRead ? 'bg-blue-50' : ''}`}
                          >
                            <p className="text-sm font-medium text-gray-900">{notification.title}</p>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-400 mt-2">
                              {new Date(notification.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                )}
              </div>
              <button
    onClick={() => setShowProfile(true)}
    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
  >
                <Settings className="w-4 h-4 mr-2" />
                Profile
              </button>
              <button
    onClick={onLogout}
    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
  >
                <LogOut className="w-4 h-4 mr-2" />
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8">
        {
    /* Stats Cards */
  }
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Total Requests</span>
              <Calendar className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl">{leaveRequests.length}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Pending</span>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl text-yellow-600">
              {leaveRequests.filter((r) => r.status === "pending" || r.status === "test-required").length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Approved</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl text-green-600">
              {leaveRequests.filter((r) => r.status === "approved").length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Avg Test Score</span>
              <TrendingUp className="w-5 h-5 text-indigo-500" />
            </div>
            <div className="text-3xl text-indigo-600">
              {leaveRequests.some((r) => r.testProgress?.scores.length) ? Math.round(
    leaveRequests.filter((r) => r.testProgress?.scores.length).flatMap((r) => r.testProgress.scores).reduce((a, b) => a + b, 0) / leaveRequests.flatMap((r) => r.testProgress?.scores || []).length
  ) : 0}%
            </div>
          </div>
        </div>

        {
    /* Quick Actions */
  }
        <div className="mb-8">
          <button
    onClick={() => setShowRequestForm(true)}
    className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
  >
            <Plus className="w-5 h-5 mr-2" />
            New Leave Request
          </button>
        </div>

        {
    /* Notifications */
  }
        {notifications.filter((n) => n.unread).length > 0 && <div className="mb-8 bg-blue-50 border border-blue-200 rounded-xl p-4">
            <div className="flex items-center mb-3">
              <Bell className="w-5 h-5 text-blue-600 mr-2" />
              <h3 className="font-semibold text-blue-900">Recent Notifications</h3>
            </div>
            <div className="space-y-2">
              {notifications.filter((n) => n.unread).map((notif) => <div key={notif.id} className="text-sm text-blue-800">
                  • {notif.message}
                </div>)}
            </div>
          </div>}

        {
    /* Leave Requests */
  }
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl">My Leave Requests</h2>
          </div>

          <div className="divide-y divide-gray-200">
            {leaveRequests.length === 0 ? <div className="px-6 py-12 text-center text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                <p>No leave requests yet. Click "New Leave Request" to get started.</p>
              </div> : leaveRequests.map((request) => <div key={request.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center mb-2">
                        <h3 className="font-semibold mr-3">{request.reason}</h3>
                        <span
    className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
      request.status
    )}`}
  >
                          {getStatusIcon(request.status)}
                          <span className="ml-1 capitalize">{request.status.replace("-", " ")}</span>
                        </span>
                      </div>

                      <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                        <div>
                          <span className="font-medium">From:</span> {request.startDate}
                        </div>
                        <div>
                          <span className="font-medium">To:</span> {request.endDate}
                        </div>
                        <div>
                          <span className="font-medium">Duration:</span> {request.duration} days
                        </div>
                        <div>
                          <span className="font-medium">Course:</span> {request.course}
                        </div>
                      </div>

                      <p className="text-sm text-gray-700 mb-3">{request.description}</p>

                      {request.testProgress && <div className="bg-gray-50 rounded-lg p-3 mb-3">
                          <div className="flex items-center justify-between text-sm mb-2">
                            <span className="font-medium">Test Progress</span>
                            <span className="text-gray-600">
                              Round {request.testProgress.currentRound} of{" "}
                              {request.testProgress.totalRounds}
                            </span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
    className="bg-indigo-600 h-2 rounded-full transition-all"
    style={{
      width: `${request.testProgress.currentRound / request.testProgress.totalRounds * 100}%`
    }}
  />
                          </div>
                          {request.testProgress.scores.length > 0 && <div className="mt-2 flex gap-2">
                              {request.testProgress.scores.map((score, idx) => <div key={idx} className="text-xs">
                                  <span className="font-medium">R{idx + 1}:</span>{" "}
                                  <span
    className={score >= 70 ? "text-green-600" : "text-red-600"}
  >
                                    {score}%
                                  </span>
                                </div>)}
                            </div>}
                        </div>}

                      {request.adminNotes && <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                          <p className="text-sm text-blue-900">
                            <strong>Admin Notes:</strong> {request.adminNotes}
                          </p>
                        </div>}
                    </div>

                    {request.status === "test-required" && <button
    onClick={() => handleStartTest(request)}
    className="ml-4 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
                        Start Test
                      </button>}
                  </div>
                </div>)}
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}
export {
  StudentDashboard
};
