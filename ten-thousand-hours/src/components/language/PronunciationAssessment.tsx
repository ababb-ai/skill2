"use client";

import { useState, useRef, useEffect } from "react";
import { Mic, MicOff, Volume2, RotateCcw, CheckCircle, AlertCircle } from "lucide-react";

interface PronunciationResult {
  score: number;
  feedback: string;
  suggestions: string[];
  isRecording: boolean;
}

const PronunciationAssessment = () => {
  const [isRecording, setIsRecording] = useState(false);
  const [currentWord, setCurrentWord] = useState("Hello");
  const [result, setResult] = useState<PronunciationResult | null>(null);
  const [audioBlob, setAudioBlob] = useState<Blob | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  const practiceWords = [
    "Hello", "Beautiful", "Pronunciation", "Language", "Communication",
    "Welcome", "Practice", "Progress", "Challenge", "Success"
  ];

  useEffect(() => {
    return () => {
      if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
        mediaRecorderRef.current.stop();
      }
    };
  }, []);

  const startRecording = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const mediaRecorder = new MediaRecorder(stream);
      mediaRecorderRef.current = mediaRecorder;
      
      const chunks: Blob[] = [];
      mediaRecorder.ondataavailable = (event) => {
        if (event.data.size > 0) {
          chunks.push(event.data);
        }
      };

      mediaRecorder.onstop = () => {
        const blob = new Blob(chunks, { type: "audio/wav" });
        setAudioBlob(blob);
        stream.getTracks().forEach(track => track.stop());
        analyzePronunciation(blob);
      };

      mediaRecorder.start();
      setIsRecording(true);
      setResult(null);
    } catch (error) {
      console.error("Error accessing microphone:", error);
      alert("无法访问麦克风，请检查权限设置");
    }
  };

  const stopRecording = () => {
    if (mediaRecorderRef.current && mediaRecorderRef.current.state === "recording") {
      mediaRecorderRef.current.stop();
      setIsRecording(false);
    }
  };

  const analyzePronunciation = (audioBlob: Blob) => {
    setIsProcessing(true);
    
    // 模拟发音评估API调用
    setTimeout(() => {
      const randomScore = Math.floor(Math.random() * 30) + 70; // 70-100分
      const score = randomScore;
      
      let feedback = "";
      let suggestions: string[] = [];
      
      if (score >= 90) {
        feedback = "发音非常棒！几乎和母语者一样";
        suggestions = ["继续保持", "可以尝试更难的词汇"];
      } else if (score >= 80) {
        feedback = "发音很好，还有进步空间";
        suggestions = ["注意重音位置", "练习元音发音"];
      } else {
        feedback = "发音需要一些改进";
        suggestions = ["多听标准发音", "练习口型", "注意语调"];
      }

      setResult({
        score,
        feedback,
        suggestions,
        isRecording: false
      });
      setIsProcessing(false);
    }, 2000);
  };

  const playRecording = () => {
    if (audioBlob && audioRef.current) {
      const audioUrl = URL.createObjectURL(audioBlob);
      audioRef.current.src = audioUrl;
      audioRef.current.play();
    }
  };

  const resetRecording = () => {
    setAudioBlob(null);
    setResult(null);
    setIsRecording(false);
    setIsProcessing(false);
  };

  const selectNewWord = () => {
    const randomIndex = Math.floor(Math.random() * practiceWords.length);
    setCurrentWord(practiceWords[randomIndex]);
    resetRecording();
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600 bg-green-100";
    if (score >= 80) return "text-blue-600 bg-blue-100";
    if (score >= 70) return "text-yellow-600 bg-yellow-100";
    return "text-red-600 bg-red-100";
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-xl font-bold text-gray-900">发音评估和纠正</h3>
        <Volume2 className="h-5 w-5 text-indigo-500" />
      </div>

      {/* 当前练习词汇 */}
      <div className="text-center mb-8">
        <div className="text-sm text-gray-600 mb-2">请朗读以下单词：</div>
        <div className="text-3xl font-bold text-indigo-600 mb-4">{currentWord}</div>
        <button
          onClick={selectNewWord}
          className="text-sm text-gray-500 hover:text-indigo-600 transition-colors"
        >
          换一个词
        </button>
      </div>

      {/* 录音控制 */}
      <div className="flex justify-center mb-6">
        {!isRecording ? (
          <button
            onClick={startRecording}
            className="flex items-center justify-center w-16 h-16 bg-red-500 hover:bg-red-600 rounded-full text-white transition-all duration-200 shadow-lg button-hover"
          >
            <Mic className="h-8 w-8" />
          </button>
        ) : (
          <button
            onClick={stopRecording}
            className="flex items-center justify-center w-16 h-16 bg-gray-700 hover:bg-gray-800 rounded-full text-white transition-all duration-200 shadow-lg recording-indicator"
          >
            <MicOff className="h-8 w-8" />
          </button>
        )}
      </div>

      {/* 录音状态 */}
      <div className="text-center mb-6">
        {isRecording ? (
          <div className="flex items-center justify-center text-red-500">
            <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse mr-2"></div>
            正在录音...
          </div>
        ) : isProcessing ? (
          <div className="flex items-center justify-center text-blue-500">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-spin mr-2"></div>
            正在分析发音...
          </div>
        ) : (
          <div className="text-gray-500">点击红色按钮开始录音</div>
        )}
      </div>

      {/* 评估结果 */}
      {result && (
        <div className="space-y-4 animate-in tab-content">
          {/* 分数 */}
          <div className={`text-center p-4 rounded-lg ${getScoreColor(result.score)}`}>
            <div className="text-2xl font-bold mb-1">{result.score}分</div>
            <div className="text-sm">{result.feedback}</div>
          </div>

          {/* 改进建议 */}
          {result.suggestions.length > 0 && (
            <div className="bg-blue-50 rounded-lg p-4">
              <div className="flex items-center mb-2">
                <AlertCircle className="h-4 w-4 text-blue-600 mr-2" />
                <span className="font-semibold text-blue-900">改进建议：</span>
              </div>
              <ul className="space-y-1">
                {result.suggestions.map((suggestion, index) => (
                  <li key={index} className="text-sm text-blue-800 flex items-start">
                    <CheckCircle className="h-3 w-3 text-blue-600 mr-1 mt-0.5 flex-shrink-0" />
                    {suggestion}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* 控制按钮 */}
          <div className="flex justify-center space-x-4">
            <button
              onClick={playRecording}
              className="flex items-center px-4 py-2 bg-indigo-100 text-indigo-700 rounded-lg hover:bg-indigo-200 transition-colors"
            >
              <Volume2 className="h-4 w-4 mr-2" />
              播放录音
            </button>
            <button
              onClick={resetRecording}
              className="flex items-center px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <RotateCcw className="h-4 w-4 mr-2" />
              重新录制
            </button>
          </div>
        </div>
      )}

      {/* 隐藏的音频元素 */}
      <audio ref={audioRef} className="hidden" />
    </div>
  );
};

export default PronunciationAssessment;