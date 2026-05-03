import { useState } from 'react';
import Header from './components/Header';
import Home from './components/Home';
import Quiz from './components/Quiz';
import Results from './components/Results';
import EssayQuestions from './components/EssayQuestions';
import { trueFalseQuestions, mcqQuestions, essayQuestions } from './data/questions';

export default function App() {
  const [currentView, setCurrentView] = useState('home'); // 'home', 'quiz', 'results', 'essay'
  const [quizQuestions, setQuizQuestions] = useState([]);
  const [lastQuizType, setLastQuizType] = useState('full');
  
  // Results state
  const [score, setScore] = useState(0);
  const [incorrectQuestions, setIncorrectQuestions] = useState([]);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const handleStartQuiz = (type) => {
    let selectedQuestions = [];
    if (type === 'full') {
        selectedQuestions = [...trueFalseQuestions, ...mcqQuestions];
    } else if (type === 'tf') {
        selectedQuestions = [...trueFalseQuestions];
    } else if (type === 'mcq') {
        selectedQuestions = [...mcqQuestions];
    } else if (type === 'essay') {
        setCurrentView('essay');
        return;
    }

    setLastQuizType(type);
    
    // We don't shuffle to maintain the easy -> hard progression layout
    setQuizQuestions(selectedQuestions);
    setScore(0);
    setIncorrectQuestions([]);
    setCurrentView('quiz');
  };

  const handleQuizComplete = (finalScore, total, incorrect) => {
      setScore(finalScore);
      setTotalQuestions(total);
      setIncorrectQuestions(incorrect);
      setCurrentView('results');
  };

  const handleGoHome = () => {
      setCurrentView('home');
  };

  const handleRestart = () => {
      handleStartQuiz(lastQuizType);
  };

  const handleReset = () => {
    if(confirm("هل أنت متأكد أنك تريد مسح جميع البيانات (الأسئلة المقالية)؟")) {
        localStorage.removeItem('essayAnswers');
        alert("تم إعادة ضبط التقدم بنجاح!");
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header onReset={handleReset} />
      <main className="flex-grow">
        {currentView === 'home' && <Home onStart={handleStartQuiz} />}
        {currentView === 'quiz' && (
            <Quiz 
                questions={quizQuestions} 
                onComplete={handleQuizComplete} 
                onExit={handleGoHome} 
            />
        )}
        {currentView === 'results' && (
            <Results 
                score={score} 
                total={totalQuestions} 
                incorrectQuestions={incorrectQuestions}
                quizQuestions={quizQuestions}
                onRestart={handleRestart}
                onHome={handleGoHome}
            />
        )}
        {currentView === 'essay' && (
            <EssayQuestions 
                questions={essayQuestions} 
                onHome={handleGoHome}
            />
        )}
      </main>
    </div>
  );
}
