import { useState, useEffect } from "react";
import { LogOut, CheckCircle, XCircle, Clock, FileText, Search, Filter, Loader2 } from "lucide-react";
import { adminAPI } from "../services/api";
import { Footer } from "./Footer";

function AdminDashboard({ user, onLogout, showToast }) {
  const [leaveRequests, setLeaveRequests] = useState([]);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterStatus, setFilterStatus] = useState("all");
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 5;

  // Fetch leave requests on mount
  useEffect(() => {
    const fetchRequests = async () => {
      try {
        const response = await adminAPI.getLeaveRequests();
        setLeaveRequests(response.data || []);
      } catch (error) {
        console.error('Error fetching leave requests:', error);
        showToast("error", "Failed to load leave requests");
      } finally {
        setLoading(false);
      }
    };

    fetchRequests();
  }, []);

  const handleApprove = async (request) => {
    try {
      const response = await adminAPI.assignTest(request._id || request.id);
      setLeaveRequests(leaveRequests.map((r) => 
        (r._id || r.id) === (request._id || request.id) ? response.data : r
      ));
      setSelectedRequest(null);
      showToast("success", `Request approved and test assigned`);
    } catch (error) {
      showToast("error", error.message || "Failed to approve request");
    }
  };

  const handleReject = async (request) => {
    try {
      const response = await adminAPI.updateLeaveStatus(request._id || request.id, {
        status: "rejected",
        adminNotes: "Leave request rejected by administrator."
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
  const filteredRequests = leaveRequests.filter((req) => {
    const matchesSearch = req.studentName.toLowerCase().includes(searchTerm.toLowerCase()) || req.studentId.toLowerCase().includes(searchTerm.toLowerCase()) || req.course.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === "all" || req.status === filterStatus;
    return matchesSearch && matchesFilter;
  });
  const totalPages = Math.ceil(filteredRequests.length / itemsPerPage);
  const paginatedRequests = filteredRequests.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );
  const stats = {
    total: leaveRequests.length,
    pending: leaveRequests.filter((r) => r.status === "pending").length,
    approved: leaveRequests.filter((r) => r.status === "approved").length,
    rejected: leaveRequests.filter((r) => r.status === "rejected").length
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
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl">Admin Dashboard</h1>
              <p className="text-sm text-gray-600">{user.name} • Administrator</p>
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

      <main className="flex-1 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {
    /* Stats */
  }
        <div className="grid grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Total Requests</span>
              <FileText className="w-5 h-5 text-gray-400" />
            </div>
            <div className="text-3xl">{stats.total}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Pending</span>
              <Clock className="w-5 h-5 text-yellow-500" />
            </div>
            <div className="text-3xl text-yellow-600">{stats.pending}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Approved</span>
              <CheckCircle className="w-5 h-5 text-green-500" />
            </div>
            <div className="text-3xl text-green-600">{stats.approved}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-gray-600">Rejected</span>
              <XCircle className="w-5 h-5 text-red-500" />
            </div>
            <div className="text-3xl text-red-600">{stats.rejected}</div>
          </div>
        </div>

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
    /* Requests Table */
  }
        <div className="bg-white rounded-xl shadow-sm border border-gray-200">
          <div className="px-6 py-4 border-b border-gray-200">
            <h2 className="text-xl">Leave Requests</h2>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Student
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Course
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Duration
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Test Progress
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {paginatedRequests.map((request) => <tr key={request.id} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div>
                        <div className="font-medium text-gray-900">{request.studentName}</div>
                        <div className="text-sm text-gray-500">{request.studentId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="text-sm text-gray-900">{request.course}</div>
                      <div className="text-sm text-gray-500">{request.reason}</div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-gray-900">{request.duration} days</div>
                      <div className="text-sm text-gray-500">
                        {request.startDate} to {request.endDate}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span
    className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${getStatusBadge(
      request.status
    )}`}
  >
                        {request.status.replace("-", " ")}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {request.testProgress ? <div>
                          <div className="text-sm text-gray-900">
                            Round {request.testProgress.currentRound}/{request.testProgress.totalRounds}
                          </div>
                          {request.testProgress.scores.length > 0 && <div className="text-sm text-gray-500">
                              Avg: {Math.round(
    request.testProgress.scores.reduce((a, b) => a + b, 0) / request.testProgress.scores.length
  )}%
                            </div>}
                        </div> : <span className="text-sm text-gray-400">Not started</span>}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      {request.status === "pending" ? <div className="flex gap-2">
                          <button
    onClick={() => handleApprove(request)}
    className="text-green-600 hover:text-green-700"
  >
                            Approve
                          </button>
                          <button
    onClick={() => handleReject(request)}
    className="text-red-600 hover:text-red-700"
  >
                            Reject
                          </button>
                        </div> : <button
    onClick={() => setSelectedRequest(request)}
    className="text-indigo-600 hover:text-indigo-700"
  >
                          View Details
                        </button>}
                    </td>
                  </tr>)}
              </tbody>
            </table>
          </div>

          {
    /* Pagination */
  }
          {totalPages > 1 && <div className="px-6 py-4 border-t border-gray-200 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
                {Math.min(currentPage * itemsPerPage, filteredRequests.length)} of{" "}
                {filteredRequests.length} results
              </div>
              <div className="flex gap-2">
                <button
    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
    disabled={currentPage === 1}
    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
  >
                  Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => <button
    key={page}
    onClick={() => setCurrentPage(page)}
    className={`px-4 py-2 border rounded-lg ${page === currentPage ? "bg-indigo-600 text-white border-indigo-600" : "border-gray-300 hover:bg-gray-50"}`}
  >
                    {page}
                  </button>)}
                <button
    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
    disabled={currentPage === totalPages}
    className="px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
  >
                  Next
                </button>
              </div>
            </div>}
        </div>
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

              {selectedRequest.adminNotes && <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                  <label className="text-sm font-medium text-blue-900">Admin Notes</label>
                  <p className="mt-1 text-blue-800">{selectedRequest.adminNotes}</p>
                </div>}
            </div>
          </div>
        </div>}
    </div>;
}
export {
  AdminDashboard
};
