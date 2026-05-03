export default function Header({ onReset }) {
  return (
    <header className="max-w-6xl mx-auto mb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 p-4 md:p-6 pb-0 pt-6">
      <div className="flex items-center gap-3 w-full justify-center md:justify-start">
        <div className="bg-blue-600 p-2.5 rounded-xl shadow-lg">
          <span className="text-2xl leading-none inline-block">🖼️</span>
        </div>
        <h1 className="text-xl md:text-2xl font-bold tracking-tight text-blue-900">اختبار تقنية الوسائط المتعددة</h1>
      </div>
      <div className="flex flex-col items-center md:items-end gap-2 text-sm font-medium w-full md:w-auto">
        <span className="text-slate-500 text-xs font-bold bg-slate-100 px-3 py-1 rounded-full border border-slate-200">
           قام بإعداده المهندس محمد أبوغفة
        </span>
        <div className="flex items-center gap-3 flex-wrap justify-center md:justify-end">
          <div className="bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-500"></span>
            <span>المحاضرة الثالثة: الصور والرسوم المتحركة</span>
          </div>
          {onReset && (
            <button onClick={onReset} className="text-slate-500 hover:text-red-500 transition-colors bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm hover:border-red-200 active:scale-95">
               إعادة ضبط 🔄
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
