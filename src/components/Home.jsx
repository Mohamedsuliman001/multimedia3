export default function Home({ onStart }) {
  return (
      <div className="max-w-6xl mx-auto px-4 md:px-6 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-12 md:grid-rows-6 gap-4 md:h-[640px]">
          {/* Main Hero Card */}
          <div className="md:col-span-8 md:row-span-3 bg-white rounded-[2rem] p-6 text-center md:text-right md:p-8 border border-slate-200 shadow-sm flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10">
              <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold mb-4 inline-block">منصة الطالب الذكية</span>
              <h2 className="text-3xl md:text-5xl font-extrabold text-slate-900 mb-4 leading-tight">اختبر نفسك في الصور<br className="hidden md:block"/>والرسوم المتحركة</h2>
              <p className="text-slate-500 text-base md:text-lg max-w-lg mx-auto md:mx-0">أسئلة تدريبية شاملة تغطي الصور الرقمية، الرسوم الثابتة، والمتجهة، وتقنيات التحريك ضمن منهج الوسائط المتعددة.</p>
            </div>
            <div className="flex flex-col md:flex-row gap-4 relative z-10 mt-6 md:mt-0">
              <button onClick={() => onStart('full')} className="bg-blue-600 text-white px-8 py-4 rounded-2xl font-bold text-lg shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center md:justify-start gap-3">
                <span>ابدأ الاختبار الكامل</span>
                <span>🧠</span>
              </button>
              <div className="flex -space-x-3 rtl:space-x-reverse items-center justify-center md:justify-start md:pr-4">
                <div className="w-10 h-10 rounded-full border-2 border-white bg-blue-400 flex items-center justify-center text-white text-xs">+12</div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-200"></div>
                <div className="w-10 h-10 rounded-full border-2 border-white bg-slate-300"></div>
                <span className="text-xs text-slate-400 mr-4">طلاب يختبرون الآن</span>
              </div>
            </div>
            <div className="absolute left-[-2rem] bottom-[-2rem] opacity-5 pointer-events-none hidden md:block">
              <span className="text-[200px] leading-none">🎞️</span>
            </div>
          </div>

          {/* Progress Card */}
          <div className="md:col-span-4 md:row-span-3 bg-indigo-600 rounded-[2rem] p-6 md:p-8 text-white shadow-xl flex flex-col justify-between">
            <div className="flex justify-between items-start mb-6 md:mb-0">
              <div>
                <p className="opacity-80 text-sm">إجمالي الأسئلة</p>
                <h3 className="text-4xl font-bold mt-1">70</h3>
              </div>
              <span className="bg-indigo-500/50 p-3 rounded-2xl text-2xl leading-none whitespace-normal inline-block">📊</span>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs opacity-80 mb-1">
                  <span>الأسئلة التدريبية</span>
                  <span>70 / 70</span>
                </div>
                <div className="w-full h-2 bg-indigo-400/30 rounded-full overflow-hidden">
                  <div className="w-[100%] h-full bg-white rounded-full"></div>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                  <p className="text-xs opacity-70">صح/خطأ</p>
                  <p className="text-lg font-bold mt-0.5">30</p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                  <p className="text-xs opacity-70">اختيارات</p>
                  <p className="text-lg font-bold mt-0.5">30</p>
                </div>
                <div className="bg-white/10 p-3 rounded-xl border border-white/10 text-center">
                  <p className="text-xs opacity-70">مقالية</p>
                  <p className="text-lg font-bold mt-0.5">10</p>
                </div>
              </div>
            </div>
          </div>

          {/* Feature Card 1 */}
          <div onClick={() => onStart('tf')} className="md:col-span-4 md:row-span-3 bg-white rounded-[2rem] border border-slate-200 p-6 flex flex-col items-center justify-center gap-4 text-center hover:border-emerald-300 transition-all cursor-pointer shadow-sm active:scale-95 group">
            <div className="w-20 h-20 bg-emerald-100 rounded-3xl flex items-center justify-center text-4xl mb-2 group-hover:bg-emerald-200 transition-colors">✅</div>
            <h4 className="text-xl font-bold text-slate-800">صح وخطأ</h4>
            <p className="text-sm text-slate-500 max-w-[200px]">30 سؤالاً لتقييم المفاهيم الأساسية</p>
            <span className="bg-emerald-50 text-emerald-600 px-4 py-1 rounded-full text-xs font-bold ring-1 ring-emerald-100">سهل - صعب</span>
          </div>

          {/* Feature Card 2 */}
          <div onClick={() => onStart('mcq')} className="md:col-span-4 md:row-span-3 bg-white rounded-[2rem] border border-slate-200 p-6 flex flex-col items-center justify-center gap-4 text-center hover:border-purple-300 transition-all cursor-pointer shadow-sm active:scale-95 group">
            <div className="w-20 h-20 bg-purple-100 rounded-3xl flex items-center justify-center text-4xl mb-2 group-hover:bg-purple-200 transition-colors">📘</div>
            <h4 className="text-xl font-bold text-slate-800">اختيار من متعدد</h4>
            <p className="text-sm text-slate-500 max-w-[200px]">30 سؤالاً شاملاً لكل المحاضرة</p>
            <span className="bg-purple-50 text-purple-600 px-4 py-1 rounded-full text-xs font-bold ring-1 ring-purple-100">متنوع المستويات</span>
          </div>

          {/* Feature Card 3 */}
          <div onClick={() => onStart('essay')} className="md:col-span-4 md:row-span-3 bg-white rounded-[2rem] border border-slate-200 p-6 flex flex-col items-center justify-center gap-4 text-center hover:border-orange-300 transition-all cursor-pointer shadow-sm active:scale-95 group">
            <div className="w-20 h-20 bg-orange-100 rounded-3xl flex items-center justify-center text-4xl mb-2 group-hover:bg-orange-200 transition-colors">✏️</div>
            <h4 className="text-xl font-bold text-slate-800">أسئلة مقالية</h4>
            <p className="text-sm text-slate-500 max-w-[200px]">10 أسئلة للتدريب الذاتي والتحليل</p>
            <span className="bg-orange-50 text-orange-600 px-4 py-1 rounded-full text-xs font-bold ring-1 ring-orange-100">بدون درجات</span>
          </div>
        </div>

        <footer className="mt-8 flex flex-col md:flex-row justify-between items-center text-xs text-slate-400 gap-4 text-center">
          <p>© 2024 مساق تقنية الوسائط المتعددة • الوحدة الثالثة</p>
          <div className="flex gap-4 md:gap-6 flex-wrap justify-center">
            <div className="flex items-center gap-2"><span>🟢</span><span dir="ltr">30 T/F</span></div>
            <div className="flex items-center gap-2"><span>🟡</span><span dir="ltr">30 MCQ</span></div>
            <div className="flex items-center gap-2"><span>🔴</span><span dir="ltr">10 Essay</span></div>
          </div>
        </footer>
      </div>
  );
}
