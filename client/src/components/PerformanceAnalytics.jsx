import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { TrendingUp, Users, Award } from "lucide-react";
function PerformanceAnalytics({ leaveRequests }) {
  const statusData = [
    { name: "Pending", value: leaveRequests.filter((r) => r.status === "pending").length, color: "#FCD34D" },
    { name: "Test Required", value: leaveRequests.filter((r) => r.status === "test-required").length, color: "#60A5FA" },
    { name: "Approved", value: leaveRequests.filter((r) => r.status === "approved").length, color: "#34D399" },
    { name: "Rejected", value: leaveRequests.filter((r) => r.status === "rejected").length, color: "#F87171" }
  ];
  const performanceTrend = [
    { month: "Sep", avgScore: 72, approvalRate: 65 },
    { month: "Oct", avgScore: 75, approvalRate: 70 },
    { month: "Nov", avgScore: 78, approvalRate: 72 },
    { month: "Dec", avgScore: 80, approvalRate: 75 },
    { month: "Jan", avgScore: 82, approvalRate: 78 }
  ];
  const allScores = leaveRequests.filter((r) => r.testProgress?.scores.length).flatMap((r) => r.testProgress.scores);
  const scoreDistribution = [
    { range: "0-50", count: allScores.filter((s) => s < 50).length },
    { range: "50-60", count: allScores.filter((s) => s >= 50 && s < 60).length },
    { range: "60-70", count: allScores.filter((s) => s >= 60 && s < 70).length },
    { range: "70-80", count: allScores.filter((s) => s >= 70 && s < 80).length },
    { range: "80-90", count: allScores.filter((s) => s >= 80 && s < 90).length },
    { range: "90-100", count: allScores.filter((s) => s >= 90).length }
  ];
  const coursePerformance = Object.entries(
    leaveRequests.reduce((acc, req) => {
      if (!acc[req.course]) {
        acc[req.course] = { total: 0, approved: 0, avgScore: 0, scoreCount: 0 };
      }
      acc[req.course].total++;
      if (req.status === "approved") acc[req.course].approved++;
      if (req.testProgress?.scores.length) {
        const avg = req.testProgress.scores.reduce((a, b) => a + b, 0) / req.testProgress.scores.length;
        acc[req.course].avgScore += avg;
        acc[req.course].scoreCount++;
      }
      return acc;
    }, {})
  ).map(([course, data]) => ({
    course: course.length > 20 ? course.substring(0, 20) + "..." : course,
    approvalRate: Math.round(data.approved / data.total * 100),
    avgScore: data.scoreCount > 0 ? Math.round(data.avgScore / data.scoreCount) : 0
  }));
  const totalRequests = leaveRequests.length;
  const approvedRequests = leaveRequests.filter((r) => r.status === "approved").length;
  const approvalRate = totalRequests > 0 ? Math.round(approvedRequests / totalRequests * 100) : 0;
  const avgScore = allScores.length > 0 ? Math.round(allScores.reduce((a, b) => a + b, 0) / allScores.length) : 0;
  const studentsWithTests = leaveRequests.filter((r) => r.testProgress?.scores.length).length;
  return <div className="space-y-6">
      {
    /* Key Metrics */
  }
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-blue-100 text-sm">Total Requests</span>
            <Users className="w-5 h-5 text-blue-200" />
          </div>
          <div className="text-3xl font-bold">{totalRequests}</div>
          <div className="text-xs text-blue-100 mt-1">All time</div>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-green-100 text-sm">Approval Rate</span>
            <TrendingUp className="w-5 h-5 text-green-200" />
          </div>
          <div className="text-3xl font-bold">{approvalRate}%</div>
          <div className="text-xs text-green-100 mt-1">
            {approvedRequests} of {totalRequests} approved
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-purple-100 text-sm">Avg Test Score</span>
            <Award className="w-5 h-5 text-purple-200" />
          </div>
          <div className="text-3xl font-bold">{avgScore}%</div>
          <div className="text-xs text-purple-100 mt-1">{allScores.length} tests taken</div>
        </div>

        <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white">
          <div className="flex items-center justify-between mb-2">
            <span className="text-orange-100 text-sm">Students Tested</span>
            <Users className="w-5 h-5 text-orange-200" />
          </div>
          <div className="text-3xl font-bold">{studentsWithTests}</div>
          <div className="text-xs text-orange-100 mt-1">Completed assessments</div>
        </div>
      </div>

      {
    /* Charts Grid */
  }
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {
    /* Status Distribution */
  }
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4">Request Status Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
    data={statusData}
    cx="50%"
    cy="50%"
    labelLine={false}
    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
    outerRadius={100}
    fill="#8884d8"
    dataKey="value"
  >
                {statusData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />)}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        {
    /* Performance Trend */
  }
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Trend (Last 5 Months)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={performanceTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="month" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="avgScore" stroke="#8b5cf6" strokeWidth={2} name="Avg Score" />
              <Line type="monotone" dataKey="approvalRate" stroke="#10b981" strokeWidth={2} name="Approval Rate" />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {
    /* Score Distribution */
  }
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4">Score Distribution</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={scoreDistribution}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="range" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="count" fill="#6366f1" name="Number of Tests" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {
    /* Course-wise Performance */
  }
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
          <h3 className="text-lg font-semibold mb-4">Course-wise Performance</h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={coursePerformance} layout="horizontal">
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis type="number" stroke="#6b7280" />
              <YAxis type="category" dataKey="course" stroke="#6b7280" width={150} />
              <Tooltip />
              <Legend />
              <Bar dataKey="approvalRate" fill="#10b981" name="Approval Rate %" />
              <Bar dataKey="avgScore" fill="#3b82f6" name="Avg Score %" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {
    /* Student Performance Table */
  }
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Top Performing Students</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Student ID</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Course</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Tests Taken</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Avg Score</th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {leaveRequests.filter((r) => r.testProgress?.scores.length).sort((a, b) => {
    const avgA = a.testProgress.scores.reduce((x, y) => x + y, 0) / a.testProgress.scores.length;
    const avgB = b.testProgress.scores.reduce((x, y) => x + y, 0) / b.testProgress.scores.length;
    return avgB - avgA;
  }).slice(0, 10).map((request) => {
    const avgScore2 = Math.round(
      request.testProgress.scores.reduce((a, b) => a + b, 0) / request.testProgress.scores.length
    );
    return <tr key={request.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="font-medium text-gray-900">{request.studentName}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {request.studentId}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900">{request.course}</td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                        {request.testProgress.scores.length}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
      className={`inline-flex px-2 py-1 text-sm font-semibold rounded ${avgScore2 >= 80 ? "bg-green-100 text-green-800" : avgScore2 >= 70 ? "bg-blue-100 text-blue-800" : "bg-red-100 text-red-800"}`}
    >
                          {avgScore2}%
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
      className={`inline-flex px-2 py-1 text-xs font-semibold rounded-full ${request.status === "approved" ? "bg-green-100 text-green-800" : request.status === "rejected" ? "bg-red-100 text-red-800" : "bg-yellow-100 text-yellow-800"}`}
    >
                          {request.status}
                        </span>
                      </td>
                    </tr>;
  })}
            </tbody>
          </table>
        </div>
      </div>
    </div>;
}
export {
  PerformanceAnalytics
};
