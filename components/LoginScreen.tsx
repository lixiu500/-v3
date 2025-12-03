import React, { useState } from 'react';
import { UserCircle2, ArrowRight, ChefHat, ShieldCheck, Trash2 } from 'lucide-react';
import { addLog } from '../services/logService';

interface LoginScreenProps {
  onLogin: (userName: string) => void;
  onOpenAdmin: () => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLogin, onOpenAdmin }) => {
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim()) {
      // Log the login event
      addLog('LOGIN', name.trim());
      onLogin(name.trim());
    }
  };

  const handleFactoryReset = () => {
    if (window.confirm('⚠️ 警告：这将清除所有本地数据（包括任务进度、日志、照片）。\n\n确定要恢复出厂设置吗？')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 relative">
      
      {/* Factory Reset Button */}
      <button 
        onClick={handleFactoryReset}
        className="absolute top-6 right-6 text-slate-300 hover:text-red-500 transition-colors flex items-center gap-1.5 text-xs font-medium"
        title="清除所有缓存并重置"
      >
        <Trash2 className="w-4 h-4" />
        <span className="hidden md:inline">恢复出厂设置</span>
      </button>

      <div className="bg-white p-8 md:p-10 rounded-2xl shadow-xl w-full max-w-md border border-slate-100 animate-in fade-in zoom-in-95 duration-300 relative z-10">
        <div className="text-center mb-8">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-tr from-blue-500 to-indigo-600 text-white mb-6 shadow-lg shadow-blue-200">
            <ChefHat className="w-10 h-10" />
          </div>
          <h1 className="text-3xl font-bold text-slate-900 tracking-tight">OpsFlow</h1>
          <p className="text-slate-500 mt-2 text-sm font-medium">餐饮店长标准化运营助手</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-semibold text-slate-700 mb-2 ml-1">
              操作人姓名
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <UserCircle2 className="h-5 w-5 text-slate-400" />
              </div>
              <input
                id="username"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="请输入您的姓名 (例如: 王店长)"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 outline-none transition-all font-medium text-slate-800 placeholder:text-slate-400"
                autoFocus
                required
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={!name.trim()}
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 px-4 rounded-xl transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-slate-200 hover:shadow-2xl hover:shadow-slate-300 transform hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>开始今日工作</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </form>
        
        <div className="mt-8 pt-6 border-t border-slate-100 text-center">
          <p className="text-xs text-slate-400">
             登录记录将自动同步至后台管理系统<br/>用于绩效考核与流程追溯
          </p>
        </div>
      </div>

      {/* Admin Link */}
      <button 
        onClick={onOpenAdmin}
        className="absolute bottom-6 text-slate-300 hover:text-slate-500 text-xs font-medium flex items-center gap-1 transition-colors"
      >
        <ShieldCheck className="w-3 h-3" />
        后台管理
      </button>
    </div>
  );
};

export default LoginScreen;