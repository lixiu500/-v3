import React, { useState, useEffect } from 'react';
import { LogEntry } from '../types';
import { getLogs, clearLogs } from '../services/logService';
import { ArrowLeft, Clock, User, FileCheck, LogIn, Trash2, ChevronDown, ChevronUp } from 'lucide-react';

interface AdminDashboardProps {
  onBack: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ onBack }) => {
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  useEffect(() => {
    setLogs(getLogs());
  }, []);

  const handleClear = () => {
    if (window.confirm('确定要清空所有系统日志吗？')) {
      clearLogs();
      setLogs([]);
    }
  };

  const formatDate = (ts: number) => {
    return new Date(ts).toLocaleString('zh-CN', {
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans">
      {/* Header */}
      <div className="bg-slate-900 text-white p-6 shadow-md flex items-center justify-between sticky top-0 z-10">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="p-2 hover:bg-white/10 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6" />
          </button>
          <div>
            <h1 className="text-xl font-bold">后台管理系统</h1>
            <p className="text-xs text-slate-400">操作日志与执行档案</p>
          </div>
        </div>
        <button 
          onClick={handleClear}
          className="text-xs bg-red-500/20 text-red-300 hover:bg-red-500/30 px-3 py-1.5 rounded-lg flex items-center gap-2 transition-colors border border-red-500/30"
        >
          <Trash2 className="w-3 h-3" />
          清空日志
        </button>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto space-y-4">
          {logs.length === 0 ? (
            <div className="text-center py-20 text-slate-400">
              <div className="bg-white p-6 rounded-full inline-block mb-4 shadow-sm">
                <FileCheck className="w-12 h-12 text-slate-300" />
              </div>
              <p>暂无系统日志</p>
            </div>
          ) : (
            logs.map((log) => (
              <div key={log.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow">
                <div 
                  className="p-5 flex items-center gap-4 cursor-pointer"
                  onClick={() => log.data && setExpandedId(expandedId === log.id ? null : log.id)}
                >
                  {/* Icon */}
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                    log.type === 'LOGIN' 
                      ? 'bg-blue-100 text-blue-600' 
                      : 'bg-green-100 text-green-600'
                  }`}>
                    {log.type === 'LOGIN' ? <LogIn className="w-5 h-5" /> : <FileCheck className="w-5 h-5" />}
                  </div>

                  {/* Main Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className={`text-xs font-bold px-2 py-0.5 rounded ${
                        log.type === 'LOGIN' ? 'bg-blue-50 text-blue-700' : 'bg-green-50 text-green-700'
                      }`}>
                        {log.type === 'LOGIN' ? '用户登录' : '日报归档'}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {formatDate(log.timestamp)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-slate-800 font-medium">
                      <User className="w-4 h-4 text-slate-400" />
                      <span>{log.user}</span>
                      {log.summary && (
                        <span className="text-slate-400 font-normal text-sm">- {log.summary}</span>
                      )}
                    </div>
                  </div>

                  {/* Arrow if expandable */}
                  {log.data && (
                    <div className="text-slate-300">
                      {expandedId === log.id ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
                    </div>
                  )}
                </div>

                {/* Expanded Details */}
                {expandedId === log.id && log.data && (
                  <div className="border-t border-slate-100 bg-slate-50 p-5 animate-in slide-in-from-top-2">
                    <h4 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">执行详情快照</h4>
                    <div className="bg-white border border-slate-200 rounded-lg p-4 font-mono text-xs text-slate-600 overflow-x-auto">
                      <pre>{JSON.stringify(log.data, null, 2)}</pre>
                    </div>
                    {/* Visualizer for report if available */}
                    {log.data.reportInput && (
                      <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                        <p className="text-blue-900 font-bold text-sm mb-2">结业日志内容：</p>
                        <p className="text-blue-800 text-sm whitespace-pre-wrap">{log.data.reportInput}</p>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;