import React from 'react';
import { Task, TaskStatus } from '../types';
import { CheckCircle2, Lock, Clock, PlayCircle, LogOut, RefreshCcw } from 'lucide-react';

interface TimelineProps {
  tasks: Task[];
  currentTaskId: string;
  onSelectTask: (id: string) => void;
  currentUser: string;
  onLogout?: () => void;
  onFactoryReset?: () => void;
}

const Timeline: React.FC<TimelineProps> = ({ tasks, currentTaskId, onSelectTask, currentUser, onLogout, onFactoryReset }) => {
  return (
    <div className="w-full md:w-80 bg-white border-r border-slate-200 h-full flex flex-col flex-shrink-0 shadow-[4px_0_24px_rgba(0,0,0,0.02)] z-20">
      <div className="p-6 border-b border-slate-100 bg-white">
        <h2 className="text-xl font-bold text-slate-800 tracking-tight">每日运营流程</h2>
        <p className="text-xs font-medium text-slate-500 mt-1 flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
          系统状态：正常运行
        </p>
      </div>
      
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {tasks.map((task, index) => {
          const isLocked = task.status === TaskStatus.LOCKED;
          const isActive = task.status === TaskStatus.ACTIVE;
          const isCompleted = task.status === TaskStatus.COMPLETED;
          
          return (
            <div 
              key={task.id}
              onClick={() => !isLocked && onSelectTask(task.id)}
              className={`relative flex items-start gap-4 p-4 rounded-xl transition-all duration-200 group ${
                isActive 
                  ? 'bg-blue-50/80 border-2 border-blue-500 shadow-md shadow-blue-500/5' 
                  : isLocked 
                    ? 'opacity-60 bg-slate-50 border border-transparent cursor-not-allowed grayscale-[0.5]'
                    : 'bg-white border border-slate-200 hover:border-blue-300 hover:shadow-md cursor-pointer'
              }`}
            >
              {/* Connector Line */}
              {index !== tasks.length - 1 && (
                <div className={`absolute left-[29px] top-14 bottom-[-24px] w-0.5 ${isCompleted ? 'bg-blue-500' : 'bg-slate-200'}`} />
              )}

              <div className={`mt-1 flex-shrink-0 relative z-10 bg-white rounded-full`}>
                {isCompleted ? (
                  <CheckCircle2 className="w-6 h-6 text-green-500" />
                ) : isActive ? (
                  <PlayCircle className="w-6 h-6 text-blue-600 animate-pulse" />
                ) : isLocked ? (
                  <Lock className="w-6 h-6 text-slate-300 group-hover:text-slate-400 transition-colors" />
                ) : (
                  <Clock className="w-6 h-6 text-slate-400 group-hover:text-blue-400 transition-colors" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <span className={`text-[10px] font-bold uppercase tracking-wider ${isActive ? 'text-blue-600' : 'text-slate-400'}`}>
                  {task.timeSlot}
                </span>
                <h3 className={`text-sm font-bold truncate ${isActive ? 'text-slate-900' : 'text-slate-700'}`}>
                  {task.title}
                </h3>
                <p className="text-[10px] text-slate-500 mt-0.5 truncate font-medium">
                  {task.type.replace(/_/g, ' ')}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* User Footer */}
      <div className="p-4 bg-slate-50 border-t border-slate-200">
        <div className="flex items-center gap-3 p-2 rounded-xl hover:bg-white transition-colors cursor-default border border-transparent hover:border-slate-200 hover:shadow-sm group">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-indigo-700 text-white flex items-center justify-center font-bold text-lg shadow-md shadow-blue-200">
            {currentUser.charAt(0)}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider">当前执行人</p>
            <p className="text-sm font-bold text-slate-900 truncate">{currentUser}</p>
          </div>
          
          {/* Actions */}
          <div className="flex items-center gap-1">
            {onFactoryReset && (
              <button 
                onClick={(e) => { e.stopPropagation(); onFactoryReset(); }}
                className="p-2 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                title="重置系统"
              >
                <RefreshCcw className="w-4 h-4" />
              </button>
            )}
            {onLogout && (
              <button 
                onClick={(e) => { e.stopPropagation(); onLogout(); }}
                className="p-2 text-slate-300 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
                title="退出登录"
              >
                <LogOut className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Timeline;