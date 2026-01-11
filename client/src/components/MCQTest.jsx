import { useState, useEffect } from "react";
import { Clock, AlertTriangle, ChevronRight } from "lucide-react";
function MCQTest({ questions, timeLimit, onComplete, round, tabSwitchCount }) {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState(new Array(questions.length).fill(-1));
  const [timeRemaining, setTimeRemaining] = useState(timeLimit * 60);
  const [selectedOption, setSelectedOption] = useState(-1);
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
  const currentQuestion = questions[currentQuestionIndex];
  const handleOptionSelect = (optionIndex) => {
    setSelectedOption(optionIndex);
  };
  const handleNext = () => {
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setAnswers(newAnswers);
    if (currentQuestionIndex === questions.length - 1) {
      handleSubmit(newAnswers);
    } else {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedOption(-1);
    }
  };
  const handleSubmit = (finalAnswers = answers) => {
    let correctCount = 0;
    questions.forEach((question, index) => {
      if (finalAnswers[index] === question.correctAnswer) {
        correctCount++;
      }
    });
    const score = Math.round(correctCount / questions.length * 100);
    onComplete(score);
  };
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };
  const progress = (currentQuestionIndex + 1) / questions.length * 100;
  return <div className="min-h-screen bg-gray-50">
      {
    /* Header */
  }
      <header className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl">Round {round} - MCQ Test</h1>
              <div className="text-sm text-gray-600">
                Question {currentQuestionIndex + 1} of {questions.length}
              </div>
            </div>
            <div className="flex items-center gap-4">
              {tabSwitchCount > 0 && <div className="flex items-center text-red-600 text-sm">
                  <AlertTriangle className="w-4 h-4 mr-1" />
                  {tabSwitchCount} tab switch{tabSwitchCount > 1 ? "es" : ""}
                </div>}
              <div
    className={`flex items-center px-4 py-2 rounded-lg ${timeRemaining < 300 ? "bg-red-100 text-red-700" : "bg-blue-100 text-blue-700"}`}
  >
                <Clock className="w-4 h-4 mr-2" />
                <span className="font-mono">{formatTime(timeRemaining)}</span>
              </div>
            </div>
          </div>

          {
    /* Progress Bar */
  }
          <div className="mt-4 w-full bg-gray-200 rounded-full h-2">
            <div
    className="bg-indigo-600 h-2 rounded-full transition-all"
    style={{ width: `${progress}%` }}
  />
          </div>
        </div>
      </header>

      {
    /* Question Content */
  }
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          {
    /* Question */
  }
          <div className="mb-8">
            <div className="text-sm text-gray-500 mb-2">Question {currentQuestionIndex + 1}</div>
            <h2 className="text-xl mb-4">{currentQuestion.question}</h2>
            {currentQuestion.codeSnippet && <div className="bg-gray-900 text-gray-100 rounded-lg p-4 mb-4 font-mono text-sm overflow-x-auto">
                <pre>{currentQuestion.codeSnippet}</pre>
              </div>}
          </div>

          {
    /* Options */
  }
          <div className="space-y-3 mb-8">
            {currentQuestion.options.map((option, index) => <button
    key={index}
    onClick={() => handleOptionSelect(index)}
    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${selectedOption === index ? "border-indigo-600 bg-indigo-50" : "border-gray-200 hover:border-gray-300 bg-white"}`}
  >
                <div className="flex items-center">
                  <div
    className={`w-6 h-6 rounded-full border-2 mr-3 flex items-center justify-center ${selectedOption === index ? "border-indigo-600 bg-indigo-600" : "border-gray-300"}`}
  >
                    {selectedOption === index && <div className="w-2 h-2 bg-white rounded-full" />}
                  </div>
                  <span>{option}</span>
                </div>
              </button>)}
          </div>

          {
    /* Navigation */
  }
          <div className="flex justify-between items-center">
            <div className="text-sm text-gray-600">
              {answers.filter((a) => a !== -1).length} of {questions.length} answered
            </div>
            <button
    onClick={handleNext}
    disabled={selectedOption === -1}
    className={`flex items-center px-6 py-3 rounded-xl transition-colors ${selectedOption === -1 ? "bg-gray-300 text-gray-500 cursor-not-allowed" : "bg-indigo-600 text-white hover:bg-indigo-700"}`}
  >
              {currentQuestionIndex === questions.length - 1 ? "Submit Test" : "Next Question"}
              <ChevronRight className="w-4 h-4 ml-2" />
            </button>
          </div>
        </div>

        {
    /* Warning for tab switches */
  }
        {tabSwitchCount >= 3 && <div className="mt-6 bg-red-50 border-2 border-red-200 rounded-xl p-4">
            <div className="flex items-center text-red-900">
              <AlertTriangle className="w-5 h-5 mr-2" />
              <span className="font-semibold">
                Warning: Excessive tab switching detected. This may affect your test validity.
              </span>
            </div>
          </div>}
      </main>
    </div>;
}
export {
  MCQTest
};
