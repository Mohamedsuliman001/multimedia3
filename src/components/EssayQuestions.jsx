import { useState, useEffect } from 'react';

export default function EssayQuestions({ questions, onHome }) {
  const [answers, setAnswers] = useState({});
  const [showKeyPoints, setShowKeyPoints] = useState({});

  useEffect(() => {
    const saved = localStorage.getItem('essayAnswers');
    if (saved) {
      try {
        setAnswers(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved essay answers");
      }
    }
  }, []);

  const handleAnswerChange = (id, text) => {
    const newAnswers = { ...answers, [id]: text };
    setAnswers(newAnswers);
    localStorage.setItem('essayAnswers', JSON.stringify(newAnswers));
  };

  const toggleKeyPoints = (id) => {
    setShowKeyPoints(prev => ({ ...prev, [id]: !prev[id] }));
  };

  const difficultyColors = {
    'سهل': 'bg-green-100 text-green-800',
    'متوسط': 'bg-yellow-100 text-yellow-800',
    'صعب': 'bg-red-100 text-red-800'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
            <span>✏️</span> الأسئلة المقالية للتدريب
        </h2>
        <button 
           onClick={onHome}
           className="text-gray-700 font-bold bg-white border border-gray-300 hover:bg-gray-50 px-5 py-2.5 rounded-xl text-sm transition-colors shadow-sm active:scale-95"
        >
           العودة للرئيسية
        </button>
      </div>

      <div className="space-y-6">
        {questions.map((q, index) => (
            <div key={q.id} className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-8">
                 <div className="flex justify-between items-start mb-6 gap-4">
                    <h3 className="text-lg md:text-xl font-bold text-gray-900 leading-relaxed">
                        <span className="text-blue-600 mr-1">{index + 1}.</span> {q.text}
                    </h3>
                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${difficultyColors[q.difficulty]} opacity-90`}>
                        {q.difficulty}
                    </span>
                </div>
                
                <textarea
                    value={answers[q.id] || ''}
                    onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                    placeholder="اكتب إجابتك هنا للتدريب (يتم حفظها تلقائياً)..."
                    className="w-full h-36 p-4 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all resize-y text-gray-800 leading-relaxed mb-4 text-base md:text-lg"
                    dir="rtl"
                ></textarea>

                <div>
                    <button 
                        onClick={() => toggleKeyPoints(q.id)}
                        className="text-blue-600 font-bold text-sm bg-blue-50 hover:bg-blue-100 px-4 py-2 rounded-lg flex items-center gap-2 transition-colors active:scale-95"
                    >
                        <span>{showKeyPoints[q.id] ? '👁️ إخفاء محاور الإجابة' : '👁️ عرض محاور الإجابة'}</span>
                    </button>
                    
                    {showKeyPoints[q.id] && (
                        <div className="mt-4 p-5 bg-blue-50 border border-blue-100 rounded-xl animate-fade-in">
                            <p className="font-bold text-blue-900 mb-3">النقاط الأساسية للإجابة (محاور):</p>
                            <ul className="list-disc list-inside text-blue-800 space-y-2 text-sm md:text-base font-medium">
                                {q.keyPoints.map((point, i) => (
                                    <li key={i}>{point}</li>
                                ))}
                            </ul>
                        </div>
                    )}
                </div>
            </div>
        ))}
      </div>
    </div>
  );
}
