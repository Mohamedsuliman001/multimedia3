export default function ProgressBar({ current, total }) {
  const percentage = Math.round(((current - 1) / total) * 100) || 0;
  return (
    <div className="w-full mb-6">
      <div className="flex justify-between text-sm text-gray-600 mb-2 font-medium">
        <span>السؤال {current} من {total}</span>
        <span>{Math.round((current / total) * 100)}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden shadow-inner">
        <div 
          className="bg-blue-500 h-2.5 rounded-full transition-all duration-300 ease-out" 
          style={{ width: `${percentage}%` }}
        ></div>
      </div>
    </div>
  );
}
