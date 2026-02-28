import { useState, useMemo } from 'react';
import { questions, categories } from '@/data/questions';
import { QuestionCard } from '@/components/QuestionCard';
import { ProgressBar } from '@/components/ProgressBar';
import { CategoryFilter } from '@/components/CategoryFilter';
import { ResultsSummary } from '@/components/ResultsSummary';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { GraduationCap, Play, BookOpen, ChevronLeft, ChevronRight, RotateCcw } from 'lucide-react';

type AppState = 'welcome' | 'quiz' | 'results' | 'review';

function App() {
  const [appState, setAppState] = useState<AppState>('welcome');
  const [selectedCategories, setSelectedCategories] = useState<string[]>([...categories]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, { selected: number; correct: boolean }>>({});
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof questions>([]);

  const filteredQuestions = useMemo(() => {
    return questions.filter(q => selectedCategories.includes(q.category));
  }, [selectedCategories]);

  const currentQuestions = appState === 'review' ? filteredQuestions : shuffledQuestions;
  const currentQuestion = currentQuestions[currentQuestionIndex];

  const stats = useMemo(() => {
    const answered = Object.values(answers);
    const correct = answered.filter(a => a.correct).length;
    const incorrect = answered.filter(a => !a.correct).length;
    return { correct, incorrect, answered: answered.length };
  }, [answers]);

  const startQuiz = () => {
    if (selectedCategories.length === 0) return;
    
    // Shuffle questions
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
    setShuffledQuestions(shuffled);
    setCurrentQuestionIndex(0);
    setAnswers({});
    setAppState('quiz');
  };

  const handleAnswer = (selectedIndex: number, isCorrect: boolean) => {
    if (!currentQuestion) return;
    
    setAnswers(prev => ({
      ...prev,
      [currentQuestion.id]: { selected: selectedIndex, correct: isCorrect }
    }));
  };

  const goToNext = () => {
    if (currentQuestionIndex < currentQuestions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else if (appState === 'quiz') {
      setAppState('results');
    }
  };

  const goToPrevious = () => {
    if (currentQuestionIndex > 0) {
      setCurrentQuestionIndex(prev => prev - 1);
    }
  };

  const goToResults = () => {
    setAppState('results');
  };

  const restartQuiz = () => {
    setAppState('welcome');
    setCurrentQuestionIndex(0);
    setAnswers({});
    setShuffledQuestions([]);
  };

  const reviewQuestions = () => {
    setCurrentQuestionIndex(0);
    setAppState('review');
  };

  const jumpToQuestion = (index: number) => {
    setCurrentQuestionIndex(index);
  };

  // Welcome Screen
  if (appState === 'welcome') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-4xl mx-auto">
          <Card className="shadow-xl">
            <CardContent className="p-8 text-center">
              <div className="mx-auto w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6">
                <GraduationCap className="w-12 h-12 text-white" />
              </div>
              
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                แบบทดสอบวัดความสามารถพื้นฐาน
              </h1>
              <p className="text-lg text-gray-600 mb-6">
                สำหรับนักศึกษาวิศวกรรมคอมพิวเตอร์ ชั้นปีที่ 1-2
              </p>
              
              <div className="bg-blue-50 rounded-lg p-4 mb-6 text-left">
                <h3 className="font-medium text-blue-900 mb-2 flex items-center gap-2">
                  <BookOpen className="w-5 h-5" />
                  เนื้อหาที่ครอบคลุม
                </h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Programming Fundamentals (Python) - 30 ข้อ</li>
                  <li>• Command Line (Linux/Unix) - 30 ข้อ</li>
                  <li>• Git Basics - 25 ข้อ</li>
                  <li>• Vim Basics - 20 ข้อ</li>
                  <li>• Log Reading & Basic Analysis - 15 ข้อ</li>
                </ul>
              </div>

              <div className="mb-6">
                <CategoryFilter 
                  selectedCategories={selectedCategories}
                  onCategoryChange={setSelectedCategories}
                />
              </div>

              <Button 
                onClick={startQuiz} 
                disabled={selectedCategories.length === 0}
                className="w-full py-6 text-lg"
              >
                <Play className="w-5 h-5 mr-2" />
                เริ่มทำแบบทดสอบ ({filteredQuestions.length} ข้อ)
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    );
  }

  // Results Screen
  if (appState === 'results') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
        <div className="max-w-2xl mx-auto">
          <ResultsSummary
            total={shuffledQuestions.length}
            correct={stats.correct}
            incorrect={stats.incorrect}
            onRestart={restartQuiz}
            onReview={reviewQuestions}
          />
        </div>
      </div>
    );
  }

  // Quiz or Review Screen
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-4 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <Button variant="outline" onClick={restartQuiz} size="sm">
            <RotateCcw className="w-4 h-4 mr-2" />
            เริ่มใหม่
          </Button>
          <Badge variant="secondary" className="text-sm">
            {appState === 'review' ? 'โหมดทบทวน' : 'โหมดทดสอบ'}
          </Badge>
          {appState === 'quiz' && (
            <Button variant="outline" onClick={goToResults} size="sm">
              สรุปผล
            </Button>
          )}
        </div>

        {/* Progress Bar */}
        <ProgressBar
          current={currentQuestionIndex + 1}
          total={currentQuestions.length}
          correct={stats.correct}
          incorrect={stats.incorrect}
        />

        {/* Question Navigation Grid */}
        <div className="bg-white p-4 rounded-lg shadow-md mb-4">
          <p className="text-sm text-gray-600 mb-2">ไปยังข้อ:</p>
          <div className="flex flex-wrap gap-1">
            {currentQuestions.map((q, idx) => {
              const answer = answers[q.id];
              let bgColor = 'bg-gray-100 text-gray-600';
              if (answer) {
                bgColor = answer.correct ? 'bg-green-500 text-white' : 'bg-red-500 text-white';
              }
              if (idx === currentQuestionIndex) {
                bgColor = 'bg-blue-600 text-white ring-2 ring-blue-300';
              }
              
              return (
                <button
                  key={q.id}
                  onClick={() => jumpToQuestion(idx)}
                  className={`w-8 h-8 rounded text-xs font-medium transition-all ${bgColor}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>
        </div>

        {/* Question Card */}
        {currentQuestion && (
          <QuestionCard
            key={currentQuestion.id}
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            onAnswer={handleAnswer}
            showResult={true}
            answeredData={answers[currentQuestion.id] || null}
          />
        )}

        {/* Navigation Buttons */}
        <div className="flex justify-between mt-6">
          <Button
            variant="outline"
            onClick={goToPrevious}
            disabled={currentQuestionIndex === 0}
            className="flex items-center gap-2"
          >
            <ChevronLeft className="w-4 h-4" />
            ข้อก่อนหน้า
          </Button>
          
          <span className="text-gray-600 self-center">
            ข้อ {currentQuestionIndex + 1} จาก {currentQuestions.length}
          </span>
          
          <Button
            onClick={goToNext}
            disabled={currentQuestionIndex === currentQuestions.length - 1}
            className="flex items-center gap-2"
          >
            ข้อถัดไป
            <ChevronRight className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}

export default App;
