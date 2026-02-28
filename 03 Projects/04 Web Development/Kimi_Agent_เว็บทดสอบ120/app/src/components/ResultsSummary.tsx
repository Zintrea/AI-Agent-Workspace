import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Trophy, RotateCcw, Target, CheckCircle, XCircle, HelpCircle } from 'lucide-react';

interface ResultsSummaryProps {
  total: number;
  correct: number;
  incorrect: number;
  onRestart: () => void;
  onReview: () => void;
}

export function ResultsSummary({ total, correct, incorrect, onRestart, onReview }: ResultsSummaryProps) {
  const percentage = total > 0 ? Math.round((correct / total) * 100) : 0;
  const unanswered = total - correct - incorrect;
  
  const getGrade = (pct: number) => {
    if (pct >= 80) return { text: 'ยอดเยี่ยม!', color: 'text-green-600', bgColor: 'bg-green-100' };
    if (pct >= 60) return { text: 'ดีมาก!', color: 'text-blue-600', bgColor: 'bg-blue-100' };
    if (pct >= 40) return { text: 'ผ่าน', color: 'text-yellow-600', bgColor: 'bg-yellow-100' };
    return { text: 'ต้องฝึกอีก', color: 'text-red-600', bgColor: 'bg-red-100' };
  };
  
  const grade = getGrade(percentage);

  return (
    <Card className="w-full shadow-lg">
      <CardHeader className="text-center pb-2">
        <div className="mx-auto w-20 h-20 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-4">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        <CardTitle className="text-2xl">สรุปผลการทดสอบ</CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-6">
        <div className={`text-center p-4 rounded-lg ${grade.bgColor}`}>
          <p className={`text-3xl font-bold ${grade.color}`}>{grade.text}</p>
          <p className="text-gray-600 mt-1">คะแนน {percentage}%</p>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-gray-600">คำถามทั้งหมด</span>
            <span className="font-medium">{total} ข้อ</span>
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <CheckCircle className="w-5 h-5 text-green-600" />
                <span className="text-gray-700">ถูกต้อง</span>
              </div>
              <span className="font-medium text-green-600">{correct} ข้อ</span>
            </div>
            <Progress value={(correct / total) * 100} className="h-2 bg-gray-200" />
          </div>
          
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <XCircle className="w-5 h-5 text-red-600" />
                <span className="text-gray-700">ผิด</span>
              </div>
              <span className="font-medium text-red-600">{incorrect} ข้อ</span>
            </div>
            <Progress value={(incorrect / total) * 100} className="h-2 bg-gray-200" />
          </div>
          
          {unanswered > 0 && (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <HelpCircle className="w-5 h-5 text-gray-400" />
                  <span className="text-gray-700">ยังไม่ได้ตอบ</span>
                </div>
                <span className="font-medium text-gray-500">{unanswered} ข้อ</span>
              </div>
              <Progress value={(unanswered / total) * 100} className="h-2 bg-gray-200" />
            </div>
          )}
        </div>
        
        <div className="grid grid-cols-2 gap-4 pt-4">
          <Button onClick={onRestart} variant="outline" className="w-full">
            <RotateCcw className="w-4 h-4 mr-2" />
            เริ่มใหม่
          </Button>
          <Button onClick={onReview} className="w-full">
            <Target className="w-4 h-4 mr-2" />
            ทบทวนคำถาม
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
