export default function Results({ score, total, incorrectQuestions, quizQuestions, onRestart, onHome }) {
  const percentage = Math.round((score / total) * 100);
  
  let evaluation = "";
  let colorClass = "";
  let icon = "";

  if (percentage < 50) {
    evaluation = "تحتاج إلى مراجعة المنهج";
    colorClass = "text-red-600";
    icon = "😞";
  } else if (percentage < 70) {
    evaluation = "مستوى مقبول";
    colorClass = "text-yellow-600";
    icon = "🙂";
  } else if (percentage < 85) {
    evaluation = "مستوى جيد";
    colorClass = "text-blue-600";
    icon = "🌟";
  } else {
    evaluation = "ممتاز";
    colorClass = "text-green-600";
    icon = "🏆";
  }

  const tfTotal = quizQuestions ? quizQuestions.filter(q => q.type === 'tf').length : 0;
  const tfIncorrect = incorrectQuestions.filter(iq => iq.question.type === 'tf').length;
  const tfScore = tfTotal - tfIncorrect;

  const mcqTotal = quizQuestions ? quizQuestions.filter(q => q.type === 'mcq').length : 0;
  const mcqIncorrect = incorrectQuestions.filter(iq => iq.question.type === 'mcq').length;
  const mcqScore = mcqTotal - mcqIncorrect;

  const easyTotal = quizQuestions ? quizQuestions.filter(q => q.difficulty === 'سهل').length : 0;
  const easyIncorrect = incorrectQuestions.filter(iq => iq.question.difficulty === 'سهل').length;
  const easyScore = easyTotal - easyIncorrect;

  const mediumTotal = quizQuestions ? quizQuestions.filter(q => q.difficulty === 'متوسط').length : 0;
  const mediumIncorrect = incorrectQuestions.filter(iq => iq.question.difficulty === 'متوسط').length;
  const mediumScore = mediumTotal - mediumIncorrect;

  const hardTotal = quizQuestions ? quizQuestions.filter(q => q.difficulty === 'صعب').length : 0;
  const hardIncorrect = incorrectQuestions.filter(iq => iq.question.difficulty === 'صعب').length;
  const hardScore = hardTotal - hardIncorrect;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center mb-8">
        <div className="text-6xl mb-4">{icon}</div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">النتيجة النهائية</h2>
        <p className={`text-2xl font-bold mb-4 ${colorClass}`}>{evaluation}</p>
        
        <div className="flex justify-center items-center gap-6 mt-8 mb-4">
          <div className="bg-blue-50 p-6 rounded-2xl min-w-[140px]">
            <p className="text-sm text-blue-600 font-bold mb-1">الدرجة</p>
            <p className="text-4xl font-black text-blue-800">{score} <span className="text-xl text-blue-600 font-medium">/ {total}</span></p>
          </div>
          <div className="bg-purple-50 p-6 rounded-2xl min-w-[140px]">
            <p className="text-sm text-purple-600 font-bold mb-1">النسبة المئوية</p>
            <p className="text-4xl font-black text-purple-800">{percentage}%</p>
          </div>
        </div>
      </div>

      {quizQuestions && (
        <div className="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">📊 إحصائيات الأداء التفصيلية</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-4">
              <h4 className="font-bold text-slate-700 border-b pb-2">حسب نوع السؤال</h4>
              {tfTotal > 0 && (
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">صح وخطأ</span>
                    <span className="font-bold text-blue-600">{tfScore} / {tfTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-blue-500 h-full rounded-full transition-all" style={{ width: `${(tfScore/tfTotal)*100}%` }}></div>
                  </div>
                </div>
              )}
              {mcqTotal > 0 && (
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">اختيار من متعدد</span>
                    <span className="font-bold text-purple-600">{mcqScore} / {mcqTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-purple-500 h-full rounded-full transition-all" style={{ width: `${(mcqScore/mcqTotal)*100}%` }}></div>
                  </div>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <h4 className="font-bold text-slate-700 border-b pb-2">حسب مستوى الصعوبة</h4>
              {easyTotal > 0 && (
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">سهل</span>
                    <span className="font-bold text-emerald-600">{easyScore} / {easyTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-emerald-500 h-full rounded-full transition-all" style={{ width: `${(easyScore/easyTotal)*100}%` }}></div>
                  </div>
                </div>
              )}
              {mediumTotal > 0 && (
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">متوسط</span>
                    <span className="font-bold text-yellow-500">{mediumScore} / {mediumTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-yellow-400 h-full rounded-full transition-all" style={{ width: `${(mediumScore/mediumTotal)*100}%` }}></div>
                  </div>
                </div>
              )}
              {hardTotal > 0 && (
                <div className="flex flex-col gap-1">
                  <div className="flex justify-between text-sm">
                    <span className="font-medium">صعب</span>
                    <span className="font-bold text-red-500">{hardScore} / {hardTotal}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="bg-red-500 h-full rounded-full transition-all" style={{ width: `${(hardScore/hardTotal)*100}%` }}></div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {incorrectQuestions.length > 0 && (
        <div className="mb-8">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
            <span>📝</span> قائمة المراجعة (الأخطاء)
          </h3>
          <div className="space-y-4">
            {incorrectQuestions.map((item, index) => (
              <div key={index} className="bg-white rounded-2xl p-5 border border-red-100 shadow-sm border-r-4 border-r-red-400">
                <p className="font-bold text-gray-800 mb-3 text-lg">{item.question.text}</p>
                <div className="flex flex-col sm:flex-row sm:gap-6 gap-2 text-sm">
                  <div className="flex items-center gap-1.5 text-red-600">
                    <span className="font-bold">إجابتك:</span> 
                    <span className="line-through">{item.userAnswer === true ? 'صح' : item.userAnswer === false ? 'خطأ' : item.userAnswer}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-green-700">
                    <span className="font-bold">الإجابة الصحيحة:</span> 
                    <span className="font-bold bg-green-50 px-2 py-0.5 rounded">{item.question.answer === true ? 'صح' : item.question.answer === false ? 'خطأ' : item.question.answer}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
         <button 
           onClick={onRestart}
           className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-xl shadow-md transition-all active:scale-95 text-lg"
         >
           إعادة الاختبار 🔄
         </button>
         <button 
           onClick={onHome}
           className="w-full sm:w-auto bg-white hover:bg-gray-50 text-gray-800 font-bold py-4 px-8 rounded-xl border border-gray-200 shadow-sm transition-all active:scale-95 text-lg"
         >
           العودة للرئيسية 🏠
         </button>
      </div>
    </div>
  );
}
