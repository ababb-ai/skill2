"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, Lock, Eye, EyeOff, LogIn, AlertCircle } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";


// 表单验证规则
const loginSchema = z.object({
  username: z
    .string()
    .min(1, "请输入用户名或邮箱"),
  password: z
    .string()
    .min(1, "请输入密码"),
  rememberMe: z.boolean().optional()
});

type LoginFormData = z.infer<typeof loginSchema>;

interface LoginFormProps {
  onSuccess?: () => void;
  onSwitchToRegister?: () => void;
  onForgotPassword?: () => void;
}

export default function LoginForm({ onSuccess, onSwitchToRegister, onForgotPassword }: LoginFormProps) {
  const { login: loginUser } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [loginError, setLoginError] = useState("");

  const { register, handleSubmit, formState: { errors }, reset, setValue, watch } = useForm<LoginFormData>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      rememberMe: false
    }
  });

  const rememberMeValue = watch("rememberMe");

  const onSubmit = async (data: LoginFormData) => {
    setIsLoading(true);
    setLoginError("");
    
    try {
      // 首先检查是否是注册用户
      let isValidUser = false;
      let userData: any = null;
      
      if (typeof window !== 'undefined') {
        const registeredUsers = JSON.parse(localStorage.getItem('registeredUsers') || '[]');
        const user = registeredUsers.find((u: any) => 
          (u.username === data.username || u.email === data.username) && 
          u.password === data.password
        );
        
        if (user) {
          isValidUser = true;
          userData = {
            id: user.id,
            username: user.username,
            email: user.email,
            avatar: '',
            skillLevel: 1,
            totalHours: 0,
            joinedDate: user.joinedDate
          };
        }
      }
      
      // 如果不是注册用户，检查是否是演示或admin账户
      if (!isValidUser) {
        const success = await loginUser(data.username, data.password);
        
        if (success) {
          console.log("登录成功:", data);
          
          // 保存记住登录状态
          if (data.rememberMe) {
            localStorage.setItem("rememberMe", "true");
            localStorage.setItem("username", data.username);
          } else {
            localStorage.removeItem("rememberMe");
            localStorage.removeItem("username");
          }
          
          if (onSuccess) {
            onSuccess();
          }
          
          reset();
        } else {
          setLoginError("用户名或密码错误，请重试");
        }
      } else {
        // 注册用户登录成功
        const success = await loginUser(userData.username, data.password);
        
        if (success) {
          console.log("注册用户登录成功:", data);
          
          // 保存记住登录状态
          if (data.rememberMe) {
            localStorage.setItem("rememberMe", "true");
            localStorage.setItem("username", data.username);
          } else {
            localStorage.removeItem("rememberMe");
            localStorage.removeItem("username");
          }
          
          if (onSuccess) {
            onSuccess();
          }
          
          reset();
        } else {
          setLoginError("登录失败，请重试");
        }
      }
      
    } catch (error) {
      console.error("登录失败:", error);
      setLoginError("网络错误，请稍后重试");
    } finally {
      setIsLoading(false);
    }
  };

  // 组件挂载时检查是否有记住的用户名
  useEffect(() => {
    const rememberedUsername = localStorage.getItem("username");
    const rememberMeChecked = localStorage.getItem("rememberMe") === "true";
    
    if (rememberedUsername) {
      setValue("username", rememberedUsername);
    }
    
    setValue("rememberMe", rememberMeChecked);
  }, [setValue]);

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">欢迎回来</h2>
        <p className="text-gray-600">登录一万小时技能挑战社区</p>
      </div>

      {/* 错误提示 */}
      {loginError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <div className="flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-600" />
            <span className="text-sm text-red-700">{loginError}</span>
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
        {/* 用户名/邮箱 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            用户名或邮箱
          </label>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <User className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register("username")}
              type="text"
              className={`block w-full pl-10 pr-3 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors
                ${errors.username ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"}
              `}
              placeholder="请输入用户名或邮箱"
              autoComplete="username"
            />
          </div>
          {errors.username && (
            <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
          )}
        </div>

        {/* 密码 */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label className="block text-sm font-medium text-gray-700">
              密码
            </label>
            <button
              type="button"
              onClick={onForgotPassword}
              className="text-sm text-orange-600 hover:text-orange-700"
            >
              忘记密码？
            </button>
          </div>
          <div className="relative">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Lock className="h-5 w-5 text-gray-400" />
            </div>
            <input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              className={`block w-full pl-10 pr-10 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent transition-colors
                ${errors.password ? "border-red-300 bg-red-50" : "border-gray-300 bg-white"}
              `}
              placeholder="请输入密码"
              autoComplete="current-password"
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
          {errors.password && (
            <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
          )}
        </div>



        {/* 记住我 */}
        <div>
          <label className="flex items-center space-x-3 cursor-pointer">
            <input
              {...register("rememberMe")}
              type="checkbox"
              className="h-4 w-4 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
            />
            <span className="text-sm text-gray-700">记住我的登录状态</span>
          </label>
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
              <span>登录中...</span>
            </>
          ) : (
            <>
              <LogIn className="h-5 w-5" />
              <span>登录</span>
            </>
          )}
        </button>

        {/* 切换到注册 */}
        <div className="text-center">
          <p className="text-sm text-gray-600">
            还没有账户？
            <button
              type="button"
              onClick={onSwitchToRegister}
              className="ml-1 text-orange-600 hover:text-orange-700 font-medium"
            >
              立即注册
            </button>
          </p>
        </div>
      </form>

      {/* 演示账号提示 */}
      <div className="mt-8 p-4 bg-blue-50 border border-blue-200 rounded-lg">
        <div className="text-sm">
          <p className="font-medium text-blue-900 mb-2">演示账号：</p>
          <p className="text-blue-700">用户名：admin</p>
          <p className="text-blue-700">密码：Admin123!</p>
        </div>
      </div>
    </div>
  );
}