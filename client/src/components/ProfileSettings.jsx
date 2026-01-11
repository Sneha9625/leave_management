import { useState } from "react";
import { ArrowLeft, User as UserIcon, Mail, Phone, MapPin, Lock, Save, History, Loader2 } from "lucide-react";
import { authAPI } from "../services/api";
import { Footer } from "./Footer";

function ProfileSettings({ user, onBack, onLogout, showToast }) {
  const [activeTab, setActiveTab] = useState("profile");
  const [profileData, setProfileData] = useState({
    name: user.name,
    email: user.email,
    phone: user.phone || "+1 (555) 123-4567",
    address: user.address || "123 University Street, Campus"
  });
  const [passwordData, setPasswordData] = useState({
    current: "",
    new: "",
    confirm: ""
  });
  const [loading, setLoading] = useState(false);

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await authAPI.updateProfile(profileData);
      showToast("success", "Profile updated successfully");
    } catch (error) {
      showToast("error", error.message || "Failed to update profile");
    } finally {
      setLoading(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();
    if (passwordData.new !== passwordData.confirm) {
      showToast("error", "New passwords do not match");
      return;
    }
    if (passwordData.new.length < 6) {
      showToast("error", "Password must be at least 6 characters");
      return;
    }
    setLoading(true);
    try {
      await authAPI.changePassword({
        currentPassword: passwordData.current,
        newPassword: passwordData.new
      });
      showToast("success", "Password changed successfully");
      setPasswordData({ current: "", new: "", confirm: "" });
    } catch (error) {
      showToast("error", error.message || "Failed to change password");
    } finally {
      setLoading(false);
    }
  };
  const testHistory = [
    {
      id: 1,
      request: "LR001",
      date: "2026-01-08",
      course: "Data Structures & Algorithms",
      round: "Round 1",
      score: 85,
      status: "Passed"
    },
    {
      id: 2,
      request: "LR002",
      date: "2026-01-05",
      course: "Machine Learning",
      round: "Round 1",
      score: 92,
      status: "Passed"
    }
  ];
  return <div className="min-h-screen bg-gray-50 flex flex-col">
      {
    /* Header */
  }
      <header className="bg-white border-b border-gray-200">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
    onClick={onBack}
    className="flex items-center text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
  >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Dashboard
            </button>
            <button
    onClick={onLogout}
    className="flex items-center px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg transition-colors"
  >
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 w-full px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden h-full">
          {
    /* Profile Header */
  }
          <div className="bg-gradient-to-r from-indigo-500 to-purple-600 px-8 py-16 text-white">
            <div className="flex items-center justify-center flex-col sm:flex-row sm:justify-start">
              <div className="w-32 h-32 bg-white rounded-full flex items-center justify-center mb-4 sm:mb-0 sm:mr-8">
                <UserIcon className="w-16 h-16 text-indigo-600" />
              </div>
              <div className="text-center sm:text-left">
                <h1 className="text-4xl mb-2">{user.name}</h1>
                <p className="text-indigo-100 text-lg">{user.studentId} • {user.department}</p>
              </div>
            </div>
          </div>

          {
    /* Tabs */
  }
          <div className="border-b border-gray-200">
            <div className="px-8 flex gap-8">
              <button
    onClick={() => setActiveTab("profile")}
    className={`py-4 border-b-2 transition-colors ${activeTab === "profile" ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-600 hover:text-gray-800"}`}
  >
                Profile Information
              </button>
              <button
    onClick={() => setActiveTab("password")}
    className={`py-4 border-b-2 transition-colors ${activeTab === "password" ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-600 hover:text-gray-800"}`}
  >
                Change Password
              </button>
              <button
    onClick={() => setActiveTab("history")}
    className={`py-4 border-b-2 transition-colors ${activeTab === "history" ? "border-indigo-600 text-indigo-600" : "border-transparent text-gray-600 hover:text-gray-800"}`}
  >
                Test History
              </button>
            </div>
          </div>

          {
    /* Tab Content */
  }
          <div className="p-8">
            {activeTab === "profile" && <form onSubmit={handleUpdateProfile} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <UserIcon className="w-4 h-4 inline mr-2" />
                      Full Name
                    </label>
                    <input
    type="text"
    value={profileData.name}
    onChange={(e) => setProfileData({ ...profileData, name: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Mail className="w-4 h-4 inline mr-2" />
                      Email Address
                    </label>
                    <input
    type="email"
    value={profileData.email}
    onChange={(e) => setProfileData({ ...profileData, email: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <Phone className="w-4 h-4 inline mr-2" />
                      Phone Number
                    </label>
                    <input
    type="tel"
    value={profileData.phone}
    onChange={(e) => setProfileData({ ...profileData, phone: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      <MapPin className="w-4 h-4 inline mr-2" />
                      Address
                    </label>
                    <input
    type="text"
    value={profileData.address}
    onChange={(e) => setProfileData({ ...profileData, address: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>
                </div>

                <div className="flex gap-4">
                  <button
    type="submit"
    className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
                    <Save className="w-4 h-4 mr-2" />
                    Save Changes
                  </button>
                </div>
              </form>}

            {activeTab === "password" && <form onSubmit={handleChangePassword} className="max-w-2xl space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    <Lock className="w-4 h-4 inline mr-2" />
                    Current Password
                  </label>
                  <input
    type="password"
    value={passwordData.current}
    onChange={(e) => setPasswordData({ ...passwordData, current: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
    placeholder="Enter current password"
  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    New Password
                  </label>
                  <input
    type="password"
    value={passwordData.new}
    onChange={(e) => setPasswordData({ ...passwordData, new: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
    placeholder="Enter new password"
  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Confirm New Password
                  </label>
                  <input
    type="password"
    value={passwordData.confirm}
    onChange={(e) => setPasswordData({ ...passwordData, confirm: e.target.value })}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
    placeholder="Confirm new password"
  />
                </div>

                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                  <h4 className="font-semibold text-yellow-900 mb-2">Password Requirements:</h4>
                  <ul className="text-sm text-yellow-800 space-y-1">
                    <li>• At least 6 characters long</li>
                    <li>• Include uppercase and lowercase letters (recommended)</li>
                    <li>• Include numbers and special characters (recommended)</li>
                  </ul>
                </div>

                <button
    type="submit"
    className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
                  <Lock className="w-4 h-4 mr-2" />
                  Change Password
                </button>
              </form>}

            {activeTab === "history" && <div>
                <div className="flex items-center mb-6">
                  <History className="w-5 h-5 text-gray-600 mr-2" />
                  <h3 className="text-lg font-semibold">Test History</h3>
                </div>

                <div className="space-y-4">
                  {testHistory.map((test) => <div
    key={test.id}
    className="border border-gray-200 rounded-lg p-4 hover:bg-gray-50 transition-colors"
  >
                      <div className="flex items-center justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{test.course}</h4>
                          <p className="text-sm text-gray-600">
                            Request ID: {test.request} • {test.date}
                          </p>
                        </div>
                        <span
    className={`px-3 py-1 rounded-full text-xs font-medium ${test.status === "Passed" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}
  >
                          {test.status}
                        </span>
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div>
                          <span className="text-gray-600">Round:</span>
                          <span className="ml-2 font-medium">{test.round}</span>
                        </div>
                        <div>
                          <span className="text-gray-600">Score:</span>
                          <span
    className={`ml-2 font-medium ${test.score >= 70 ? "text-green-600" : "text-red-600"}`}
  >
                            {test.score}%
                          </span>
                        </div>
                      </div>
                    </div>)}
                </div>
              </div>}
          </div>
        </div>
      </main>

      <Footer />
    </div>;
}
export {
  ProfileSettings
};
