export enum TaskStatus {
  LOCKED = 'LOCKED',
  ACTIVE = 'ACTIVE',
  COMPLETED = 'COMPLETED',
}

export enum TaskType {
  CHECKLIST = 'CHECKLIST',
  AI_GENERATED_MEETING = 'AI_GENERATED_MEETING',
  TRAINING = 'TRAINING',
  INPUT_REPORT = 'INPUT_REPORT',
}

export interface SubTask {
  id: string;
  label: string;
  completed: boolean;
  photoUrl?: string;
}

export interface Task {
  id: string;
  timeSlot: string;
  title: string;
  description: string;
  type: TaskType;
  status: TaskStatus;
  subtasks: SubTask[];
  aiGuidancePrompt: string; // The prompt used to ask AI for specific advice on this task
  requiresPhotoEvidence?: boolean; // Whether subtasks require a photo to be uploaded
  data?: any; // To store generated content or user input
}

export interface MeetingAgenda {
  theme: string; // 会议主题
  script: string; // 经理串词
  
  // 日新之会特定字段
  dataSummary: string; // 1.0 会前准备：数据与客诉摘要
  problemAnalysis: string; // 2.0 问题复盘：核心问题与根因分析
  improvementPlan: string; // 3.0 形成改进项：今日具体行动
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
  timestamp: number;
}

// --- New Log Types ---

export type LogType = 'LOGIN' | 'DAY_COMPLETION';

export interface LogEntry {
  id: string;
  timestamp: number;
  user: string;
  type: LogType;
  summary?: string; // Short description
  data?: any; // Full snapshot (e.g., all tasks for that day)
}