import { useState, useEffect } from "react";
import { MCQTest } from "./MCQTest";
import { CodingTest } from "./CodingTest";
import { TestInstruction } from "./TestInstruction";
import { studentAPI } from "../services/api";
import { generateMCQQuestions, generateCodingQuestion } from "../utils/questionGenerator";

function TestSession({ request, onComplete, user, showToast }) {
  const [showInstruction, setShowInstruction] = useState(true);
  const [hasStarted, setHasStarted] = useState(false);
  const [tabSwitchCount, setTabSwitchCount] = useState(0);
  const [currentRound, setCurrentRound] = useState(
    request.testProgress?.currentRound || 1
  );
  const [testData, setTestData] = useState(null);
  const [testSession, setTestSession] = useState(null);

  useEffect(() => {
    if (hasStarted) {
      const startTest = async () => {
        try {
          // Try to get test session from API
          const response = await studentAPI.getTestSession(request._id || request.id);
          if (response.data) {
            setTestSession(response.data);
            // Use API data if available
            if (currentRound === 1 || currentRound === 2) {
              setTestData({
                type: "mcq",
                questions: response.data.mcqQuestions || generateMCQQuestions(request.course, 10),
                timeLimit: 20
              });
            } else {
              setTestData({
                type: "coding",
                question: response.data.codingQuestion || generateCodingQuestion(request.course),
                timeLimit: 45
              });
            }
          }
        } catch (error) {
          // Fallback to generated questions if API fails
          console.log('Using generated questions');
          if (currentRound === 1 || currentRound === 2) {
            setTestData({
              type: "mcq",
              questions: generateMCQQuestions(request.course, 10),
              timeLimit: 20
            });
          } else {
            setTestData({
              type: "coding",
              question: generateCodingQuestion(request.course),
              timeLimit: 45
            });
          }
        }
      };

      startTest();

      const handleVisibilityChange = () => {
        if (document.hidden) {
          setTabSwitchCount((prev) => {
            const newCount = prev + 1;
            if (newCount === 1) {
              showToast("warning", "Tab switching detected! Please stay on this page.");
            } else if (newCount >= 3) {
              showToast("error", "Multiple tab switches detected. This may affect your test.");
            }
            return newCount;
          });
        }
      };
      document.addEventListener("visibilitychange", handleVisibilityChange);
      return () => {
        document.removeEventListener("visibilitychange", handleVisibilityChange);
      };
    }
  }, [hasStarted, currentRound, request.course, request._id, request.id, showToast]);

  const handleTestComplete = async (score) => {
    const updatedScores = [...request.testProgress?.scores || [], score];
    const nextRound = currentRound + 1;

    try {
      // Submit test results to API
      if (testSession) {
        await studentAPI.submitTest(testSession._id, {
          round: currentRound,
          score,
          tabSwitchCount
        });
      }
    } catch (error) {
      console.error('Failed to submit test:', error);
    }

    if (score < 70) {
      const updatedRequest = {
        ...request,
        status: "rejected",
        testProgress: {
          ...request.testProgress,
          currentRound,
          scores: updatedScores
        },
        adminNotes: `Test failed at Round ${currentRound}. Score: ${score}%. Minimum required: 70%`
      };
      onComplete(updatedRequest);
    } else if (nextRound > 3) {
      const updatedRequest = {
        ...request,
        status: "approved",
        testProgress: {
          ...request.testProgress,
          currentRound: 3,
          scores: updatedScores
        },
        adminNotes: `All tests passed successfully. Average score: ${Math.round(
          updatedScores.reduce((a, b) => a + b, 0) / updatedScores.length
        )}%`
      };
      onComplete(updatedRequest);
    } else {
      const updatedRequest = {
        ...request,
        testProgress: {
          ...request.testProgress,
          currentRound: nextRound,
          scores: updatedScores
        }
      };
      setCurrentRound(nextRound);
      setShowInstruction(true);
      setHasStarted(false);
      onComplete(updatedRequest);
    }
  };
  if (showInstruction) {
    return <TestInstruction
      currentRound={currentRound}
      course={request.course}
      onStart={() => {
        setShowInstruction(false);
        setHasStarted(true);
      }}
      onCancel={() => onComplete(request)}
    />;
  }
  if (testData?.type === "mcq") {
    return <MCQTest
      questions={testData.questions}
      timeLimit={testData.timeLimit}
      onComplete={handleTestComplete}
      round={currentRound}
      tabSwitchCount={tabSwitchCount}
    />;
  }
  if (testData?.type === "coding") {
    return <CodingTest
      question={testData.question}
      timeLimit={testData.timeLimit}
      onComplete={handleTestComplete}
      tabSwitchCount={tabSwitchCount}
    />;
  }
  return null;
}
export {
  TestSession
};
