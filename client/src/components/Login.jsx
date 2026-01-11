import { useState } from "react";
import { GraduationCap, ShieldCheck, Eye, EyeOff, ArrowLeft, CheckCircle, Shield, Lock, Users, Loader2 } from "lucide-react";
import { authAPI } from "../services/api";

function Login({ onLogin, showToast }) {
  const [pageView, setPageView] = useState("login");
  const [selectedRole, setSelectedRole] = useState("student");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginData, setLoginData] = useState({ email: "", password: "" });
  const [registerData, setRegisterData] = useState({
    name: "",
    rollNo: "",
    email: "",
    password: "",
    department: "",
    semester: ""
  });
  const [forgotEmail, setForgotEmail] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    if (!loginData.email || !loginData.password) {
      showToast("error", "Please enter both email and password");
      return;
    }
    if (loginData.password.length < 6) {
      showToast("error", "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      // Determine if input is email or roll number
      const isEmail = loginData.email.includes('@');
      const credentials = {
        password: loginData.password,
        ...(isEmail ? { email: loginData.email } : { rollNo: loginData.email })
      };

      const response = await authAPI.login(credentials);
      onLogin(response.user);
    } catch (error) {
      showToast("error", error.message || "Login failed. Please check your credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    if (Object.values(registerData).some((val) => !val)) {
      showToast("error", "Please fill in all fields");
      return;
    }
    if (registerData.password.length < 6) {
      showToast("error", "Password must be at least 6 characters");
      return;
    }

    setIsLoading(true);
    try {
      const response = await authAPI.register({
        name: registerData.name,
        rollNo: registerData.rollNo,
        email: registerData.email,
        password: registerData.password,
        department: registerData.department,
        semester: parseInt(registerData.semester)
      });
      showToast("success", "Registration successful!");
      onLogin(response.user);
    } catch (error) {
      showToast("error", error.message || "Registration failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleForgotPassword = async (e) => {
    e.preventDefault();
    if (!forgotEmail) {
      showToast("error", "Please enter your email address");
      return;
    }

    setIsLoading(true);
    try {
      await authAPI.forgotPassword(forgotEmail);
      showToast("success", "Password reset link sent to your email");
      setPageView("login");
    } catch (error) {
      showToast("error", error.message || "Failed to send reset link");
    } finally {
      setIsLoading(false);
    }
  };

  if (pageView === "register") {
    return <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left Panel - Branding */}
        <div className="lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white p-8 lg:p-16 flex flex-col justify-between">
          <div>
            <button
              onClick={() => setPageView("login")}
              className="flex items-center text-white/90 hover:text-white mb-8"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Login
            </button>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mr-4">
                  <GraduationCap className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">LeaveMS</h1>
                  <p className="text-indigo-100">Student Registration</p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex items-start">
                <CheckCircle className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Test-Based Approval</h3>
                  <p className="text-indigo-100 text-sm">Complete assessments to demonstrate learning continuity</p>
                </div>
              </div>
              <div className="flex items-start">
                <Shield className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Secure & Monitored</h3>
                  <p className="text-indigo-100 text-sm">Anti-cheating measures ensure fair evaluation</p>
                </div>
              </div>
              <div className="flex items-start">
                <Lock className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold mb-1">Academic Excellence</h3>
                  <p className="text-indigo-100 text-sm">Maintain high standards while managing leave requests</p>
                </div>
              </div>
            </div>
          </div>

          <div className="text-sm text-indigo-200">
            &copy; 2026 University Leave Management System
          </div>
        </div>

        {/* Right Panel - Registration Form */}
        <div className="lg:w-1/2 bg-white p-8 lg:p-16 overflow-y-auto">
          <div className="max-w-md mx-auto">
            <h2 className="text-3xl mb-2">Create Account</h2>
            <p className="text-gray-600 mb-8">Join the leave management system</p>

            <form onSubmit={handleRegister} className="space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    value={registerData.name}
                    onChange={(e) => setRegisterData({ ...registerData, name: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="John Doe"
                    required
                    disabled={isLoading}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Roll Number *
                  </label>
                  <input
                    type="text"
                    value={registerData.rollNo}
                    onChange={(e) => setRegisterData({ ...registerData, rollNo: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="CS2024001"
                    required
                    disabled={isLoading}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  value={registerData.email}
                  onChange={(e) => setRegisterData({ ...registerData, email: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="student@university.edu"
                  required
                  disabled={isLoading}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Department *
                  </label>
                  <select
                    value={registerData.department}
                    onChange={(e) => setRegisterData({ ...registerData, department: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                    disabled={isLoading}
                  >
                    <option value="">Select</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="Electronics">Electronics</option>
                    <option value="Mechanical">Mechanical</option>
                    <option value="Civil">Civil</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Semester *
                  </label>
                  <select
                    value={registerData.semester}
                    onChange={(e) => setRegisterData({ ...registerData, semester: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    required
                    disabled={isLoading}
                  >
                    <option value="">Select</option>
                    {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                      <option key={sem} value={sem}>
                        Semester {sem}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password *</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={registerData.password}
                    onChange={(e) => setRegisterData({ ...registerData, password: e.target.value })}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                    placeholder="••••••••"
                    required
                    disabled={isLoading}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Creating Account...
                  </>
                ) : (
                  "Create Account"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>;
  }

  if (pageView === "forgot") {
    return <div className="min-h-screen flex flex-col lg:flex-row">
        {/* Left Panel - Branding */}
        <div className="lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white p-8 lg:p-16 flex flex-col justify-between">
          <div>
            <button
              onClick={() => setPageView("login")}
              className="flex items-center text-white/90 hover:text-white mb-8"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to Login
            </button>
            
            <div className="mb-12">
              <div className="flex items-center mb-6">
                <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mr-4">
                  <ShieldCheck className="w-8 h-8" />
                </div>
                <div>
                  <h1 className="text-3xl font-bold">Reset Password</h1>
                  <p className="text-indigo-100">Secure account recovery</p>
                </div>
              </div>
            </div>

            <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-6">
              <h3 className="font-semibold mb-3">How it works:</h3>
              <ol className="space-y-3 text-indigo-100 text-sm">
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">1</span>
                  <span>Enter your registered email address</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">2</span>
                  <span>Check your inbox for reset link</span>
                </li>
                <li className="flex items-start">
                  <span className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center mr-3 flex-shrink-0">3</span>
                  <span>Create a new secure password</span>
                </li>
              </ol>
            </div>
          </div>

          <div className="text-sm text-indigo-200">
            &copy; 2026 University Leave Management System
          </div>
        </div>

        {/* Right Panel - Forgot Password Form */}
        <div className="lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center">
          <div className="max-w-md w-full">
            <h2 className="text-3xl mb-2">Forgot Password?</h2>
            <p className="text-gray-600 mb-8">Enter your email to receive a reset link</p>

            <form onSubmit={handleForgotPassword} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email Address
                </label>
                <input
                  type="email"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="your.email@university.edu"
                  required
                  disabled={isLoading}
                />
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Sending...
                  </>
                ) : (
                  "Send Reset Link"
                )}
              </button>
            </form>
          </div>
        </div>
      </div>;
  }

  return <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Left Panel - Branding & Info */}
      <div className="lg:w-1/2 bg-gradient-to-br from-indigo-600 via-purple-600 to-indigo-800 text-white p-8 lg:p-16 flex flex-col justify-between">
        <div>
          <div className="mb-12">
            <div className="flex items-center mb-6">
              <div className="w-16 h-16 bg-white/20 backdrop-blur-lg rounded-2xl flex items-center justify-center mr-4">
                <GraduationCap className="w-8 h-8" />
              </div>
              <div>
                <h1 className="text-3xl font-bold">LeaveMS</h1>
                <p className="text-indigo-100">Leave Management System</p>
              </div>
            </div>
            <h2 className="text-4xl lg:text-5xl font-bold mb-4 leading-tight">
              Advanced Test-Based Leave Approval
            </h2>
            <p className="text-xl text-indigo-100">
              Ensuring learning continuity through academic evaluation
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-start">
              <CheckCircle className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Multi-Round Testing</h3>
                <p className="text-indigo-100 text-sm">MCQ and coding assessments to validate understanding</p>
              </div>
            </div>
            <div className="flex items-start">
              <Shield className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Anti-Cheating Measures</h3>
                <p className="text-indigo-100 text-sm">Comprehensive monitoring for test integrity</p>
              </div>
            </div>
            <div className="flex items-start">
              <Lock className="w-6 h-6 mr-4 flex-shrink-0 mt-1" />
              <div>
                <h3 className="font-semibold mb-1">Transparent Process</h3>
                <p className="text-indigo-100 text-sm">Real-time feedback and performance tracking</p>
              </div>
            </div>
          </div>
        </div>

        <div className="text-sm text-indigo-200">
          &copy; 2026 University Leave Management System. All rights reserved.
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="lg:w-1/2 bg-white p-8 lg:p-16 flex items-center justify-center overflow-y-auto">
        <div className="max-w-md w-full">
          <h2 className="text-3xl mb-2">Welcome Back</h2>
          <p className="text-gray-600 mb-8">Sign in to your account to continue</p>

          {/* Role Selection - Visual only, login determines actual role */}
          <div className="grid grid-cols-3 gap-3 mb-8">
            <button
              onClick={() => setSelectedRole("student")}
              className={`p-4 rounded-xl border-2 transition-all ${selectedRole === "student" ? "border-indigo-600 bg-indigo-50" : "border-gray-200 hover:border-indigo-300"}`}
            >
              <GraduationCap className={`w-8 h-8 mx-auto mb-2 ${selectedRole === "student" ? "text-indigo-600" : "text-gray-400"}`} />
              <div className="text-sm font-medium">Student</div>
            </button>

            <button
              onClick={() => setSelectedRole("faculty")}
              className={`p-4 rounded-xl border-2 transition-all ${selectedRole === "faculty" ? "border-indigo-600 bg-indigo-50" : "border-gray-200 hover:border-indigo-300"}`}
            >
              <Users className={`w-8 h-8 mx-auto mb-2 ${selectedRole === "faculty" ? "text-indigo-600" : "text-gray-400"}`} />
              <div className="text-sm font-medium">Faculty</div>
            </button>

            <button
              onClick={() => setSelectedRole("admin")}
              className={`p-4 rounded-xl border-2 transition-all ${selectedRole === "admin" ? "border-indigo-600 bg-indigo-50" : "border-gray-200 hover:border-indigo-300"}`}
            >
              <ShieldCheck className={`w-8 h-8 mx-auto mb-2 ${selectedRole === "admin" ? "text-indigo-600" : "text-gray-400"}`} />
              <div className="text-sm font-medium">Admin</div>
            </button>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Email / Roll Number
              </label>
              <input
                type="text"
                value={loginData.email}
                onChange={(e) => setLoginData({ ...loginData, email: e.target.value })}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                placeholder="Enter your email or roll number"
                disabled={isLoading}
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  value={loginData.password}
                  onChange={(e) => setLoginData({ ...loginData, password: e.target.value })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  placeholder="Enter your password"
                  disabled={isLoading}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center">
                <input type="checkbox" className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500" />
                <span className="ml-2 text-sm text-gray-600">Remember me</span>
              </label>
              <button
                type="button"
                onClick={() => setPageView("forgot")}
                className="text-sm text-indigo-600 hover:text-indigo-700"
              >
                Forgot Password?
              </button>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              {isLoading ? (
                <>
                  <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                  Signing In...
                </>
              ) : (
                `Sign In`
              )}
            </button>
          </form>

          {selectedRole === "student" && (
            <div className="mt-6 text-center">
              <span className="text-gray-600">Don't have an account? </span>
              <button
                onClick={() => setPageView("register")}
                className="text-indigo-600 hover:text-indigo-700 font-medium"
              >
                Register Now
              </button>
            </div>
          )}

          <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
            <p className="text-sm text-gray-700">
              <strong>Test Accounts:</strong><br />
              Admin: admin@example.com / admin123<br />
              Faculty: faculty@example.com / faculty123<br />
              Student: john@example.com / student123
            </p>
          </div>
        </div>
      </div>
    </div>;
}

export { Login };
