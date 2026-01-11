import { useState } from "react";
import { ArrowLeft, Calendar, FileText, BookOpen, LogOut, Upload, X } from "lucide-react";
import { Footer } from "./Footer";
function LeaveRequestForm({ user, onSubmit, onCancel, onLogout, showToast }) {
  const [formData, setFormData] = useState({
    leaveType: "",
    reason: "",
    startDate: "",
    endDate: "",
    description: "",
    course: ""
  });
  const [uploadedFile, setUploadedFile] = useState(null);
  const handleFileUpload = (e) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast("error", "File size must be less than 5MB");
        return;
      }
      setUploadedFile(file);
      showToast("success", "Document uploaded successfully");
    }
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.leaveType) {
      showToast("error", "Please select leave type");
      return;
    }
    const start = new Date(formData.startDate);
    const end = new Date(formData.endDate);
    const duration = Math.ceil((end.getTime() - start.getTime()) / (1e3 * 60 * 60 * 24)) + 1;
    if (duration <= 0) {
      showToast("error", "End date must be after start date");
      return;
    }
    const request = {
      reason: formData.leaveType,
      startDate: formData.startDate,
      endDate: formData.endDate,
      duration: duration,
      course: formData.course,
      description: formData.description || formData.reason || 'Leave request'
    };
    onSubmit(request);
  };
  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };
  return <div className="min-h-screen bg-gray-50 flex flex-col">
      {
    /* Header */
  }
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <button
    onClick={onCancel}
    className="flex items-center text-gray-700 hover:bg-gray-100 px-3 py-2 rounded-lg transition-colors"
  >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back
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
      </header>

      <main className="flex-1 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <div className="mb-6">
            <h1 className="text-2xl mb-2">New Leave Request</h1>
            <p className="text-gray-600">
              Submit your leave request. You'll need to complete a test-based assessment to
              demonstrate learning continuity.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {
    /* Leave Type */
  }
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <FileText className="w-4 h-4 inline mr-2" />
                Leave Type *
              </label>
              <select
    name="leaveType"
    value={formData.leaveType}
    onChange={handleChange}
    required
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  >
                <option value="">Select Leave Type</option>
                <option value="medical">Medical Leave</option>
                <option value="personal">Personal Leave</option>
                <option value="academic">Academic Event</option>
                <option value="emergency">Emergency</option>
                <option value="family">Family Function</option>
                <option value="other">Other</option>
              </select>
            </div>

            {
    /* Reason */
  }
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Reason for Leave *
              </label>
              <input
    type="text"
    name="reason"
    value={formData.reason}
    onChange={handleChange}
    required
    placeholder="e.g., Medical Emergency, Family Wedding, etc."
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
            </div>

            {
    /* Course */
  }
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <BookOpen className="w-4 h-4 inline mr-2" />
                Subject/Course Affected *
              </label>
              <select
    name="course"
    value={formData.course}
    onChange={handleChange}
    required
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  >
                <option value="">Select Course</option>
                <option value="Data Structures & Algorithms">Data Structures & Algorithms</option>
                <option value="Database Management Systems">Database Management Systems</option>
                <option value="Operating Systems">Operating Systems</option>
                <option value="Computer Networks">Computer Networks</option>
                <option value="Software Engineering">Software Engineering</option>
                <option value="Machine Learning">Machine Learning</option>
                <option value="Web Development">Web Development</option>
                <option value="Mobile App Development">Mobile App Development</option>
              </select>
            </div>

            {
    /* Date Range */
  }
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  Start Date *
                </label>
                <input
    type="date"
    name="startDate"
    value={formData.startDate}
    onChange={handleChange}
    required
    min={(/* @__PURE__ */ new Date()).toISOString().split("T")[0]}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  <Calendar className="w-4 h-4 inline mr-2" />
                  End Date *
                </label>
                <input
    type="date"
    name="endDate"
    value={formData.endDate}
    onChange={handleChange}
    required
    min={formData.startDate || (/* @__PURE__ */ new Date()).toISOString().split("T")[0]}
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
              </div>
            </div>

            {
    /* Duration Display */
  }
            {formData.startDate && formData.endDate && <div className="bg-blue-50 border border-blue-200 rounded-lg p-3">
                <p className="text-sm text-blue-900">
                  <strong>Leave Duration:</strong>{" "}
                  {Math.ceil(
    (new Date(formData.endDate).getTime() - new Date(formData.startDate).getTime()) / (1e3 * 60 * 60 * 24)
  ) + 1}{" "}
                  day(s)
                </p>
              </div>}

            {
    /* Description */
  }
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Detailed Description *
              </label>
              <textarea
    name="description"
    value={formData.description}
    onChange={handleChange}
    required
    rows={4}
    placeholder="Provide a detailed explanation for your leave request..."
    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
  />
            </div>

            {
    /* File Upload */
  }
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <Upload className="w-4 h-4 inline mr-2" />
                Supporting Document (Optional)
              </label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                {uploadedFile ? <div className="flex items-center justify-between bg-green-50 border border-green-200 rounded-lg p-3">
                    <div className="flex items-center">
                      <FileText className="w-5 h-5 text-green-600 mr-2" />
                      <span className="text-sm text-green-900">{uploadedFile.name}</span>
                    </div>
                    <button
    type="button"
    onClick={() => setUploadedFile(null)}
    className="text-red-600 hover:text-red-700"
  >
                      <X className="w-5 h-5" />
                    </button>
                  </div> : <div>
                    <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                    <p className="text-sm text-gray-600 mb-2">
                      Click to upload or drag and drop
                    </p>
                    <p className="text-xs text-gray-500">PDF, JPG, PNG up to 5MB</p>
                    <input
    type="file"
    onChange={handleFileUpload}
    accept=".pdf,.jpg,.jpeg,.png"
    className="hidden"
    id="file-upload"
  />
                    <label
    htmlFor="file-upload"
    className="mt-3 inline-block px-4 py-2 bg-white border border-gray-300 rounded-lg cursor-pointer hover:bg-gray-50 transition-colors"
  >
                      Choose File
                    </label>
                  </div>}
              </div>
            </div>

            {
    /* Info Box */
  }
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-900 mb-2">What happens next?</h3>
              <ul className="text-sm text-blue-800 space-y-1 list-disc list-inside">
                <li>Your request will be reviewed by the administrator</li>
                <li>You'll receive a test assessment covering the coursework you'll miss</li>
                <li>The test consists of 3 rounds: MCQ Round 1, MCQ Round 2, and Coding Round</li>
                <li>You must score at least 70% in each round to proceed</li>
                <li>Final approval depends on your test performance and admin evaluation</li>
              </ul>
            </div>

            {
    /* Actions */
  }
            <div className="flex gap-4">
              <button
    type="submit"
    className="flex-1 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
                Submit Leave Request
              </button>
              <button
    type="button"
    onClick={onCancel}
    className="px-8 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
  >
                Cancel
              </button>
            </div>
          </form>
        </div>
      </main>

      <Footer />
    </div>;
}
export {
  LeaveRequestForm
};
