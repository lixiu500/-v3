import { LogEntry, LogType } from '../types';

const STORAGE_KEY = 'opsflow_system_logs';

// Polyfill/Fallback for UUID generation if crypto.randomUUID is not available (e.g. non-https context)
const generateUUID = () => {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function(c) {
    const r = Math.random() * 16 | 0, v = c === 'x' ? r : (r & 0x3 | 0x8);
    return v.toString(16);
  });
};

export const getLogs = (): LogEntry[] => {
  try {
    const logs = localStorage.getItem(STORAGE_KEY);
    return logs ? JSON.parse(logs) : [];
  } catch (e) {
    console.error("Failed to load logs", e);
    return [];
  }
};

export const addLog = (type: LogType, user: string, summary?: string, data?: any) => {
  try {
    const logs = getLogs();
    const newLog: LogEntry = {
      id: generateUUID(),
      timestamp: Date.now(),
      user,
      type,
      summary,
      data
    };
    // Prepend new log
    const updatedLogs = [newLog, ...logs];
    // Limit log size to prevent quota errors (keep last 100)
    if (updatedLogs.length > 100) {
        updatedLogs.length = 100;
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLogs));
    return newLog;
  } catch (e) {
    console.error("Failed to save log", e);
  }
};

export const clearLogs = () => {
  localStorage.removeItem(STORAGE_KEY);
};