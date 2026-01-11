import { useState, useEffect } from "react";
import {
  LogOut,
  CheckCircle,
  XCircle,
  Clock,
  FileText,
  Search,
  Filter,
  BarChart3,
  BookOpen,
  AlertCircle,
  Award,
  Loader2
} from "lucide-react";
import { adminAPI, questionsAPI } from "../services/api";
import { Footer } from "./Footer";
import { PerformanceAnalytics } from "./PerformanceAnalytics";
import { QuestionBankManager } from "./QuestionBankManager";

function FacultyDashboard({ user, onLogout, showToast }) {
  const [activeTab, setActiveTab] = useState("leave-review");
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [mcqQuestions, setMcqQuestions] = useState([]);
  const [codingQuestions, setCodingQuestions] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [loading, setLoading] = useState(true);

  // Fetch data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const [requestsResponse, mcqResponse, codingResponse] = await Promise.all([
          adminAPI.getLeaveRequests(),
          questionsAPI.getMCQQuestions(),
          questionsAPI.getCodingQuestions()
        ]);
        setLeaveRequests(requestsResponse.data || []);
        setMcqQuestions(mcqResponse.data || []);
        setCodingQuestions(codingResponse.data || []);
      } catch (error) {
        console.error('Error fetching data:', error);
        showToast("error", "Failed to load data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleApproveWithFeedback = async (request, feedback) => {
    try {
      const response = await adminAPI.assignTest(request._id || request.id, feedback);
      setLeaveRequests(leaveRequests.map((r) => 
        (r._id || r.id) === (request._id || request.id) ? response.data : r
      ));
      setSelectedRequest(null);
      showToast("success", `Request approved with feedback`);
    } catch (error) {
      showToast("error", error.message || "Failed to approve request");
    }
  };

  const handleRejectWithFeedback = async (request, feedback) => {
    try {
      const response = await adminAPI.updateLeaveStatus(request._id || request.id, {
        status: "rejected",
        facultyFeedback: feedback,
        adminNotes: "Leave rejected by faculty."
      });
      setLeaveRequests(leaveRequests.map((r) => 
        (r._id || r.id) === (request._id || request.id) ? response.data : r
      ));
      setSelectedRequest(null);
      showToast("info", `Request has been rejected`);
    } catch (error) {
      showToast("error", error.message || "Failed to reject request");
    }
  };

  const handleRequestRetest = async (request) => {
    try {
      const response = await adminAPI.assignTest(request._id || request.id, "Retest opportunity granted. Please prepare and attempt again.");
      setLeaveRequests(leaveRequests.map((r) => 
        (r._id || r.id) === (request._id || request.id) ? response.data : r
      ));
      showToast("success", "Retest opportunity granted");
    } catch (error) {
      showToast("error", error.message || "Failed to grant retest");
    }
  };

  // Question management functions with API integration
  const handleUpdateMCQQuestions = async (updatedQuestions) => {
    // Find the new question (one that's not in current state)
    const newQuestion = updatedQuestions.find(q => 
      !mcqQuestions.some(existing => (existing._id || existing.id) === (q._id || q.id))
    );
    
    if (newQuestion && !newQuestion._id) {
      // This is a create operation
      try {
        const response = await questionsAPI.createMCQQuestion(newQuestion);
        setMcqQuestions([...mcqQuestions, response.data]);
      } catch (error) {
        showToast("error", error.message || "Failed to create question");
      }
    } else {
      // This might be a delete operation
      const deletedQuestion = mcqQuestions.find(q => 
        !updatedQuestions.some(updated => (updated._id || updated.id) === (q._id || q.id))
      );
      
      if (deletedQuestion) {
        try {
          await questionsAPI.deleteMCQQuestion(deletedQuestion._id || deletedQuestion.id);
          setMcqQuestions(updatedQuestions);
        } catch (error) {
          showToast("error", error.message || "Failed to delete question");
        }
      } else {
        setMcqQuestions(updatedQuestions);
      }
    }
  };

  const handleUpdateCodingQuestions = async (updatedQuestions) => {
    // Find the new question (one that's not in current state)
    const newQuestion = updatedQuestions.find(q => 
      !codingQuestions.some(existing => (existing._id || existing.id) === (q._id || q.id))
    );
    
    if (newQuestion && !newQuestion._id) {
      // This is a create operation
      try {
        const response = await questionsAPI.createCodingQuestion(newQuestion);
        setCodingQuestions([...codingQuestions, response.data]);
      } catch (error) {
        showToast("error", error.message || "Failed to create question");
      }
    } else {
      // This might be a delete operation
      const deletedQuestion = codingQuestions.find(q => 
        !updatedQuestions.some(updated => (updated._id || updated.id) === (q._id || q.id))
      );
      
      if (deletedQuestion) {
        try {
          await questionsAPI.deleteCodingQuestion(deletedQuestion._id || deletedQuestion.id);
          setCodingQuestions(updatedQuestions);
        } catch (error) {
          showToast("error", error.message || "Failed to delete question");
        }
      } else {
        setCodingQuestions(updatedQuestions);
      }
    }
  };
  const filteredRequests = leaveRequests.filter((req) => {
    const matchesSearch = req.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || req.studentId.toLowerCase().includes(searchTerm.toLowerCase()) || req.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || req.status === filterStatus;
    return matchesSearch && matchesFilter;
  });
  const stats = {
    pendingApproval: leaveRequests.filter((r) => r.status === "pending").length,
    testRequired: leaveRequests.filter((r) => r.status === "test-required").length,
    approved: leaveRequests.filter((r) => r.status === "approved").length,
    avgScore: Math.round(
      leaveRequests.filter((r) => r.testProgress?.scores.length).flatMap((r) => r.testProgress.scores).reduce((a, b, i, arr) => a + b / arr.length, 0)
    )
  };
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

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
      </div>
    );
  }

  return <div className="min-h-screen bg-gray-50 flex flex-col">
      {
    /* Header */
  }
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl">Faculty Dashboard</h1>
              <p className="text-sm text-gray-600">
                {user.name} • {user.department || "Faculty"}
              </p>
            </div>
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

      {
    /* Tab Navigation */
  }
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-1">
            <button
    onClick={() => setActiveTab("leave-review")}
    className={`px-6 py-3 font-medium transition-colors relative ${activeTab === "leave-review" ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"}`}
  >
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4" />
                Leave Review
              </div>
              {activeTab === "leave-review" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
            </button>
            <button
    onClick={() => setActiveTab("analytics")}
    className={`px-6 py-3 font-medium transition-colors relative ${activeTab === "analytics" ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"}`}
  >
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4" />
                Analytics
              </div>
              {activeTab === "analytics" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
            </button>
            <button
    onClick={() => setActiveTab("question-bank")}
    className={`px-6 py-3 font-medium transition-colors relative ${activeTab === "question-bank" ? "text-indigo-600" : "text-gray-600 hover:text-gray-900"}`}
  >
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4" />
                Question Bank
              </div>
              {activeTab === "question-bank" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-indigo-600" />}
            </button>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {
    /* Stats Cards */
  }
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Pending Approval</span>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl text-yellow-600">{stats.pendingApproval}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Test Required</span>
              <AlertCircle className="w-5 h-5 text-blue-500" />
            </div>
            <div className="text-3xl text-blue-600">{stats.testRequired}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Approved</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl text-green-600">{stats.approved}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600 text-sm">Avg Test Score</span>
              <Award className="w-5 h-5 text-indigo-500" />
            </div>
            <div className="text-3xl text-indigo-600">{stats.avgScore}%</div>
          </div>
        </div>

        {
    /* Content based on active tab */
  }
        {activeTab === "leave-review" && <>
            {
    /* Search and Filter */
  }
            <div className="mb-6 flex gap-4">
              <div className="flex-1 relative">
                <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <input
    type="text"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    placeholder="Search by student name, ID, or course..."
    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
              </div>
              <div className="relative">
                <Filter className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
                <select
    value={filterStatus}
    onChange={(e) => setFilterStatus(e.target.value)}
    className="pl-10 pr-8 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent appearance-none bg-white"
  >
                  <option value="all">All Status</option>
                  <option value="pending">Pending</option>
                  <option value="test-required">Test Required</option>
                  <option value="approved">Approved</option>
                  <option value="rejected">Rejected</option>
                </select>
              </div>
            </div>

            {
    /* Leave Requests */
  }
            <div className="bg-white rounded-xl shadow-sm border border-gray-200">
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-xl">Leave Requests</h2>
              </div>

              <div className="divide-y divide-gray-200">
                {filteredRequests.length === 0 ? <div className="px-6 py-12 text-center text-gray-500">
                    <FileText className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p>No leave requests found.</p>
                  </div> : filteredRequests.map((request) => <div key={request.id} className="px-6 py-4 hover:bg-gray-50 transition-colors">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <h3 className="font-semibold">{request.studentName}</h3>
                            <span className="text-sm text-gray-600">({request.studentId})</span>
                            <span
    className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusBadge(
      request.status
    )}`}
  >
                              {request.status.replace("-", " ")}
                            </span>
                          </div>

                          <div className="grid grid-cols-2 gap-4 text-sm text-gray-600 mb-3">
                            <div>
                              <span className="font-medium">Course:</span> {request.course}
                            </div>
                            <div>
                              <span className="font-medium">Reason:</span> {request.reason}
                            </div>
                            <div>
                              <span className="font-medium">Duration:</span> {request.duration} days ({request.startDate} to {request.endDate})
                            </div>
                            <div>
                              <span className="font-medium">Submitted:</span> {request.submittedDate}
                            </div>
                          </div>

                          <p className="text-sm text-gray-700 mb-3">{request.description}</p>

                          {request.testProgress && request.testProgress.scores.length > 0 && <div className="bg-gray-50 rounded-lg p-3 mb-3">
                              <div className="flex items-center justify-between text-sm mb-2">
                                <span className="font-medium">Test Performance</span>
                                <span className="text-gray-600">
                                  Round {request.testProgress.currentRound} of {request.testProgress.totalRounds}
                                </span>
                              </div>
                              <div className="flex gap-3">
                                {request.testProgress.scores.map((score, idx) => <div key={idx} className="bg-white rounded px-3 py-2 text-center">
                                    <div className="text-xs text-gray-600">Round {idx + 1}</div>
                                    <div
    className={`text-lg font-semibold ${score >= 70 ? "text-green-600" : "text-red-600"}`}
  >
                                      {score}%
                                    </div>
                                  </div>)}
                              </div>
                            </div>}

                          {request.facultyFeedback && <div className="bg-blue-50 border border-blue-200 rounded-lg p-3 mb-3">
                              <p className="text-sm text-blue-900">
                                <strong>Faculty Feedback:</strong> {request.facultyFeedback}
                              </p>
                            </div>}
                        </div>

                        <div className="ml-4 flex flex-col gap-2">
                          {request.status === "pending" && <>
                              <button
    onClick={() => {
      const feedback = prompt("Enter feedback for approval:");
      if (feedback) handleApproveWithFeedback(request, feedback);
    }}
    className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm"
  >
                                Approve
                              </button>
                              <button
    onClick={() => {
      const feedback = prompt("Enter reason for rejection:");
      if (feedback) handleRejectWithFeedback(request, feedback);
    }}
    className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors text-sm"
  >
                                Reject
                              </button>
                            </>}
                          {(request.status === "rejected" || request.testProgress && request.testProgress.scores.some((s) => s < 70)) && <button
    onClick={() => handleRequestRetest(request)}
    className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
  >
                              Grant Retest
                            </button>}
                          <button
    onClick={() => setSelectedRequest(request)}
    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors text-sm"
  >
                            View Details
                          </button>
                        </div>
                      </div>
                    </div>)}
              </div>
            </div>
          </>}

        {activeTab === "analytics" && <PerformanceAnalytics leaveRequests={leaveRequests} />}

        {activeTab === "question-bank" && <QuestionBankManager
    mcqQuestions={mcqQuestions}
    codingQuestions={codingQuestions}
    onUpdateMCQ={handleUpdateMCQQuestions}
    onUpdateCoding={handleUpdateCodingQuestions}
    showToast={showToast}
    facultyName={user.name}
  />}
      </main>

      <Footer />

      {
    /* Detail Modal */
  }
      {selectedRequest && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h2 className="text-2xl mb-2">Request Details</h2>
                <p className="text-gray-600">{selectedRequest.id}</p>
              </div>
              <button
    onClick={() => setSelectedRequest(null)}
    className="text-gray-400 hover:text-gray-600"
  >
                <XCircle className="w-6 h-6" />
              </button>
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium text-gray-500">Student Name</label>
                  <p className="mt-1">{selectedRequest.studentName}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Student ID</label>
                  <p className="mt-1">{selectedRequest.studentId}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Course</label>
                  <p className="mt-1">{selectedRequest.course}</p>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-500">Duration</label>
                  <p className="mt-1">{selectedRequest.duration} days</p>
                </div>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Reason</label>
                <p className="mt-1">{selectedRequest.reason}</p>
              </div>

              <div>
                <label className="text-sm font-medium text-gray-500">Description</label>
                <p className="mt-1 text-gray-700">{selectedRequest.description}</p>
              </div>

              {selectedRequest.testProgress && selectedRequest.testProgress.scores.length > 0 && <div>
                  <label className="text-sm font-medium text-gray-500 mb-3 block">
                    Test Performance
                  </label>
                  <div className="grid grid-cols-3 gap-4">
                    {selectedRequest.testProgress.scores.map((score, idx) => <div key={idx} className="bg-gray-50 rounded-lg p-4 text-center">
                        <div className="text-sm text-gray-600 mb-1">Round {idx + 1}</div>
                        <div
    className={`text-2xl ${score >= 70 ? "text-green-600" : "text-red-600"}`}
  >
                          {score}%
                        </div>
                      </div>)}
                  </div>
                </div>}

              {selectedRequest.facultyFeedback && <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <label className="text-sm font-medium text-blue-900">Faculty Feedback</label>
                  <p className="mt-1 text-blue-800">{selectedRequest.facultyFeedback}</p>
                </div>}

              {selectedRequest.adminNotes && <div className="bg-gray-50 border border-gray-200 rounded-lg p-4">
                  <label className="text-sm font-medium text-gray-900">Admin Notes</label>
                  <p className="mt-1 text-gray-700">{selectedRequest.adminNotes}</p>
                </div>}
            </div>
          </div>
        </div>}
    </div>;
}
export {
  FacultyDashboard
};
