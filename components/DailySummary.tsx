import React from 'react';
import { Task, TaskType, MeetingAgenda } from '../types';
import { CheckCircle2, Award, Calendar, BarChart3, Image as ImageIcon, FileText, Share2, RefreshCcw, Printer } from 'lucide-react';

interface DailySummaryProps {
  tasks: Task[];
  userName: string;
  onReset?: () => void;
}

const DailySummary: React.FC<DailySummaryProps> = ({ tasks, userName, onReset }) => {
  const completedTasks = tasks.filter(t => t.status === 'COMPLETED');
  const completionRate = Math.round((completedTasks.length / tasks.length) * 100);
  
  // Extract photo evidence
  const photoEvidence = tasks.flatMap(task => 
    task.subtasks.filter(st => st.photoUrl).map(st => ({
      taskTitle: task.title,
      subtaskLabel: st.label,
      url: st.photoUrl
    }))
  );

  // Extract Meeting Data (Morning & Evening)
  const meetings = tasks
    .filter(t => t.type === TaskType.AI_GENERATED_MEETING && t.data?.meetingData)
    .map(t => ({ title: t.title, data: t.data!.meetingData as MeetingAgenda }));

  // Extract Report Data
  const reportTask = tasks.find(t => t.type === TaskType.INPUT_REPORT);
  const reportData = reportTask?.data;

  // Function to trigger browser print dialog for PDF saving
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="flex-1 h-full overflow-y-auto bg-slate-50 p-6 md:p-10 print:p-0 print:bg-white">
      <div className="max-w-5xl mx-auto space-y-10 print:space-y-6">
        
        {/* Header Section */}
        <div className="text-center space-y-4 pt-8 print:pt-0">
          <div className="inline-flex items-center gap-2 bg-green-100 text-green-700 px-4 py-1.5 rounded-full font-bold text-sm uppercase tracking-wider animate-in fade-in slide-in-from-top-4 print:border print:border-green-200">
            <CheckCircle2 className="w-4 h-4" />
            今日运营已归档
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">每日执行档案</h1>
          <p className="text-lg text-slate-500">
            执行人: <span className="font-bold text-slate-900">{userName}</span> · {new Date().toLocaleDateString('zh-CN')}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 print:grid-cols-3">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 print:border-slate-300 break-inside-avoid">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-blue-100 text-blue-600 rounded-xl print:bg-slate-100 print:text-slate-800">
                <Award className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase">SOP 完成率</p>
                <p className="text-3xl font-bold text-slate-900">{completionRate}%</p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 print:border-slate-300 break-inside-avoid">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-purple-100 text-purple-600 rounded-xl print:bg-slate-100 print:text-slate-800">
                <ImageIcon className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase">现场凭证</p>
                <p className="text-3xl font-bold text-slate-900">{photoEvidence.length} <span className="text-sm text-slate-400 font-normal">张</span></p>
              </div>
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 print:border-slate-300 break-inside-avoid">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-orange-100 text-orange-600 rounded-xl print:bg-slate-100 print:text-slate-800">
                <FileText className="w-8 h-8" />
              </div>
              <div>
                <p className="text-sm text-slate-500 font-medium uppercase">AI 改进项</p>
                <p className="text-3xl font-bold text-slate-900">{meetings.length} <span className="text-sm text-slate-400 font-normal">项</span></p>
              </div>
            </div>
          </div>
        </div>

        {/* Photo Gallery - Grid fixed for print */}
        {photoEvidence.length > 0 && (
          <div className="space-y-4 break-inside-avoid">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-slate-400" />
              现场执行凭证
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 print:grid-cols-4">
              {photoEvidence.map((photo, idx) => (
                <div key={idx} className="group relative aspect-square rounded-xl overflow-hidden bg-slate-100 border border-slate-200 print:border-slate-300 break-inside-avoid">
                  <img src={photo.url} alt="Evidence" className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-4 print:opacity-100 print:bg-none print:bg-white/80 print:absolute print:bottom-0 print:h-auto print:top-auto">
                    <p className="text-white text-xs font-bold line-clamp-1 print:text-slate-900">{photo.subtaskLabel}</p>
                    <p className="text-white/70 text-[10px] print:text-slate-600">{photo.taskTitle}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* AI Meeting Insights */}
        {meetings.length > 0 && (
          <div className="space-y-4 break-inside-avoid">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <Calendar className="w-5 h-5 text-slate-400" />
              管理智慧 (AI Insights)
            </h2>
            <div className="grid grid-cols-1 gap-6">
              {meetings.map((meeting, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm print:border-slate-300 break-inside-avoid">
                  <div className="bg-slate-50 px-6 py-3 border-b border-slate-100 flex justify-between items-center print:bg-slate-100">
                    <h3 className="font-bold text-slate-700">{meeting.title}</h3>
                    <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-bold print:border print:border-blue-200">{meeting.data.theme}</span>
                  </div>
                  <div className="p-6 grid md:grid-cols-2 gap-8">
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">问题复盘</p>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{meeting.data.problemAnalysis}</p>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">改进计划</p>
                      <p className="text-sm text-slate-700 leading-relaxed whitespace-pre-line">{meeting.data.improvementPlan}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* End of Day Report */}
        {reportData && (
          <div className="space-y-4 break-inside-avoid">
            <h2 className="text-xl font-bold text-slate-800 flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-slate-400" />
              运营结案
            </h2>
            <div className="bg-slate-900 rounded-2xl p-8 text-white print:bg-white print:text-slate-900 print:border-2 print:border-slate-900">
               <h3 className="text-lg font-bold mb-4">店长日志</h3>
               <div className="prose prose-invert prose-sm max-w-none print:prose-slate">
                 <pre className="whitespace-pre-wrap font-sans bg-transparent">{reportData.reportInput}</pre>
               </div>
               {reportData.evaluation && (
                 <div className="mt-6 pt-6 border-t border-slate-700 print:border-slate-200">
                    <p className="text-indigo-300 text-xs font-bold uppercase mb-2 print:text-indigo-800">AI 评估反馈</p>
                    <p className="text-sm text-slate-300 whitespace-pre-line print:text-slate-700">{reportData.evaluation}</p>
                 </div>
               )}
            </div>
          </div>
        )}

        {/* Action Buttons (Hidden when printing) */}
        <div className="flex justify-center gap-4 pt-8 pb-12 print:hidden">
          {onReset && (
            <button 
              onClick={onReset}
              className="bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 px-6 py-3 rounded-xl font-bold flex items-center gap-2 shadow-sm transition-all active:scale-95 hover:shadow-md"
            >
              <RefreshCcw className="w-5 h-5" />
              重置任务
            </button>
          )}
          <button 
            onClick={handlePrint}
            className="bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-xl font-bold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all active:scale-95 hover:shadow-xl"
          >
            <Printer className="w-5 h-5" />
            分享今日档案 (PDF)
          </button>
        </div>
      </div>
    </div>
  );
};

export default DailySummary;