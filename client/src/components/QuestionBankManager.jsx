import { useState } from "react";
import { Plus, Trash2, Search, BookOpen, Code, Save, X } from "lucide-react";
function QuestionBankManager({
  mcqQuestions,
  codingQuestions,
  onUpdateMCQ,
  onUpdateCoding,
  showToast,
  facultyName
}) {
  const [activeType, setActiveType] = useState("mcq");
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [filterDifficulty, setFilterDifficulty] = useState("all");
  const [filterCourse, setFilterCourse] = useState("all");
  const [mcqForm, setMcqForm] = useState({
    question: "",
    options: ["", "", "", ""],
    correctAnswer: 0,
    difficulty: "medium",
    topic: "",
    course: ""
  });
  const [codingForm, setCodingForm] = useState({
    title: "",
    description: "",
    difficulty: "medium",
    course: "",
    testCases: [{ input: "", output: "" }],
    starterCode: ""
  });
  const courses = Array.from(
    /* @__PURE__ */ new Set([...mcqQuestions.map((q) => q.course), ...codingQuestions.map((q) => q.course)])
  );
  const handleCreateMCQ = () => {
    if (!mcqForm.question || !mcqForm.topic || !mcqForm.course) {
      showToast("error", "Please fill all required fields");
      return;
    }
    const newQuestion = {
      id: `MCQ${Date.now()}`,
      question: mcqForm.question,
      options: mcqForm.options,
      correctAnswer: mcqForm.correctAnswer,
      difficulty: mcqForm.difficulty,
      topic: mcqForm.topic,
      course: mcqForm.course,
      createdBy: facultyName,
      createdDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
    onUpdateMCQ([...mcqQuestions, newQuestion]);
    showToast("success", "MCQ question created successfully");
    resetForms();
  };
  const handleCreateCoding = () => {
    if (!codingForm.title || !codingForm.description || !codingForm.course) {
      showToast("error", "Please fill all required fields");
      return;
    }
    const newQuestion = {
      id: `CODE${Date.now()}`,
      title: codingForm.title,
      description: codingForm.description,
      difficulty: codingForm.difficulty,
      course: codingForm.course,
      testCases: codingForm.testCases,
      starterCode: codingForm.starterCode || "",
      createdBy: facultyName,
      createdDate: (/* @__PURE__ */ new Date()).toISOString().split("T")[0]
    };
    onUpdateCoding([...codingQuestions, newQuestion]);
    showToast("success", "Coding question created successfully");
    resetForms();
  };
  const handleDeleteMCQ = (id) => {
    if (confirm("Are you sure you want to delete this question?")) {
      onUpdateMCQ(mcqQuestions.filter((q) => q.id !== id));
      showToast("info", "Question deleted");
    }
  };
  const handleDeleteCoding = (id) => {
    if (confirm("Are you sure you want to delete this question?")) {
      onUpdateCoding(codingQuestions.filter((q) => q.id !== id));
      showToast("info", "Question deleted");
    }
  };
  const resetForms = () => {
    setShowCreateForm(false);
    setEditingQuestion(null);
    setMcqForm({
      question: "",
      options: ["", "", "", ""],
      correctAnswer: 0,
      difficulty: "medium",
      topic: "",
      course: ""
    });
    setCodingForm({
      title: "",
      description: "",
      difficulty: "medium",
      course: "",
      testCases: [{ input: "", output: "" }],
      starterCode: ""
    });
  };
  const filteredMCQs = mcqQuestions.filter((q) => {
    const matchesSearch = q.question.toLowerCase().includes(searchTerm.toLowerCase()) || q.topic.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filterDifficulty === "all" || q.difficulty === filterDifficulty;
    const matchesCourse = filterCourse === "all" || q.course === filterCourse;
    return matchesSearch && matchesDifficulty && matchesCourse;
  });
  const filteredCoding = codingQuestions.filter((q) => {
    const matchesSearch = q.title.toLowerCase().includes(searchTerm.toLowerCase()) || q.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDifficulty = filterDifficulty === "all" || q.difficulty === filterDifficulty;
    const matchesCourse = filterCourse === "all" || q.course === filterCourse;
    return matchesSearch && matchesDifficulty && matchesCourse;
  });
  const getDifficultyBadge = (difficulty) => {
    const styles = {
      easy: "bg-green-100 text-green-800",
      medium: "bg-yellow-100 text-yellow-800",
      hard: "bg-red-100 text-red-800"
    };
    return styles[difficulty] || "bg-gray-100 text-gray-800";
  };
  return <div className="space-y-6">
      {
    /* Header Controls */
  }
      <div className="flex justify-between items-center">
        <div className="flex gap-2">
          <button
    onClick={() => setActiveType("mcq")}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeType === "mcq" ? "bg-indigo-600 text-white" : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"}`}
  >
            <BookOpen className="w-4 h-4" />
            MCQ Questions ({mcqQuestions.length})
          </button>
          <button
    onClick={() => setActiveType("coding")}
    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors ${activeType === "coding" ? "bg-indigo-600 text-white" : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-50"}`}
  >
            <Code className="w-4 h-4" />
            Coding Questions ({codingQuestions.length})
          </button>
        </div>

        <button
    onClick={() => setShowCreateForm(true)}
    className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
          <Plus className="w-4 h-4" />
          Create Question
        </button>
      </div>

      {
    /* Search and Filters */
  }
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-4">
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="w-5 h-5 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
    type="text"
    value={searchTerm}
    onChange={(e) => setSearchTerm(e.target.value)}
    placeholder="Search questions..."
    className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
          </div>
          <select
    value={filterDifficulty}
    onChange={(e) => setFilterDifficulty(e.target.value)}
    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  >
            <option value="all">All Difficulties</option>
            <option value="easy">Easy</option>
            <option value="medium">Medium</option>
            <option value="hard">Hard</option>
          </select>
          <select
    value={filterCourse}
    onChange={(e) => setFilterCourse(e.target.value)}
    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  >
            <option value="all">All Courses</option>
            {courses.map((course) => <option key={course} value={course}>
                {course}
              </option>)}
          </select>
        </div>
      </div>

      {
    /* Questions List */
  }
      {activeType === "mcq" ? <div className="space-y-4">
          {filteredMCQs.length === 0 ? <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <BookOpen className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-600">No MCQ questions found</p>
            </div> : filteredMCQs.map((question) => <div
    key={question.id}
    className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
  >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
    className={`px-2 py-1 rounded text-xs font-semibold ${getDifficultyBadge(
      question.difficulty
    )}`}
  >
                        {question.difficulty}
                      </span>
                      <span className="text-sm text-gray-600">{question.course}</span>
                      <span className="text-sm text-gray-400">•</span>
                      <span className="text-sm text-gray-600">{question.topic}</span>
                    </div>
                    <h3 className="text-lg font-medium mb-3">{question.question}</h3>
                    <div className="grid grid-cols-2 gap-2">
                      {question.options.map((option, idx) => <div
    key={idx}
    className={`p-2 rounded border ${idx === question.correctAnswer ? "border-green-500 bg-green-50" : "border-gray-200 bg-gray-50"}`}
  >
                          <span className="text-sm">
                            {String.fromCharCode(65 + idx)}. {option}
                          </span>
                        </div>)}
                    </div>
                    <div className="mt-3 text-xs text-gray-500">
                      Created by {question.createdBy} on {question.createdDate}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
    onClick={() => handleDeleteMCQ(question.id)}
    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
  >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>)}
        </div> : <div className="space-y-4">
          {filteredCoding.length === 0 ? <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
              <Code className="w-12 h-12 mx-auto mb-3 text-gray-400" />
              <p className="text-gray-600">No coding questions found</p>
            </div> : filteredCoding.map((question) => <div
    key={question.id}
    className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
  >
                <div className="flex justify-between items-start mb-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span
    className={`px-2 py-1 rounded text-xs font-semibold ${getDifficultyBadge(
      question.difficulty
    )}`}
  >
                        {question.difficulty}
                      </span>
                      <span className="text-sm text-gray-600">{question.course}</span>
                    </div>
                    <h3 className="text-lg font-medium mb-2">{question.title}</h3>
                    <p className="text-sm text-gray-700 mb-3">{question.description}</p>
                    <div className="bg-gray-50 rounded p-3 mb-3">
                      <div className="text-xs font-semibold text-gray-600 mb-2">Test Cases:</div>
                      {question.testCases.map((tc, idx) => <div key={idx} className="text-xs text-gray-600 mb-1">
                          Input: <code className="bg-white px-1 rounded">{tc.input}</code> → Output:{" "}
                          <code className="bg-white px-1 rounded">{tc.output}</code>
                        </div>)}
                    </div>
                    <div className="text-xs text-gray-500">
                      Created by {question.createdBy} on {question.createdDate}
                    </div>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button
    onClick={() => handleDeleteCoding(question.id)}
    className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
  >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>)}
        </div>}

      {
    /* Create Question Modal */
  }
      {showCreateForm && <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto p-8">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl">
                Create {activeType === "mcq" ? "MCQ" : "Coding"} Question
              </h2>
              <button onClick={resetForms} className="text-gray-400 hover:text-gray-600">
                <X className="w-6 h-6" />
              </button>
            </div>

            {activeType === "mcq" ? <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Question *</label>
                  <textarea
    value={mcqForm.question}
    onChange={(e) => setMcqForm({ ...mcqForm, question: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
    rows={3}
  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Options *</label>
                  {mcqForm.options?.map((option, idx) => <div key={idx} className="flex gap-2 mb-2">
                      <input
    type="text"
    value={option}
    onChange={(e) => {
      const newOptions = [...mcqForm.options];
      newOptions[idx] = e.target.value;
      setMcqForm({ ...mcqForm, options: newOptions });
    }}
    placeholder={`Option ${String.fromCharCode(65 + idx)}`}
    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                      <button
    onClick={() => setMcqForm({ ...mcqForm, correctAnswer: idx })}
    className={`px-3 py-2 rounded-lg ${mcqForm.correctAnswer === idx ? "bg-green-600 text-white" : "bg-gray-200 text-gray-700"}`}
  >
                        Correct
                      </button>
                    </div>)}
                </div>

                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty *</label>
                    <select
    value={mcqForm.difficulty}
    onChange={(e) => setMcqForm({ ...mcqForm, difficulty: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Topic *</label>
                    <input
    type="text"
    value={mcqForm.topic}
    onChange={(e) => setMcqForm({ ...mcqForm, topic: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Course *</label>
                    <input
    type="text"
    value={mcqForm.course}
    onChange={(e) => setMcqForm({ ...mcqForm, course: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>
                </div>

                <div className="flex gap-3 pt-4">
                  <button
    onClick={handleCreateMCQ}
    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
                    <Save className="w-4 h-4" />
                    Create Question
                  </button>
                  <button
    onClick={resetForms}
    className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
  >
                    Cancel
                  </button>
                </div>
              </div> : <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
                  <input
    type="text"
    value={codingForm.title}
    onChange={(e) => setCodingForm({ ...codingForm, title: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Description *</label>
                  <textarea
    value={codingForm.description}
    onChange={(e) => setCodingForm({ ...codingForm, description: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
    rows={4}
  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Difficulty *</label>
                    <select
    value={codingForm.difficulty}
    onChange={(e) => setCodingForm({ ...codingForm, difficulty: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  >
                      <option value="easy">Easy</option>
                      <option value="medium">Medium</option>
                      <option value="hard">Hard</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Course *</label>
                    <input
    type="text"
    value={codingForm.course}
    onChange={(e) => setCodingForm({ ...codingForm, course: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Test Cases
                  </label>
                  {codingForm.testCases?.map((tc, idx) => <div key={idx} className="flex gap-2 mb-2">
                      <input
    type="text"
    value={tc.input}
    onChange={(e) => {
      const newTestCases = [...codingForm.testCases];
      newTestCases[idx].input = e.target.value;
      setCodingForm({ ...codingForm, testCases: newTestCases });
    }}
    placeholder="Input"
    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                      <input
    type="text"
    value={tc.output}
    onChange={(e) => {
      const newTestCases = [...codingForm.testCases];
      newTestCases[idx].output = e.target.value;
      setCodingForm({ ...codingForm, testCases: newTestCases });
    }}
    placeholder="Output"
    className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
  />
                    </div>)}
                  <button
    onClick={() => setCodingForm({
      ...codingForm,
      testCases: [...codingForm.testCases, { input: "", output: "" }]
    })}
    className="text-sm text-indigo-600 hover:text-indigo-700"
  >
                    + Add Test Case
                  </button>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Starter Code (Optional)
                  </label>
                  <textarea
    value={codingForm.starterCode}
    onChange={(e) => setCodingForm({ ...codingForm, starterCode: e.target.value })}
    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm"
    rows={6}
  />
                </div>

                <div className="flex gap-3 pt-4">
                  <button
    onClick={handleCreateCoding}
    className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
  >
                    <Save className="w-4 h-4" />
                    Create Question
                  </button>
                  <button
    onClick={resetForms}
    className="px-4 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
  >
                    Cancel
                  </button>
                </div>
              </div>}
          </div>
        </div>}
    </div>;
}
export {
  QuestionBankManager
};
