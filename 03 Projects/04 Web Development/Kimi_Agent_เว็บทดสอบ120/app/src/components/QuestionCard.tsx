import { useState, useEffect } from 'react';
import type { Question } from '@/data/questions';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { CheckCircle, XCircle, AlertCircle, Code } from 'lucide-react';

interface QuestionCardProps {
  question: Question;
  questionNumber: number;
  onAnswer: (selectedIndex: number, isCorrect: boolean) => void;
  showResult?: boolean;
  answeredData?: { selected: number; correct: boolean } | null;
}

export function QuestionCard({ question, questionNumber, onAnswer, showResult = true, answeredData }: QuestionCardProps) {
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(answeredData?.selected ?? null);
  const [hasAnswered, setHasAnswered] = useState(answeredData !== null);

  // Reset state when question changes
  useEffect(() => {
    setSelectedAnswer(answeredData?.selected ?? null);
    setHasAnswered(answeredData !== null);
  }, [question.id, answeredData]);

  const handleSelect = (index: number) => {
    if (hasAnswered) return;
    
    setSelectedAnswer(index);
    setHasAnswered(true);
    onAnswer(index, index === question.correctAnswer);
  };

  const getOptionStyle = (index: number) => {
    if (!hasAnswered) {
      return 'border-gray-200 hover:border-blue-400 hover:bg-blue-50';
    }
    
    if (index === question.correctAnswer) {
      return 'border-green-500 bg-green-50';
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return 'border-red-500 bg-red-50';
    }
    
    return 'border-gray-200 opacity-50';
  };

  const getOptionIcon = (index: number) => {
    if (!hasAnswered) return null;
    
    if (index === question.correctAnswer) {
      return <CheckCircle className="w-5 h-5 text-green-600" />;
    }
    
    if (index === selectedAnswer && index !== question.correctAnswer) {
      return <XCircle className="w-5 h-5 text-red-600" />;
    }
    
    return null;
  };

  const getCategoryColor = (category: string) => {
    const colors: Record<string, string> = {
      'Programming Fundamentals (Python)': 'bg-blue-100 text-blue-800',
      'Command Line (Linux/Unix)': 'bg-green-100 text-green-800',
      'Git Basics': 'bg-orange-100 text-orange-800',
      'Vim Basics': 'bg-purple-100 text-purple-800',
      'Log Reading & Basic Analysis': 'bg-red-100 text-red-800'
    };
    return colors[category] || 'bg-gray-100 text-gray-800';
  };

  return (
    <Card className="w-full mb-6 shadow-lg">
      <CardHeader className="pb-4">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline" className="text-sm font-medium">
            ข้อที่ {questionNumber}
          </Badge>
          <Badge className={`${getCategoryColor(question.category)} text-xs`}>
            {question.category}
          </Badge>
        </div>
        <CardTitle className="text-lg leading-relaxed">
          {question.question}
        </CardTitle>
      </CardHeader>
      
      <CardContent className="space-y-4">
        {question.code && (
          <div className="bg-gray-900 text-gray-100 p-4 rounded-lg font-mono text-sm overflow-x-auto">
            <div className="flex items-center gap-2 mb-2 text-gray-400">
              <Code className="w-4 h-4" />
              <span className="text-xs">Code</span>
            </div>
            <pre className="whitespace-pre-wrap">{question.code}</pre>
          </div>
        )}

        <div className="space-y-2">
          {question.options.map((option, index) => (
            <button
              key={index}
              onClick={() => handleSelect(index)}
              disabled={hasAnswered}
              className={`w-full p-4 text-left border-2 rounded-lg transition-all duration-200 flex items-center justify-between group
                ${getOptionStyle(index)}
                ${!hasAnswered ? 'cursor-pointer' : 'cursor-default'}
              `}
            >
              <span className="flex items-center gap-3">
                <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium
                  ${hasAnswered && index === question.correctAnswer ? 'bg-green-200 text-green-800' : 
                    hasAnswered && index === selectedAnswer && index !== question.correctAnswer ? 'bg-red-200 text-red-800' :
                    'bg-gray-100 text-gray-700'}
                `}>
                  {String.fromCharCode(65 + index)}
                </span>
                <span className="text-base">{option}</span>
              </span>
              {getOptionIcon(index)}
            </button>
          ))}
        </div>

        {hasAnswered && showResult && (
          <div className={`mt-4 p-4 rounded-lg ${
            selectedAnswer === question.correctAnswer 
              ? 'bg-green-50 border border-green-200' 
              : 'bg-red-50 border border-red-200'
          }`}>
            <div className="flex items-start gap-3">
              {selectedAnswer === question.correctAnswer ? (
                <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
              ) : (
                <AlertCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
              )}
              <div>
                <p className={`font-medium mb-1 ${
                  selectedAnswer === question.correctAnswer ? 'text-green-800' : 'text-red-800'
                }`}>
                  {selectedAnswer === question.correctAnswer ? 'ถูกต้อง!' : 'ผิด!'}
                </p>
                <p className="text-gray-700 text-sm leading-relaxed">
                  {question.explanation}
                </p>
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
