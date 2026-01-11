import { useState, useEffect } from "react";
import { Shield, Clock, AlertTriangle, CheckCircle, Code, FileText, Camera, Eye } from "lucide-react";
function TestInstruction({ currentRound, course, onStart, onCancel }) {
  const [agreed, setAgreed] = useState(false);
  const [countdown, setCountdown] = useState(null);
  useEffect(() => {
    if (countdown !== null && countdown > 0) {
      const timer = setTimeout(() => setCountdown(countdown - 1), 1e3);
      return () => clearTimeout(timer);
    } else if (countdown === 0) {
      onStart();
    }
  }, [countdown, onStart]);
  const handleAgreeAndStart = () => {
    setCountdown(5);
  };
  const testDetails = {
    1: {
      title: "Round 1: MCQ Assessment - Basic Level",
      duration: "20 minutes",
      questions: "10 Multiple Choice Questions",
      topics: "Fundamental concepts and basic understanding",
      icon: <FileText className="w-8 h-8 text-indigo-600" />
    },
    2: {
      title: "Round 2: MCQ Assessment - Advanced Level",
      duration: "20 minutes",
      questions: "10 Multiple Choice Questions",
      topics: "Advanced concepts and problem-solving",
      icon: <FileText className="w-8 h-8 text-orange-600" />
    },
    3: {
      title: "Round 3: Coding Assessment",
      duration: "45 minutes",
      questions: "1 Coding Problem",
      topics: "Practical implementation and algorithm design",
      icon: <Code className="w-8 h-8 text-green-600" />
    }
  };
  const details = testDetails[currentRound];
  return <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full p-8">
        {countdown !== null ? <div className="text-center py-16">
            <div className="inline-flex items-center justify-center w-32 h-32 bg-indigo-100 rounded-full mb-6">
              <div className="text-6xl text-indigo-600">{countdown}</div>
            </div>
            <h2 className="text-2xl mb-2">Starting Test...</h2>
            <p className="text-gray-600">Please wait while we prepare your assessment</p>
          </div> : <>
            {
    /* Header */
  }
            <div className="text-center mb-8">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-indigo-100 rounded-full mb-4">
                {details.icon}
              </div>
              <h1 className="text-3xl mb-2">{details.title}</h1>
              <p className="text-gray-600">Course: {course}</p>
            </div>

            {
    /* Test Structure */
  }
            <div className="grid grid-cols-3 gap-4 mb-8">
              <div className="bg-blue-50 rounded-xl p-4 text-center">
                <Clock className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 mb-1">Duration</div>
                <div className="font-semibold">{details.duration}</div>
              </div>
              <div className="bg-green-50 rounded-xl p-4 text-center">
                <FileText className="w-6 h-6 text-green-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 mb-1">Questions</div>
                <div className="font-semibold">{details.questions}</div>
              </div>
              <div className="bg-purple-50 rounded-xl p-4 text-center">
                <CheckCircle className="w-6 h-6 text-purple-600 mx-auto mb-2" />
                <div className="text-sm text-gray-600 mb-1">Passing Score</div>
                <div className="font-semibold">70%</div>
              </div>
            </div>

            {
    /* Instructions */
  }
            <div className="mb-8">
              <h3 className="font-semibold text-lg mb-4">Test Instructions</h3>
              <div className="bg-gray-50 rounded-xl p-6 space-y-3">
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    1
                  </div>
                  <p className="text-gray-700">
                    Read each question carefully before answering. You cannot go back to previous
                    questions in MCQ rounds.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    2
                  </div>
                  <p className="text-gray-700">
                    The test will automatically submit when time expires. Ensure you save your
                    progress regularly.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    3
                  </div>
                  <p className="text-gray-700">
                    For coding problems, test your code with the provided examples before
                    submitting.
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-6 h-6 rounded-full bg-indigo-600 text-white flex items-center justify-center mr-3 mt-0.5 flex-shrink-0">
                    4
                  </div>
                  <p className="text-gray-700">
                    You must score at least 70% to pass this round and proceed to the next level.
                  </p>
                </div>
              </div>
            </div>

            {
    /* Anti-Cheating Rules */
  }
            <div className="bg-red-50 border-2 border-red-200 rounded-xl p-6 mb-8">
              <div className="flex items-start mb-4">
                <Shield className="w-6 h-6 text-red-600 mr-3 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-semibold text-red-900 mb-2">
                    Anti-Cheating Measures Active
                  </h3>
                  <p className="text-red-800 text-sm mb-4">
                    The following security measures will be enforced during the test:
                  </p>
                </div>
              </div>

              <div className="space-y-3 ml-9">
                <div className="flex items-center text-sm text-red-900">
                  <Eye className="w-4 h-4 mr-2" />
                  <span>Tab switching detection - excessive switching may lead to disqualification</span>
                </div>
                <div className="flex items-center text-sm text-red-900">
                  <Camera className="w-4 h-4 mr-2" />
                  <span>Browser activity monitoring throughout the assessment</span>
                </div>
                <div className="flex items-center text-sm text-red-900">
                  <Clock className="w-4 h-4 mr-2" />
                  <span>Strict time limits with automatic submission on expiry</span>
                </div>
                <div className="flex items-center text-sm text-red-900">
                  <AlertTriangle className="w-4 h-4 mr-2" />
                  <span>Copy-paste restrictions in test areas</span>
                </div>
              </div>
            </div>

            {
    /* System Requirements */
  }
            <div className="bg-blue-50 rounded-xl p-6 mb-8">
              <h3 className="font-semibold text-blue-900 mb-3">System Requirements</h3>
              <ul className="text-sm text-blue-800 space-y-2">
                <li>• Stable internet connection required throughout the test</li>
                <li>• Use latest version of Chrome, Firefox, or Edge browser</li>
                <li>• Ensure your device has sufficient battery or is plugged in</li>
                <li>• Close all unnecessary applications and browser tabs</li>
                <li>• Allow permissions for full-screen mode when prompted</li>
              </ul>
            </div>

            {
    /* Agreement Checkbox */
  }
            <div className="bg-gray-100 rounded-xl p-6 mb-6">
              <label className="flex items-start cursor-pointer">
                <input
    type="checkbox"
    checked={agreed}
    onChange={(e) => setAgreed(e.target.checked)}
    className="mt-1 mr-3 w-5 h-5 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
  />
                <span className="text-sm text-gray-700">
                  I have read and understood all the instructions, anti-cheating rules, and system
                  requirements. I agree to comply with all test policies and understand that
                  violations may result in test termination and leave request rejection.
                </span>
              </label>
            </div>

            {
    /* Action Buttons */
  }
            <div className="flex gap-4">
              <button
    onClick={handleAgreeAndStart}
    disabled={!agreed}
    className={`flex-1 py-4 rounded-xl transition-colors text-lg ${agreed ? "bg-indigo-600 text-white hover:bg-indigo-700" : "bg-gray-300 text-gray-500 cursor-not-allowed"}`}
  >
                Agree & Start Test
              </button>
              <button
    onClick={onCancel}
    className="px-8 py-4 border-2 border-gray-300 rounded-xl hover:bg-gray-50 transition-colors"
  >
                Cancel
              </button>
            </div>
          </>}
      </div>
    </div>;
}
export {
  TestInstruction
};
