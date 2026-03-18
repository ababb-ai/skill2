"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Mail, Lock, Phone, Eye, EyeOff, CheckCircle, LogIn } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";


// 表单验证规则
const registerSchema = z.object({
  userAccount: z
    .string()
    .min(4, "账号至少需要4个字符")
    .max(16, "账号最多16个字符")
    .regex(/^[a-zA-Z0-9]+$/, "账号只能包含字母和数字"),
  userName: z
    .string()
    .min(1, "昵称不能为空"),
  userPassword: z
    .string()
    .min(8, "密码至少需要8个字符")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]).*$/,
      "密码必须包含大小写字母和特殊符号"
    ),
  checkPassword: z
    .string()
    .min(1, "请确认密码"),
  agreement: z
    .boolean()
    .refine((val) => val === true, "请同意用户协议和隐私政策")
}).refine((data) => data.userPassword === data.checkPassword, {
  message: "两次输入的密码不一致",
  path: ["checkPassword"]
});

type RegisterFormData = z.infer<typeof registerSchema>;

interface RegisterFormProps {
  onSuccess?: () => void;
  onSwitchToLogin?: () => void;
}

export default function RegisterForm({ onSuccess, onSwitchToLogin }: RegisterFormProps) {
  const { register: registerUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { register, handleSubmit, formState: { errors }, watch, reset } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema)
  });

  const passwordValue = watch("userPassword");

  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const onSubmit = async (data: RegisterFormData) => {
    setIsLoading(true);
    
    try {
      const success = await registerUser(data.userAccount, data.userName, data.userPassword, data.checkPassword);
      
      if (success) {
        console.log("注册成功:", data);
        setShowSuccessModal(true);
        reset();
      } else {
        console.error("注册失败");
        // Optionally handle errors properly
      }
    } catch (error) {
      console.error("注册异常:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleImmediateLogin = () => {
    setShowSuccessModal(false);
    if (onSwitchToLogin) {
      onSwitchToLogin();
    }
  };

  const handleBackToHome = () => {
    setShowSuccessModal(false);
    // 导航到首页
    window.location.href = '/';
  };

  const getPasswordStrength = (password: string) => {
    if (!password) return { level: 0, text: "", color: "" };
    
    let score = 0;
    if (password.length >= 8) score++;
    if (password.length >= 12) score++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) score++;
    if (/\d/.test(password)) score++;
    if (/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) score++;
    
    const levels = [
      { level: 0, text: "弱", color: "bg-red-500" },
      { level: 1, text: "弱", color: "bg-red-500" },
      { level: 2, text: "中", color: "bg-yellow-500" },
      { level: 3, text: "强", color: "bg-blue-500" },
      { level: 4, text: "很强", color: "bg-green-500" },
      { level: 5, text: "极强", color: "bg-green-600" }
    ];
    
    return levels[Math.min(score, 5)];
  };

  const passwordStrength = getPasswordStrength(passwordValue || "");

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">创建账户</h2>
        <p className="text-gray-600">加入一万小时技能挑战社区</p>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* 账号 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            账号
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register("userAccount")}
              type="text"
              className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors
                ${errors.userAccount ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"}
              `}
              placeholder="4-16位字母数字组合"
            />
          </div>
          {errors.userAccount && (
            <p className="mt-1 text-sm text-red-600 flex items-center space-x-1">
              <span>{errors.userAccount.message}</span>
            </p>
          )}
        </div>

        {/* 昵称 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            昵称
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register("userName")}
              type="text"
              className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors
                ${errors.userName ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"}
              `}
              placeholder="请输入昵称"
            />
          </div>
          {errors.userName && (
            <p className="mt-1 text-sm text-red-600">{errors.userName.message}</p>
          )}
        </div>

        {/* 密码 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            密码
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register("userPassword")}
              type={showPassword ? "text" : "password"}
              className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors
                ${errors.userPassword ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"}
              `}
              placeholder="至少8位含大小写字母和特殊符号"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
          
          {/* 密码强度指示器 */}
          {passwordValue && (
            <div className="mt-2">
              <div className="flex items-center justify-between mb-1">
                <span className="text-xs text-gray-600">密码强度</span>
                <span className={`text-xs font-medium ${
                  passwordStrength.level <= 1 ? "text-red-600" :
                  passwordStrength.level <= 2 ? "text-yellow-600" :
                  "text-green-600"
                }`}>
                  {passwordStrength.text}
                </span>
              </div>
              <div className="flex gap-1 h-1.5 w-full bg-gray-200 rounded-full overflow-hidden">
                {[1, 2, 3, 4, 5].map((level) => (
                  <div 
                    key={level} 
                    className={`flex-1 ${passwordStrength.level >= level ? passwordStrength.color : 'bg-transparent'}`}
                  ></div>
                ))}
              </div>
            </div>
          )}
          
          {errors.userPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.userPassword.message}</p>
          )}
        </div>

        {/* 确认密码 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            确认密码
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register("checkPassword")}
              type={showConfirmPassword ? "text" : "password"}
              className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors
                ${errors.checkPassword ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"}
              `}
              placeholder="请再次输入密码"
            />
            <button
              type="button"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center"
            >
              {showConfirmPassword ? (
                <EyeOff className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              ) : (
                <Eye className="h-5 w-5 text-gray-400 hover:text-gray-600" />
              )}
            </button>
          </div>
          {errors.checkPassword && (
            <p className="mt-1 text-sm text-red-600">{errors.checkPassword.message}</p>
          )}
        </div>



        {/* 用户协议 */}
        <div>
          <label className="flex items-start space-x-3 cursor-pointer">
            <input
              {...register("agreement")}
              type="checkbox"
              className={`mt-1 h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500
                ${errors.agreement ? "border-red-300" : ""}
              `}
            />
            <span className={`text-sm ${
              errors.agreement ? "text-red-600" : "text-gray-700"
            }`}>
              我已阅读并同意
              <a href="#" className="text-orange-600 hover:text-orange-700 mx-1">
                用户协议
              </a>
              和
              <a href="#" className="text-orange-600 hover:text-orange-700 mx-1">
                隐私政策
              </a>
            </span>
          </label>
          {errors.agreement && (
            <p className="mt-1 text-sm text-red-600">{errors.agreement.message}</p>
          )}
        </div>

        {/* 提交按钮 */}
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
              <span>注册中...</span>
            </>
          ) : (
            <>
              <CheckCircle className="h-5 w-5" />
              <span>创建账户</span>
            </>
          )}
        </button>

        {/* 切换到登录 */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            已有账户？
            <button
              type="button"
              onClick={onSwitchToLogin}
              className="ml-1 text-orange-600 hover:text-orange-700 font-medium"
            >
              立即登录
            </button>
          </p>
        </div>
      </form>

      {/* 注册成功弹窗 */}
      {showSuccessModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full p-6">
            <div className="text-center">
              {/* 成功图标 */}
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
                <CheckCircle className="h-8 w-8 text-green-600" />
              </div>
              
              <h3 className="text-xl font-bold text-gray-900 mb-2">注册成功！</h3>
              <p className="text-gray-600 mb-6">
                恭喜您成功加入一万小时技能挑战社区
              </p>
              
              {/* 按钮组 */}
              <div className="space-y-3">
                <button
                  onClick={handleImmediateLogin}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-orange-500 text-white font-medium rounded-lg hover:bg-orange-600 transition-colors"
                >
                  <LogIn className="h-5 w-5" />
                  <span>立即登录</span>
                </button>
                
                <button
                  onClick={handleBackToHome}
                  className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gray-100 text-gray-700 font-medium rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                    <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
                  </svg>
                  <span>返回首页</span>
                </button>
              </div>
              
              <p className="text-sm text-gray-500 mt-4">
                您也可以稍后在首页点击登录按钮进行登录
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}