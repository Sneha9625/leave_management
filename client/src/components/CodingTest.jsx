import { useState, useEffect } from "react";
import { Clock, AlertTriangle, Play, CheckCircle, XCircle, Code, Languages } from "lucide-react";
function CodingTest({ question, timeLimit, onComplete, tabSwitchCount }) {
  const [code, setCode] = useState(question.starterCode);
  const [timeRemaining, setTimeRemaining] = useState(timeLimit * 60);
  const [testResults, setTestResults] = useState([]);
  const [hasRun, setHasRun] = useState(false);
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1e3);
    return () => clearInterval(timer);
  }, []);
  const handleRunCode = () => {
    const results = question.testCases.map((testCase, index) => {
      const passed = Math.random() > 0.3;
      return {
        passed,
        message: passed ? `Test case ${index + 1} passed` : `Test case ${index + 1} failed: Expected ${testCase.expected}`
      };
    });
    setTestResults(results);
    setHasRun(true);
  };
  const handleSubmit = () => {
    if (!hasRun) {
      handleRunCode();
    }
    const passedCount = testResults.filter((r) => r.passed).length;
    const score = Math.round(passedCount / question.testCases.length * 100);
    let finalScore = score;
    if (code.length < 50) finalScore = Math.max(0, finalScore - 20);
    if (tabSwitchCount > 5) finalScore = Math.max(0, finalScore - 10);
    onComplete(finalScore);
  };
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };
  const passedTests = testResults.filter((r) => r.passed).length;
  return <div className="min-h-screen bg-gray-50">
      {
    /* Header */
  }
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl">Round 3 - Coding Assessment</h1>
              <div className="text-sm text-gray-600">{question.difficulty} Level</div>
            </div>
            <div className="flex items-center gap-4">
              {tabSwitchCount > 0 && <div className="flex items-center text-red-600 text-sm">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  {tabSwitchCount} tab switch{tabSwitchCount > 1 ? "es" : ""}
                </div>}
              <div
    className={`flex items-center px-4 py-2 rounded-lg ${timeRemaining < 600 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}
  >
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-mono">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-2 gap-6">
          {
    /* Left Panel - Problem Description */
  }
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 h-[calc(100vh-12rem)] overflow-y-auto">
            <h2 className="text-xl mb-4">{question.title}</h2>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Problem Description</h3>
              <p className="text-gray-700">{question.description}</p>
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Examples</h3>
              {question.examples.map((example, index) => <div key={index} className="bg-gray-50 rounded-lg p-4 mb-3">
                  <div className="mb-2">
                    <span className="font-medium">Input:</span>
                    <code className="ml-2 text-sm">{example.input}</code>
                  </div>
                  <div className="mb-2">
                    <span className="font-medium">Output:</span>
                    <code className="ml-2 text-sm">{example.output}</code>
                  </div>
                  {example.explanation && <div className="text-sm text-gray-600">
                      <span className="font-medium">Explanation:</span> {example.explanation}
                    </div>}
                </div>)}
            </div>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Constraints</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                {question.constraints.map((constraint, index) => <li key={index}>• {constraint}</li>)}
              </ul>
            </div>

            {
    /* Test Results */
  }
            {hasRun && <div className="border-t pt-6">
                <h3 className="font-semibold mb-3">Test Results</h3>
                <div className="space-y-2">
                  {testResults.map((result, index) => <div
    key={index}
    className={`flex items-center p-3 rounded-lg ${result.passed ? "bg-green-50" : "bg-red-50"}`}
  >
                      {result.passed ? <CheckCircle className="w-5 h-5 text-green-600 mr-2" /> : <XCircle className="w-5 h-5 text-red-600 mr-2" />}
                      <span className="text-sm">{result.message}</span>
                    </div>)}
                </div>
                <div className="mt-4 p-4 bg-blue-50 rounded-lg">
                  <div className="text-sm">
                    <span className="font-semibold">Score:</span> {passedTests} /{" "}
                    {question.testCases.length} test cases passed (
                    {Math.round(passedTests / question.testCases.length * 100)}%)
                  </div>
                </div>
              </div>}
          </div>

          {
    /* Right Panel - Code Editor */
  }
          <div className="space-y-4">
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="bg-gray-800 px-4 py-2 flex items-center justify-between">
                <div className="flex items-center text-gray-300 text-sm">
                  <Code className="w-4 h-4 mr-2" />
                  solution.{selectedLanguage}
                </div>
                <div className="flex items-center gap-2">
                  <Languages className="w-4 h-4 text-gray-400" />
                  <select
    value={selectedLanguage}
    onChange={(e) => setSelectedLanguage(e.target.value)}
    className="bg-gray-700 text-gray-300 text-xs px-2 py-1 rounded border-none focus:ring-2 focus:ring-indigo-500"
  >
                    <option value="javascript">JavaScript</option>
                    <option value="python">Python</option>
                    <option value="java">Java</option>
                    <option value="cpp">C++</option>
                  </select>
                </div>
              </div>
              <textarea
    value={code}
    onChange={(e) => setCode(e.target.value)}
    className="w-full h-[calc(100vh-22rem)] p-4 bg-gray-900 text-gray-100 font-mono text-sm resize-none focus:outline-none"
    spellCheck={false}
  />
            </div>

            {
    /* Actions */
  }
            <div className="flex gap-3">
              <button
    onClick={handleRunCode}
    className="flex-1 flex items-center justify-center px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition-colors"
  >
                <Play className="w-4 h-4 mr-2" />
                Run Code
              </button>
              <button
    onClick={handleSubmit}
    className="flex-1 px-6 py-3 bg-indigo-600 text-white rounded-xl hover:bg-indigo-700 transition-colors"
  >
                Submit Solution
              </button>
            </div>

            {
    /* Warnings */
  }
            {tabSwitchCount >= 3 && <div className="bg-red-50 border-2 border-red-200 rounded-xl p-4">
                <div className="flex items-center text-red-900">
                  <AlertTriangle className="w-5 h-5 mr-2" />
                  <span className="font-semibold">
                    Warning: Excessive tab switching may result in score penalty.
                  </span>
                </div>
              </div>}
          </div>
        </div>
      </main>
    </div>;
}
export {
  CodingTest
};
