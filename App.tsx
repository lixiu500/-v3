import React, { useState, useEffect } from 'react';
import Timeline from './components/Timeline';
import TaskWorkspace from './components/TaskWorkspace';
import AIAssistant from './components/AIAssistant';
import LoginScreen from './components/LoginScreen';
import DailySummary from './components/DailySummary';
import AdminDashboard from './components/AdminDashboard';
import { INITIAL_TASKS } from './constants';
import { Task, TaskStatus, SubTask, TaskType } from './types';
import { addLog } from './services/logService';
import { Menu } from 'lucide-react';

export default function App() {
  // User state - Robust initialization
  const [currentUser, setCurrentUser] = useState<string | null>(() => {
    try {
      return localStorage.getItem('opsflow_user');
    } catch (e) {
      return null;
    }
  });

  // View state
  const [showAdmin, setShowAdmin] = useState(false);

  // Tasks state - Robust initialization with Deep Copy
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('opsflow_tasks');
      // Use Deep Copy for initialization to prevent reference pollution
      return saved ? JSON.parse(saved) : JSON.parse(JSON.stringify(INITIAL_TASKS));
    } catch (e) {
      console.error("Storage corrupted, resetting tasks");
      return JSON.parse(JSON.stringify(INITIAL_TASKS));
    }
  });

  // Active Task State
  const [activeTaskId, setActiveTaskId] = useState<string>(() => {
    try {
      const savedTasks = localStorage.getItem('opsflow_tasks');
      if (savedTasks) {
        const parsed: Task[] = JSON.parse(savedTasks);
        const active = parsed.find(t => t.status === TaskStatus.ACTIVE);
        return active ? active.id : parsed[0].id;
      }
    } catch (e) {
      // Ignore
    }
    return INITIAL_TASKS[0].id;
  });

  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [showSummary, setShowSummary] = useState(false);

  // Persistence
  useEffect(() => {
    try {
      if (currentUser) {
        localStorage.setItem('opsflow_user', currentUser);
      } else {
        localStorage.removeItem('opsflow_user');
      }
    } catch (e) {
      console.error("Failed to save user", e);
    }
  }, [currentUser]);

  useEffect(() => {
    try {
      localStorage.setItem('opsflow_tasks', JSON.stringify(tasks));
    } catch (e) {
      console.error("Failed to save tasks", e);
    }
  }, [tasks]);

  const activeTask = tasks.find(t => t.id === activeTaskId) || tasks[0];

  // Auto-show summary on load if done
  useEffect(() => {
    const allCompleted = tasks.every(t => t.status === TaskStatus.COMPLETED);
    if (allCompleted && !showSummary) {
      setShowSummary(true);
    }
  }, [tasks, showSummary]);

  const handleCompleteTask = (taskId: string) => {
    const taskIndex = tasks.findIndex(t => t.id === taskId);
    if (taskIndex === -1) return;

    const updatedTasks = [...tasks];
    
    // Mark current as completed
    updatedTasks[taskIndex] = {
      ...updatedTasks[taskIndex],
      status: TaskStatus.COMPLETED
    };

    // Unlock next task if exists
    if (taskIndex + 1 < updatedTasks.length) {
      updatedTasks[taskIndex + 1] = {
        ...updatedTasks[taskIndex + 1],
        status: TaskStatus.ACTIVE
      };
      // Auto switch to next task
      setActiveTaskId(updatedTasks[taskIndex + 1].id);
    } else {
      // All tasks completed - Day Finished
      setShowSummary(true);
      
      // LOG COMPLETION
      if (currentUser) {
        const reportTask = updatedTasks.find(t => t.type === TaskType.INPUT_REPORT);
        const reportText = reportTask?.data?.reportInput || "无日志";
        
        // Use timeout to avoid blocking render
        setTimeout(() => {
          addLog('DAY_COMPLETION', currentUser, `完成所有任务 (日志: ${reportText.substring(0, 10)}...)`, {
            reportInput: reportText,
            completionTime: new Date().toISOString(),
            tasksSnapshot: updatedTasks.map(t => ({ id: t.id, title: t.title, completed: t.status === TaskStatus.COMPLETED }))
          });
        }, 100);
      }
    }

    setTasks(updatedTasks);
  };

  const handleUpdateSubtask = (taskId: string, subtaskId: string, updates: Partial<SubTask>) => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id !== taskId) return task;
      return {
        ...task,
        subtasks: task.subtasks.map(st => 
          st.id === subtaskId ? { ...st, ...updates } : st
        )
      };
    }));
  };

  const handleUpdateTaskData = (taskId: string, data: any) => {
    setTasks(prevTasks => prevTasks.map(task => {
      if (task.id !== taskId) return task;
      return {
        ...task,
        data: { ...(task.data || {}), ...data }
      };
    }));
  };

  const handleLogout = () => {
    if (window.confirm('确定要退出登录吗？当前进度将保留在本地。')) {
      setCurrentUser(null);
      setShowSummary(false);
    }
  };

  // Soft Reset: Clear daily tasks but keep logs/login
  const handleReset = () => {
    if (window.confirm('确定要重置今日所有任务进度吗？此操作无法撤销。')) {
      // FIXED: Use Deep Copy to ensure a truly fresh start
      const freshTasks = JSON.parse(JSON.stringify(INITIAL_TASKS));
      
      try {
        localStorage.removeItem('opsflow_tasks');
      } catch (e) {}

      setTasks(freshTasks);
      setActiveTaskId(freshTasks[0].id);
      setShowSummary(false);
    }
  }

  // Hard Reset: Factory Reset
  const handleFactoryReset = () => {
    if (window.confirm('⚠️ 警告：这将清除所有本地数据（包括登录信息、日志、任务进度、照片）。\n\n确定要完全重置系统吗？')) {
      localStorage.clear();
      window.location.reload();
    }
  };

  // --- Render Logic ---

  if (showAdmin) {
    return <AdminDashboard onBack={() => setShowAdmin(false)} />;
  }

  // Render Login Screen if no user
  if (!currentUser) {
    return <LoginScreen onLogin={setCurrentUser} onOpenAdmin={() => setShowAdmin(true)} />;
  }

  // Render Summary if finished
  if (showSummary) {
    return <DailySummary tasks={tasks} userName={currentUser} onReset={handleReset} />;
  }

  return (
    <div className="flex h-screen bg-slate-50 font-sans overflow-hidden">
      {/* Mobile Sidebar Toggle */}
      <div className="md:hidden fixed top-4 left-4 z-50 flex gap-2">
        <button 
          onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          className="bg-white p-2 rounded-lg shadow-md border border-slate-200 text-slate-700"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Sidebar */}
      <div className={`${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} md:translate-x-0 fixed md:relative z-40 h-full transition-transform duration-300 ease-in-out shadow-xl md:shadow-none flex flex-col`}>
        <Timeline 
          tasks={tasks} 
          currentTaskId={activeTaskId} 
          onSelectTask={(id) => {
            setActiveTaskId(id);
            setShowSummary(false);
            if (window.innerWidth < 768) setIsSidebarOpen(false);
          }}
          currentUser={currentUser}
          onLogout={handleLogout}
          onFactoryReset={handleFactoryReset}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <TaskWorkspace 
          task={activeTask}
          onCompleteTask={handleCompleteTask}
          onUpdateSubtask={handleUpdateSubtask}
          onUpdateTaskData={handleUpdateTaskData}
        />
      </div>

      {/* Global AI Assistant */}
      <AIAssistant 
        contextPrompt={activeTask.aiGuidancePrompt}
        taskTitle={activeTask.title}
      />
    </div>
  );
}