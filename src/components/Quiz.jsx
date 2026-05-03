import { useState } from 'react';
import ProgressBar from './ProgressBar';
import QuestionCard from './QuestionCard';

export default function Quiz({ questions, onComplete, onExit }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] = useState([]);

  const currentQuestion = questions[currentIndex];

  const handleAnswerSelect = (answer) => {
    setSelectedAnswer(answer);
    if (answer === currentQuestion.answer) {
      setScore(score + 1);
    } else {
      setIncorrectQuestions([...incorrectQuestions, {
          question: currentQuestion,
          userAnswer: answer
      }]);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
    } else {
      onComplete(score, questions.length, incorrectQuestions);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-6 md:py-10">
      <div className="flex justify-between items-center mb-6">
        <button 
           onClick={onExit}
           className="text-gray-500 hover:text-gray-700 font-medium text-sm flex items-center gap-1"
        >
           <span>✖</span> إنهاء الاختبار
        </button>
      </div>
      
      <ProgressBar current={currentIndex + 1} total={questions.length} />

      <QuestionCard 
        question={currentQuestion} 
        selectedAnswer={selectedAnswer}
        onAnswerSelect={handleAnswerSelect}
      />

      <div className="flex justify-end mt-6">
        <button
          onClick={handleNext}
          disabled={selectedAnswer === null}
          className={`px-8 py-3 rounded-xl font-bold text-lg transition-all ${
            selectedAnswer !== null 
              ? 'bg-blue-600 text-white hover:bg-blue-700 shadow-md active:scale-95 cursor-pointer' 
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {currentIndex === questions.length - 1 ? 'إنهاء وإظهار النتيجة' : 'السؤال التالي'}
        </button>
      </div>
    </div>
  );
}
