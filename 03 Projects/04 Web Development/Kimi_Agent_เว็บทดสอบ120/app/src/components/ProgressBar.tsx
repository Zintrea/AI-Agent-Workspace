import { Progress } from '@/components/ui/progress';

interface ProgressBarProps {
  current: number;
  total: number;
  correct: number;
  incorrect: number;
}

export function ProgressBar({ current, total, correct, incorrect }: ProgressBarProps) {
  const progress = (current / total) * 100;
  
  return (
    <div className="w-full bg-white p-4 rounded-lg shadow-md mb-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-gray-700">
          ความคืบหน้า: {current} / {total} ข้อ
        </span>
        <div className="flex items-center gap-4">
          <span className="text-sm text-green-600 font-medium">
            ถูก: {correct}
          </span>
          <span className="text-sm text-red-600 font-medium">
            ผิด: {incorrect}
          </span>
        </div>
      </div>
      <Progress value={progress} className="h-2" />
      <div className="flex justify-between mt-2 text-xs text-gray-500">
        <span>0%</span>
        <span>{Math.round(progress)}%</span>
        <span>100%</span>
      </div>
    </div>
  );
}
