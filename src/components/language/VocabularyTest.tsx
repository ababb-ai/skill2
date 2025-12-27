"use client";

import { useState, useEffect } from "react";
import { BookOpen, CheckCircle, XCircle, TrendingUp, Clock, Award, RefreshCw } from "lucide-react";

interface Question {
  word: string;
  definition: string;
  options: string[];
  correctAnswer: number;
  difficulty: 'easy' | 'medium' | 'hard';
}

interface TestResult {
  score: number;
  totalQuestions: number;
  correctAnswers: number;
  timeSpent: number;
  level: string;
}

const VocabularyTest = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [testResults, setTestResults] = useState<TestResult | null>(null);
  const [isTestActive, setIsTestActive] = useState(false);
  const [startTime, setStartTime] = useState<number>(0);
  const [answers, setAnswers] = useState<number[]>([]);
  const [difficulty, setDifficulty] = useState<'easy' | 'medium' | 'hard'>('easy');

  const vocabularyDatabase: Question[] = [
    {
      word: "happy",
      definition: "快乐的；高兴的",
      options: ["悲伤的", "快乐的", "愤怒的", "疲惫的"],
      correctAnswer: 1,
      difficulty: 'easy'
    },
    {
      word: "book",
      definition: "书籍；本子",
      options: ["笔", "书", "桌子", "椅子"],
      correctAnswer: 1,
      difficulty: 'easy'
    },
    {
      word: "run",
      definition: "跑步；运行",
      options: ["走路", "跑步", "坐着", "睡觉"],
      correctAnswer: 1,
      difficulty: 'easy'
    },
    {
      word: "water",
      definition: "水；浇水",
      options: ["火", "水", "土", "空气"],
      correctAnswer: 1,
      difficulty: 'easy'
    },
    {
      word: "friend",
      definition: "朋友；友人",
      options: ["敌人", "陌生人", "朋友", "家人"],
      correctAnswer: 2,
      difficulty: 'easy'
    },
    {
      word: "ephemeral",
      definition: "持续时间很短的；短暂的",
      options: ["永恒的", "短暂的", "重要的", "困难的"],
      correctAnswer: 1,
      difficulty: 'hard'
    },
    {
      word: "ubiquitous",
      definition: "无处不在的；普遍存在的",
      options: ["稀有的", "昂贵的", "无处不在的", "古老的"],
      correctAnswer: 2,
      difficulty: 'hard'
    },
    {
      word: "eloquent",
      definition: "雄辩的；有说服力的",
      options: ["沉默的", "雄辩的", "愤怒的", "困惑的"],
      correctAnswer: 1,
      difficulty: 'medium'
    },
    {
      word: "paradigm",
      definition: "范式；模式",
      options: ["问题", "解决方案", "范式", "结果"],
      correctAnswer: 2,
      difficulty: 'medium'
    },
    {
      word: "resilient",
      definition: "有弹性的；能迅速恢复的",
      options: ["脆弱的", "强壮的", "有弹性的", "缓慢的"],
      correctAnswer: 2,
      difficulty: 'easy'
    },
    {
      word: "meticulous",
      definition: "一丝不苟的；非常仔细的",
      options: ["粗心的", "一丝不苟的", "快速的", "懒惰的"],
      correctAnswer: 1,
      difficulty: 'medium'
    },
    {
      word: "ambivalent",
      definition: "矛盾的；有矛盾情感的",
      options: ["确定的", "矛盾的", "兴奋的", "悲伤的"],
      correctAnswer: 1,
      difficulty: 'hard'
    },
    {
      word: "pragmatic",
      definition: "务实的；实用的",
      options: ["理想的", "务实的", "艺术的", "理论的"],
      correctAnswer: 1,
      difficulty: 'medium'
    },
    {
      word: "serendipity",
      definition: "意外发现珍奇事物的运气",
      options: ["坏运气", "计划", "意外好运", "努力"],
      correctAnswer: 2,
      difficulty: 'hard'
    },
    {
      word: "tenacious",
      definition: "顽强的；坚韧不拔的",
      options: ["软弱的", "顽强的", "聪明的", "友好的"],
      correctAnswer: 1,
      difficulty: 'medium'
    }
  ];

  const [questions, setQuestions] = useState<Question[]>([]);

  useEffect(() => {
    // 随机选择5道题
    const shuffled = [...vocabularyDatabase].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 5));
  }, []);

  const startTest = () => {
    // 根据选择的难度过滤题目
    const filteredQuestions = vocabularyDatabase.filter(q => q.difficulty === difficulty);
    const shuffled = [...filteredQuestions].sort(() => Math.random() - 0.5);
    setQuestions(shuffled.slice(0, 5));
    
    setIsTestActive(true);
    setCurrentQuestionIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setAnswers([]);
    setStartTime(Date.now());
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (showResult) return;
    
    setSelectedAnswer(answerIndex);
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = answerIndex;
    setAnswers(newAnswers);
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setSelectedAnswer(answers[currentQuestionIndex + 1] || null);
      setShowResult(false);
    } else {
      finishTest();
    }
  };

  const finishTest = () => {
    const endTime = Date.now();
    const timeSpent = Math.round((endTime - startTime) / 1000);
    
    let correctAnswers = 0;
    answers.forEach((answer, index) => {
      if (answer === questions[index].correctAnswer) {
        correctAnswers++;
      }
    });

    const score = Math.round((correctAnswers / questions.length) * 100);
    
    let level = '';
    if (score >= 90) level = '词汇大师';
    else if (score >= 80) level = '词汇高手';
    else if (score >= 70) level = '词汇达人';
    else if (score >= 60) level = '词汇学徒';
    else level = '词汇新手';

    setTestResults({
      score,
      totalQuestions: questions.length,
      correctAnswers,
      timeSpent,
      level
    });

    setShowResult(true);
    setIsTestActive(false);
  };

  const submitAnswer = () => {
    if (selectedAnswer === null) return;
    
    setShowResult(true);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'easy': return 'bg-green-100 text-green-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'hard': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getLevelColor = (level: string) => {
    if (level.includes('大师')) return 'text-purple-600';
    if (level.includes('高手')) return 'text-blue-600';
    if (level.includes('达人')) return 'text-green-600';
    if (level.includes('学徒')) return 'text-yellow-600';
    return 'text-gray-600';
  };

  if (!isTestActive && !testResults) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">词汇量测试和拓展</h3>
          <BookOpen className="h-5 w-5 text-indigo-500" />
        </div>

        <div className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              选择难度等级
            </label>
            <div className="grid grid-cols-3 gap-3">
              <button
                onClick={() => setDifficulty('easy')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  difficulty === 'easy'
                    ? 'border-green-500 bg-green-50 text-green-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">初级</div>
                <div className="text-sm text-gray-500">基础词汇</div>
              </button>
              <button
                onClick={() => setDifficulty('medium')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  difficulty === 'medium'
                    ? 'border-yellow-500 bg-yellow-50 text-yellow-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">中级</div>
                <div className="text-sm text-gray-500">常用词汇</div>
              </button>
              <button
                onClick={() => setDifficulty('hard')}
                className={`p-4 rounded-lg border-2 transition-all ${
                  difficulty === 'hard'
                    ? 'border-red-500 bg-red-50 text-red-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="font-medium">高级</div>
                <div className="text-sm text-gray-500">进阶词汇</div>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center space-y-6">
          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6">
            <Award className="h-12 w-12 text-indigo-600 mx-auto mb-4" />
            <h4 className="text-lg font-semibold text-gray-900 mb-2">词汇水平测试</h4>
            <p className="text-gray-600 mb-4">
              通过5道精心设计的词汇题目，测试你的英语词汇量水平
            </p>
            <div className="grid grid-cols-3 gap-4 text-sm">
              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-green-600">简单</div>
                <div className="text-gray-500">基础词汇</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-yellow-600">中等</div>
                <div className="text-gray-500">进阶词汇</div>
              </div>
              <div className="bg-white rounded-lg p-3">
                <div className="font-semibold text-red-600">困难</div>
                <div className="text-gray-500">高级词汇</div>
              </div>
            </div>
          </div>

          <button
            onClick={startTest}
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <TrendingUp className="mr-2 h-5 w-5" />
            开始测试
          </button>

          <div className="text-sm text-gray-500">
            预计用时：5-8分钟
          </div>
        </div>
      </div>
    );
  }

  if (testResults) {
    return (
      <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-gray-900">测试结果</h3>
          <Award className="h-5 w-5 text-indigo-500" />
        </div>

        <div className="text-center space-y-6">
          <div className={`text-3xl font-bold ${getLevelColor(testResults.level)}`}>
            {testResults.level}
          </div>

          <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6">
            <div className="text-4xl font-bold text-indigo-600 mb-2">
              {testResults.score}分
            </div>
            <div className="text-gray-600">
              答对 {testResults.correctAnswers}/{testResults.totalQuestions} 题
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <Clock className="h-5 w-5 text-gray-500 mx-auto mb-2" />
              <div className="text-sm text-gray-500">用时</div>
              <div className="font-semibold">{testResults.timeSpent}秒</div>
            </div>
            <div className="bg-white rounded-lg p-4 border border-gray-200">
              <TrendingUp className="h-5 w-5 text-gray-500 mx-auto mb-2" />
              <div className="text-sm text-gray-500">正确率</div>
              <div className="font-semibold">{testResults.score}%</div>
            </div>
          </div>

          {/* 答题回顾 */}
          <div className="text-left space-y-3">
            <h4 className="font-semibold text-gray-900">答题回顾：</h4>
            {questions.map((question, index) => {
              const userAnswer = answers[index];
              const isCorrect = userAnswer === question.correctAnswer;
              
              return (
                <div key={index} className="bg-gray-50 rounded-lg p-3">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-gray-900">题目 {index + 1}: {question.word}</span>
                    {isCorrect ? (
                      <CheckCircle className="h-4 w-4 text-green-600" />
                    ) : (
                      <XCircle className="h-4 w-4 text-red-600" />
                    )}
                  </div>
                  <div className="text-sm text-gray-600">
                    正确答案：{question.options[question.correctAnswer]}
                  </div>
                  {!isCorrect && userAnswer !== undefined && (
                    <div className="text-sm text-red-600">
                      你的答案：{question.options[userAnswer]}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <button
            onClick={startTest}
            className="inline-flex items-center px-6 py-3 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            <RefreshCw className="mr-2 h-5 w-5" />
            重新测试
          </button>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">词汇量测试</h3>
        <BookOpen className="h-5 w-5 text-indigo-500" />
      </div>

      {/* 进度条 */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-600">题目 {currentQuestionIndex + 1}/{questions.length}</span>
          <span className={`text-xs px-2 py-1 rounded-full ${getDifficultyColor(currentQuestion.difficulty)}`}>
            {currentQuestion.difficulty === 'easy' ? '简单' : 
             currentQuestion.difficulty === 'medium' ? '中等' : '困难'}
          </span>
        </div>
        <div className="w-full bg-gray-200 rounded-full h-2">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-300 progress-bar"
            style={{ width: `${((currentQuestionIndex + 1) / questions.length) * 100}%` }}
          ></div>
        </div>
      </div>

      {/* 题目 */}
      <div className="mb-6">
        <div className="bg-gradient-to-r from-indigo-50 to-blue-50 rounded-lg p-6 mb-4">
          <div className="text-2xl font-bold text-indigo-600 mb-2">
            {currentQuestion.word}
          </div>
          <div className="text-gray-700">
            选择正确的中文释义：{currentQuestion.definition}
          </div>
        </div>

        {/* 选项 */}
        <div className="space-y-3">
          {currentQuestion.options.map((option, index) => {
            let buttonClass = "w-full text-left p-4 rounded-lg border-2 transition-all duration-200 ";
            
            if (showResult) {
              if (index === currentQuestion.correctAnswer) {
                buttonClass += "bg-green-50 border-green-500 text-green-800";
              } else if (index === selectedAnswer && index !== currentQuestion.correctAnswer) {
                buttonClass += "bg-red-50 border-red-500 text-red-800";
              } else {
                buttonClass += "bg-gray-50 border-gray-200 text-gray-600";
              }
            } else if (selectedAnswer === index) {
              buttonClass += "bg-indigo-50 border-indigo-500 text-indigo-800";
            } else {
              buttonClass += "bg-white border-gray-200 hover:bg-gray-50 hover:border-gray-300";
            }

            return (
              <button
                key={index}
                onClick={() => handleAnswerSelect(index)}
                disabled={showResult}
                className={`${buttonClass} button-hover`}
              >
                <div className="flex items-center">
                  <div className="w-6 h-6 rounded-full border-2 border-current mr-3 flex items-center justify-center">
                    {showResult && index === currentQuestion.correctAnswer && (
                      <CheckCircle className="h-4 w-4" />
                    )}
                    {showResult && index === selectedAnswer && index !== currentQuestion.correctAnswer && (
                      <XCircle className="h-4 w-4" />
                    )}
                  </div>
                  <span>{option}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* 控制按钮 */}
      <div className="flex justify-between">
        {!showResult ? (
          <button
            onClick={submitAnswer}
            disabled={selectedAnswer === null}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
          >
            提交答案
          </button>
        ) : (
          <button
            onClick={nextQuestion}
            className="px-6 py-2 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 transition-colors"
          >
            {currentQuestionIndex < questions.length - 1 ? '下一题' : '完成测试'}
          </button>
        )}
      </div>
    </div>
  );
};

export default VocabularyTest;