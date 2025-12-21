"use client";

import { useState, useEffect } from "react";
import { Shield, RefreshCw } from "lucide-react";

interface VerificationCodeProps {
  length?: number;
  onChange: (value: string) => void;
  onCodeGenerated?: (code: string) => void;
  error?: string;
}

export default function VerificationCode({ length = 6, onChange, onCodeGenerated, error }: VerificationCodeProps) {
  const [code, setCode] = useState<string[]>(new Array(length).fill(""));
  const [isLoading, setIsLoading] = useState(false);

  // 初始化时生成验证码
  useEffect(() => {
    const initialCode = generateRandomCode();
    setCode(initialCode.split(""));
    if (onCodeGenerated) {
      onCodeGenerated(initialCode);
    }
  }, [onCodeGenerated]);

  const generateRandomCode = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let newCode = "";
    for (let i = 0; i < length; i++) {
      newCode += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return newCode;
  };

  const refreshCode = () => {
    setIsLoading(true);
    setTimeout(() => {
      const newCode = generateRandomCode();
      setCode(newCode.split(""));
      setIsLoading(false);
      if (onCodeGenerated) {
        onCodeGenerated(newCode);
      }
    }, 300);
  };

  const handleInputChange = (index: number, value: string) => {
    if (value.length > 1) return;
    
    const newCode = [...code];
    newCode[index] = value.toUpperCase();
    setCode(newCode);
    
    if (onChange) {
      onChange(newCode.join(""));
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && !code[index] && index > 0) {
      const prevInput = document.getElementById(`code-input-${index - 1}`) as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
      }
    } else if (e.key === "ArrowLeft" && index > 0) {
      const prevInput = document.getElementById(`code-input-${index - 1}`) as HTMLInputElement;
      if (prevInput) {
        prevInput.focus();
      }
    } else if (e.key === "ArrowRight" && index < length - 1) {
      const nextInput = document.getElementById(`code-input-${index + 1}`) as HTMLInputElement;
      if (nextInput) {
        nextInput.focus();
      }
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData("text").slice(0, length).toUpperCase();
    const newCode = pastedData.padEnd(length, "").split("").slice(0, length);
    setCode(newCode);
    
    if (onChange) {
      onChange(newCode.join(""));
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-center">
        <div className="relative">
          <div className="bg-gradient-to-br from-orange-100 to-orange-200 p-6 rounded-xl border-2 border-orange-300 shadow-lg">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-orange-600" />
              <div className="flex space-x-2">
                {code.map((char, index) => (
                  <div
                    key={index}
                    className="w-8 h-12 bg-white rounded border border-orange-400 flex items-center justify-center font-mono font-bold text-lg text-orange-800 shadow-sm"
                  >
                    {char || "-"}
                  </div>
                ))}
              </div>
            </div>
          </div>
          
          <button
            onClick={refreshCode}
            disabled={isLoading}
            className="absolute -top-2 -right-2 p-2 bg-white rounded-full shadow-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
            title="刷新验证码"
          >
            <RefreshCw className={`h-4 w-4 text-orange-600 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>
      </div>

      <div className="flex items-center justify-center space-x-2">
        {code.map((_, index) => (
          <input
            key={index}
            id={`code-input-${index}`}
            type="text"
            maxLength={1}
            value={code[index]}
            onChange={(e) => handleInputChange(index, e.target.value)}
            onKeyDown={(e) => handleKeyDown(index, e)}
            onPaste={index === 0 ? handlePaste : undefined}
            className={`w-10 h-12 text-center text-lg font-mono font-bold border-2 rounded-lg transition-colors
              ${error 
                ? "border-red-300 bg-red-50 text-red-600 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent" 
                : "border-gray-300 bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              }
            `}
            placeholder="-"
          />
        ))}
      </div>

      {error && (
        <div className="text-center">
          <p className="text-sm text-red-600 flex items-center justify-center space-x-1">
            <span>{error}</span>
          </p>
        </div>
      )}

      <div className="text-center">
        <button
          onClick={refreshCode}
          disabled={isLoading}
          className="text-sm text-orange-600 hover:text-orange-700 transition-colors disabled:opacity-50"
        >
          看不清？换一个
        </button>
      </div>
    </div>
  );
}