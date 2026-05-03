export default function QuestionCard({ question, selectedAnswer, onAnswerSelect }) {
  const isAnswered = selectedAnswer !== null;
  const isCorrect = isAnswered && selectedAnswer === question.answer;

  const difficultyColors = {
    'سهل': 'bg-green-100 text-green-800',
    'متوسط': 'bg-yellow-100 text-yellow-800',
    'صعب': 'bg-red-100 text-red-800'
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 md:p-8 mb-6">
      <div className="flex justify-between items-start mb-8 gap-4">
        <h3 className="text-xl md:text-2xl font-bold text-gray-900 leading-relaxed">{question.text}</h3>
        <span className={`px-3 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border ${difficultyColors[question.difficulty]} opacity-90`}>
          {question.difficulty}
        </span>
      </div>

      <div className="flex flex-col gap-3">
        {question.type === 'tf' ? (
          <>
            <OptionButton 
                label="صح" 
                value={true} 
                selectedAnswer={selectedAnswer} 
                correctAnswer={question.answer} 
                onClick={() => onAnswerSelect(true)} 
            />
            <OptionButton 
                label="خطأ" 
                value={false} 
                selectedAnswer={selectedAnswer} 
                correctAnswer={question.answer} 
                onClick={() => onAnswerSelect(false)} 
            />
          </>
        ) : (
          question.options.map((opt, i) => (
            <OptionButton 
                key={i}
                label={opt} 
                value={opt} 
                selectedAnswer={selectedAnswer} 
                correctAnswer={question.answer} 
                onClick={() => onAnswerSelect(opt)} 
            />
          ))
        )}
      </div>

      {isAnswered && (
        <div className={`mt-6 p-4 rounded-xl flex items-center gap-4 animate-fade-in ${
            isCorrect ? 'bg-green-50 border border-green-200' : 'bg-red-50 border border-red-200'
        }`}>
          <span className="text-3xl shrink-0">{isCorrect ? '✅' : '❌'}</span>
          <div>
            <p className={`font-bold text-lg ${isCorrect ? 'text-green-800' : 'text-red-800'}`}>
                {isCorrect ? 'إجابة صحيحة' : 'إجابة خاطئة'}
            </p>
            {!isCorrect && (
              <p className="text-sm mt-1 text-red-700">
                الإجابة الصحيحة هي: <span className="font-bold underline">{question.answer === true ? 'صح' : question.answer === false ? 'خطأ' : question.answer}</span>
              </p>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

function OptionButton({ label, value, selectedAnswer, correctAnswer, onClick }) {
    const isAnswered = selectedAnswer !== null;
    const isSelected = selectedAnswer === value;
    const isActuallyCorrect = value === correctAnswer;

    let buttonClass = "w-full text-right p-4 md:p-5 rounded-xl border-2 transition-all font-semibold text-lg md:text-xl ";
    
    if (!isAnswered) {
        buttonClass += "border-gray-200 hover:border-blue-500 hover:bg-blue-50 text-gray-700 bg-white cursor-pointer active:scale-[0.98]";
    } else {
        if (isActuallyCorrect) {
            buttonClass += "border-green-500 bg-green-50 text-green-800 shadow-sm";
        } else if (isSelected && !isActuallyCorrect) {
            buttonClass += "border-red-500 bg-red-50 text-red-800 shadow-sm";
        } else {
            buttonClass += "border-gray-100 bg-gray-50 text-gray-400 cursor-not-allowed";
        }
    }

    return (
        <button 
            disabled={isAnswered}
            onClick={onClick}
            className={buttonClass}
        >
            {label}
        </button>
    );
}
