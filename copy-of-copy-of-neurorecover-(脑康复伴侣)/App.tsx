import React, { useState, useEffect, useRef } from 'react';
import { AppTab, UserProfile, RehabTask, DailyLog } from './types';
import { Onboarding } from './components/Onboarding';
import { SOSButton } from './components/SOSButton';
import { BottomNav } from './components/BottomNav';
import { generateRehabPlan, generateEncouragement } from './services/geminiService';
import { CheckCircle2, Circle, Clock, PlayCircle, Calendar, Trophy, RefreshCcw, Plus, X, Play, Pause, RotateCcw, Timer, Bell, Save, Bookmark, History, ChevronRight, Video, Signal, SignalHigh, SignalLow, ExternalLink, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { EXERCISE_LIBRARY } from './services/rehabLibrary';

// --- Helper Components ---

const ReminderAlert = ({ task, onDismiss, onStart }: { task: RehabTask, onDismiss: () => void, onStart: () => void }) => {
  return (
    <div className="fixed inset-0 z-[60] bg-black/60 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl p-6 w-full max-w-sm animate-bounce-in shadow-2xl border-t-8 border-brand-500">
        <div className="flex flex-col items-center text-center space-y-4">
          <div className="w-16 h-16 bg-brand-100 rounded-full flex items-center justify-center animate-pulse">
            <Bell size={32} className="text-brand-600" />
          </div>
          <h3 className="text-2xl font-bold text-gray-900">训练时间到了!</h3>
          <div className="bg-gray-50 p-4 rounded-xl w-full">
            <p className="text-sm text-gray-500 mb-1">计划任务 ({task.scheduledTime})</p>
            <p className="text-xl font-bold text-gray-800">{task.title}</p>
          </div>
          <div className="flex gap-3 w-full mt-2">
            <button onClick={onDismiss} className="flex-1 bg-gray-200 text-gray-700 py-3 rounded-xl font-bold">稍后</button>
            <button onClick={onStart} className="flex-1 bg-brand-600 text-white py-3 rounded-xl font-bold shadow-lg">开始训练</button>
          </div>
        </div>
      </div>
    </div>
  );
};

interface AddTaskModalProps {
  onClose: () => void;
  onAdd: (task: Partial<RehabTask>, saveTemplate: boolean) => void;
  templates: RehabTask[];
}

const AddTaskModal = ({ onClose, onAdd, templates }: AddTaskModalProps) => {
  const [title, setTitle] = useState('');
  const [duration, setDuration] = useState(10);
  const [category, setCategory] = useState<'physical' | 'speech' | 'cognitive'>('physical');
  const [time, setTime] = useState('');
  const [saveTemplate, setSaveTemplate] = useState(false);

  const fillFromTemplate = (t: RehabTask) => {
    setTitle(t.title);
    setDuration(t.durationMinutes);
    setCategory(t.category);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title) return;
    onAdd({
      title,
      description: '自定义康复训练项目',
      durationMinutes: duration,
      category,
      difficulty: 'medium',
      videoPlaceholderKw: 'exercise',
      scheduledTime: time || undefined
    }, saveTemplate);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm p-6 animate-bounce-in max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-gray-900">添加日程</h3>
          <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full"><X size={24} /></button>
        </div>

        {/* Templates Section */}
        {templates.length > 0 && (
          <div className="mb-6">
            <p className="text-xs font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center gap-1">
              <Bookmark size={12}/> 我的常用库
            </p>
            <div className="flex flex-wrap gap-2">
              {templates.map(t => (
                <button 
                  key={t.id}
                  onClick={() => fillFromTemplate(t)}
                  className="text-xs bg-brand-50 text-brand-700 border border-brand-100 px-3 py-1.5 rounded-full truncate max-w-[150px] active:bg-brand-200"
                >
                  {t.title}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">任务名称</label>
            <input 
              value={title} onChange={e => setTitle(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-500 outline-none"
              placeholder="例如：小区散步" autoFocus
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
             <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">时长 (分钟)</label>
               <input 
                 type="number" min="1" max="120"
                 value={duration} onChange={e => setDuration(parseInt(e.target.value))}
                 className="w-full p-3 border border-gray-300 rounded-xl text-center"
               />
             </div>
             <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">类型</label>
                <select 
                  value={category} onChange={e => setCategory(e.target.value as any)}
                  className="w-full p-3 border border-gray-300 rounded-xl bg-white"
                >
                  <option value="physical">肢体</option>
                  <option value="speech">语言</option>
                  <option value="cognitive">认知</option>
                </select>
             </div>
          </div>

          <div>
             <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center gap-1">
               <Clock size={14}/> 设定时间 (可选)
             </label>
             <input 
               type="time"
               value={time}
               onChange={e => setTime(e.target.value)}
               className="w-full p-3 border border-gray-300 rounded-xl bg-gray-50 text-lg font-mono"
             />
          </div>

          <div className="flex items-center gap-2 py-2">
            <button 
              type="button"
              onClick={() => setSaveTemplate(!saveTemplate)}
              className={`flex items-center gap-2 text-sm px-3 py-2 rounded-lg transition-colors ${saveTemplate ? 'text-brand-700 bg-brand-50 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}
            >
              {saveTemplate ? <CheckCircle2 size={18} /> : <Circle size={18} />}
              同时保存到“我的常用库”
            </button>
          </div>

          <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold text-lg mt-2 shadow-md active:scale-[0.98] transition-transform">
            确认添加
          </button>
        </form>
      </div>
    </div>
  );
};

const TimerOverlay = ({ task, onClose, onComplete }: { task: RehabTask, onClose: () => void, onComplete: () => void }) => {
  const [timeLeft, setTimeLeft] = useState(task.durationMinutes * 60);
  const [isRunning, setIsRunning] = useState(false);
  
  useEffect(() => {
    let interval: any;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => setTimeLeft(t => t - 1), 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft]);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const progress = 1 - (timeLeft / (task.durationMinutes * 60));

  return (
    <div className="fixed inset-0 z-50 bg-brand-900 text-white flex flex-col items-center justify-between p-8">
       <button onClick={onClose} className="self-end p-2 bg-white/10 rounded-full mb-4">
          <X size={28} />
       </button>
       
       <div className="text-center space-y-4 w-full max-w-md flex-1 flex flex-col justify-center">
          <span className="inline-block px-3 py-1 rounded-full bg-brand-800 text-brand-200 text-sm font-medium mb-2">
            正在进行: {task.category === 'physical' ? '肢体训练' : task.category === 'speech' ? '语言训练' : '认知训练'}
          </span>
          <h2 className="text-3xl font-bold leading-tight">{task.title}</h2>
          
          <div className="relative w-64 h-64 mx-auto my-8 flex items-center justify-center">
             {/* Circular Progress Background */}
             <svg className="absolute inset-0 w-full h-full transform -rotate-90">
                <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-brand-800" />
                <circle cx="128" cy="128" r="120" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-brand-400 transition-all duration-1000 ease-linear" 
                  strokeDasharray={2 * Math.PI * 120}
                  strokeDashoffset={2 * Math.PI * 120 * (1 - progress)}
                />
             </svg>
             <div className="text-6xl font-mono font-bold tracking-wider z-10">
                {formatTime(timeLeft)}
             </div>
          </div>

          <div className="flex justify-center gap-6 mt-8">
             <button 
               onClick={() => setIsRunning(!isRunning)}
               className="w-20 h-20 rounded-full bg-white text-brand-600 flex items-center justify-center shadow-lg hover:scale-105 transition-transform"
             >
                {isRunning ? <Pause size={36} fill="currentColor" /> : <Play size={36} fill="currentColor" className="ml-1"/>}
             </button>
             <button 
               onClick={() => { setIsRunning(false); setTimeLeft(task.durationMinutes * 60); }}
               className="w-20 h-20 rounded-full bg-brand-700 text-white flex items-center justify-center hover:bg-brand-600 transition-colors"
             >
                <RotateCcw size={32} />
             </button>
          </div>
       </div>

       <button 
         onClick={onComplete}
         className="w-full max-w-sm bg-green-500 hover:bg-green-600 text-white py-4 rounded-2xl text-xl font-bold shadow-lg mt-8 flex items-center justify-center gap-2"
       >
         <CheckCircle2 size={28} /> 完成打卡
       </button>
    </div>
  );
};

// --- Main App Component ---

function App() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [currentTab, setCurrentTab] = useState<AppTab>(AppTab.HOME);
  const [plan, setPlan] = useState<RehabTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [logs, setLogs] = useState<DailyLog[]>([]);
  const [encouragement, setEncouragement] = useState("");
  
  // New State for Timer, Custom Tasks, Templates
  const [showAddModal, setShowAddModal] = useState(false);
  const [activeTask, setActiveTask] = useState<RehabTask | null>(null);
  const [reminderTask, setReminderTask] = useState<RehabTask | null>(null);
  const [templates, setTemplates] = useState<RehabTask[]>([]);

  // Check local storage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('neuro_user');
    const storedLogs = localStorage.getItem('neuro_logs');
    const storedTemplates = localStorage.getItem('neuro_templates');
    
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedLogs) setLogs(JSON.parse(storedLogs));
    if (storedTemplates) setTemplates(JSON.parse(storedTemplates));
  }, []);

  // Check for Reminders every 10 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const timeStr = now.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      
      const taskDue = plan.find(t => 
        t.scheduledTime === timeStr && 
        !t.isCompleted &&
        reminderTask?.id !== t.id
      );

      if (taskDue) {
        setReminderTask(taskDue);
      }
    }, 10000); 

    return () => clearInterval(interval);
  }, [plan, reminderTask]);


  useEffect(() => {
    if (user && plan.length === 0) {
      loadPlan();
    }
  }, [user]);

  const loadPlan = async () => {
    if (!user) return;
    setLoading(true);
    try {
      const dailyPlan = await generateRehabPlan(user);
      setPlan(dailyPlan);
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const handleWatchVideo = (task: { title: string }) => {
    const query = encodeURIComponent(`${task.title} 康复训练`);
    window.open(`https://search.bilibili.com/all?keyword=${query}`, '_blank');
  };

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUser(profile);
    localStorage.setItem('neuro_user', JSON.stringify(profile));
  };

  const addCustomTask = (taskData: Partial<RehabTask>, saveTemplate: boolean) => {
    const newTask: RehabTask = {
      id: `custom-${Date.now()}`,
      title: taskData.title || 'Custom Task',
      description: taskData.description || '',
      durationMinutes: taskData.durationMinutes || 10,
      category: taskData.category || 'physical',
      difficulty: 'medium',
      videoPlaceholderKw: 'exercise',
      isCompleted: false,
      scheduledTime: taskData.scheduledTime,
      ...taskData
    } as RehabTask;
    
    setPlan(prev => {
        const newPlan = [...prev, newTask];
        return newPlan.sort((a, b) => {
            if (a.scheduledTime && b.scheduledTime) return a.scheduledTime.localeCompare(b.scheduledTime);
            if (a.scheduledTime) return -1;
            if (b.scheduledTime) return 1;
            return 0;
        });
    });

    if (saveTemplate) {
        const newTemplates = [...templates, { ...newTask, id: `tpl-${Date.now()}`, scheduledTime: undefined, isCompleted: false }];
        setTemplates(newTemplates);
        localStorage.setItem('neuro_templates', JSON.stringify(newTemplates));
    }
  };

  const handleTaskComplete = async (id: string) => {
    if (activeTask && activeTask.id === id) {
      setActiveTask(null);
    }
    if (reminderTask && reminderTask.id === id) {
      setReminderTask(null);
    }

    const targetTask = plan.find(t => t.id === id);
    const nextState = !targetTask?.isCompleted;
    const finalState = (activeTask?.id === id || reminderTask?.id === id) ? true : nextState;

    const updatedPlan = plan.map(t => 
        t.id === id ? { ...t, isCompleted: finalState } : t
    );
    setPlan(updatedPlan);

    if (finalState) {
        const completedCount = updatedPlan.filter(t => t.isCompleted).length;
        if (completedCount % 2 === 0 || completedCount === updatedPlan.length) {
            const msg = await generateEncouragement(completedCount);
            setEncouragement(msg);
            setTimeout(() => setEncouragement(""), 3000);
        }
    }

    const today = new Date().toISOString().split('T')[0];
    const completedCount = updatedPlan.filter(t => t.isCompleted).length;
    
    const completedDetails = updatedPlan
      .filter(t => t.isCompleted)
      .map(t => ({
        title: t.title,
        durationMinutes: t.durationMinutes,
        category: t.category
      }));

    const updatedLogs = [...logs];
    const todayLogIdx = updatedLogs.findIndex(l => l.date === today);
    
    if (todayLogIdx >= 0) {
      updatedLogs[todayLogIdx].completedTasks = completedCount;
      updatedLogs[todayLogIdx].totalTasks = updatedPlan.length;
      updatedLogs[todayLogIdx].details = completedDetails;
    } else {
      updatedLogs.push({
        date: today,
        mood: 'neutral',
        completedTasks: completedCount,
        totalTasks: updatedPlan.length,
        details: completedDetails
      });
    }
    setLogs(updatedLogs);
    localStorage.setItem('neuro_logs', JSON.stringify(updatedLogs));
  };

  const DifficultyBadge = ({ level }: { level: string }) => {
    if (level === 'easy') return <span className="flex items-center gap-1 text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded"><SignalLow size={12}/> 基础</span>;
    if (level === 'medium') return <span className="flex items-center gap-1 text-xs bg-yellow-100 text-yellow-700 px-2 py-0.5 rounded"><Signal size={12}/> 进阶</span>;
    return <span className="flex items-center gap-1 text-xs bg-red-100 text-red-700 px-2 py-0.5 rounded"><SignalHigh size={12}/> 困难</span>;
  };

  if (!user) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  const completedTasks = plan.filter(t => t.isCompleted).length;
  const progressPercent = plan.length > 0 ? Math.round((completedTasks / plan.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-gray-50 pb-24 text-gray-800 font-sans">
      <SOSButton emergencyContact={user.emergencyContact} />

      <header className="bg-white p-6 pb-4 rounded-b-3xl shadow-sm sticky top-0 z-30">
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-900">
              {currentTab === AppTab.HOME && `你好, ${user.name}`}
              {currentTab === AppTab.LIBRARY && "康复视频库"}
              {currentTab === AppTab.PROGRESS && "康复日志"}
            </h1>
            <p className="text-sm text-gray-500">
               {new Date().toLocaleDateString('zh-CN', { weekday: 'long', month: 'long', day: 'numeric' })}
            </p>
          </div>
          {currentTab === AppTab.HOME && (
             <div className="text-right">
                <span className="text-3xl font-black text-brand-600">{progressPercent}%</span>
                <span className="block text-xs text-gray-400">今日达成</span>
             </div>
          )}
        </div>
      </header>
      
      {encouragement && (
         <div className="fixed top-24 left-4 right-4 z-50 animate-bounce-in">
            <div className="bg-brand-500 text-white px-6 py-4 rounded-2xl shadow-xl flex items-center justify-center text-lg font-bold">
               <Trophy className="mr-2 text-yellow-300" /> {encouragement}
            </div>
         </div>
      )}

      <main className="p-4 space-y-6">
        
        {loading && (
          <div className="flex flex-col items-center justify-center h-64 space-y-4">
             <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brand-500"></div>
             <p className="text-gray-500 animate-pulse">正在为您生成今日个性化方案...</p>
          </div>
        )}

        {!loading && currentTab === AppTab.HOME && (
          <div className="space-y-4">
            <div className="flex justify-between items-center px-2">
                <div className="flex items-center gap-3">
                    <h2 className="text-lg font-bold text-gray-700">今日日程</h2>
                    <button onClick={loadPlan} className="text-brand-600 text-sm flex items-center gap-1 bg-brand-50 px-2 py-1 rounded-lg"><RefreshCcw size={14}/> 刷新</button>
                </div>
                <button 
                  onClick={() => setShowAddModal(true)}
                  className="bg-brand-600 text-white px-3 py-1.5 rounded-xl text-sm font-bold flex items-center gap-1 shadow-md hover:bg-brand-700"
                >
                  <Plus size={16} /> 添加
                </button>
            </div>
            
            {plan.map((task) => (
              <div 
                key={task.id} 
                className={`bg-white p-5 rounded-2xl shadow-sm border-2 transition-all relative overflow-hidden ${task.isCompleted ? 'border-brand-200 bg-brand-50 opacity-80' : 'border-transparent hover:border-brand-200'}`}
              >
                
                <div className="flex items-start gap-4">
                  <button 
                    onClick={() => handleTaskComplete(task.id)}
                    className="mt-1 flex-shrink-0 relative z-10"
                  >
                    {task.isCompleted ? (
                      <CheckCircle2 size={32} className="text-brand-500" />
                    ) : (
                      <Circle size={32} className="text-gray-300 hover:text-brand-500" />
                    )}
                  </button>

                  <div className="flex-1 relative z-10">
                    <div className="flex justify-between items-start mb-1">
                        <h3 className={`text-xl font-bold ${task.isCompleted ? 'text-gray-500 line-through' : 'text-gray-900'}`}>
                        {task.title}
                        </h3>
                        {task.scheduledTime && (
                             <span className={`text-xl font-mono font-bold ${task.isCompleted ? 'text-gray-400' : 'text-brand-600'}`}>
                                {task.scheduledTime}
                             </span>
                        )}
                    </div>
                    
                    <div className="flex gap-2 mb-2 items-center">
                       <DifficultyBadge level={task.difficulty} />
                       {!task.isCompleted && (
                         <button 
                           onClick={(e) => { e.stopPropagation(); handleWatchVideo(task); }}
                           className="flex items-center gap-1 text-xs bg-pink-50 text-pink-600 px-2 py-0.5 rounded font-bold border border-pink-100 hover:bg-pink-100"
                         >
                            <ExternalLink size={12} /> B站教学
                         </button>
                       )}
                    </div>

                    <p className="text-gray-600 leading-relaxed mb-3 text-sm">
                      {task.description}
                    </p>
                    <div className="flex gap-3 text-xs font-medium text-gray-500 items-center">
                      <span className="flex items-center gap-1 bg-gray-100 px-2 py-1 rounded-md">
                        <Clock size={12} /> {task.durationMinutes} 分钟
                      </span>
                      <span className={`px-2 py-1 rounded-md ${
                        task.category === 'physical' ? 'bg-blue-100 text-blue-700' :
                        task.category === 'speech' ? 'bg-green-100 text-green-700' :
                        'bg-purple-100 text-purple-700'
                      }`}>
                         {task.category === 'physical' ? '肢体' : task.category === 'speech' ? '语言' : '认知'}
                      </span>
                      {!task.isCompleted && (
                        <button 
                          onClick={() => setActiveTask(task)}
                          className="ml-auto flex items-center gap-1 text-brand-600 bg-brand-50 px-3 py-1 rounded-full font-bold border border-brand-200 active:bg-brand-100"
                        >
                          <Play size={12} fill="currentColor" /> 开始计时
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}

            {plan.length === 0 && (
                 <div className="text-center py-10 text-gray-400">
                    暂时没有任务
                 </div>
            )}
          </div>
        )}

        {!loading && currentTab === AppTab.LIBRARY && (
           <div className="space-y-6">
              <p className="text-gray-600 px-2 text-sm bg-blue-50 p-3 rounded-lg">
                <span className="font-bold block text-blue-700 mb-1">个性化推荐</span>
                基于您的个人情况 ({user.conditionType === 'stroke_ischemic' ? '脑血栓' : '脑溢血'}, {user.mobilityLevel === 'independent' ? '独立行走' : '需辅助'}) 推荐的康复内容。
              </p>
              
              <div className="grid grid-cols-1 gap-4">
                 {EXERCISE_LIBRARY.map((task, idx) => (
                    <div key={idx} className="bg-white rounded-2xl overflow-hidden shadow-md border border-gray-100">
                       <div className="bg-gradient-to-br from-brand-50 to-white p-6 relative flex flex-col items-center justify-center text-center h-40">
                          <div className={`p-4 rounded-full mb-2 ${
                             task.category === 'physical' ? 'bg-blue-100 text-blue-600' :
                             task.category === 'speech' ? 'bg-green-100 text-green-600' : 'bg-purple-100 text-purple-600'
                          }`}>
                              {task.category === 'physical' ? <SignalHigh size={32}/> : task.category === 'speech' ? <Signal size={32}/> : <SignalLow size={32}/>}
                          </div>
                          <button 
                            onClick={() => handleWatchVideo(task)}
                            className="bg-pink-500 text-white text-sm font-bold px-4 py-2 rounded-full shadow-lg flex items-center gap-2 hover:bg-pink-600 transition-colors"
                          >
                             <Search size={16} /> 在 B站 搜索教程
                          </button>
                       </div>
                       <div className="p-4">
                          <div className="flex justify-between items-start mb-2">
                             <h3 className="font-bold text-lg text-gray-900">{task.title}</h3>
                             <DifficultyBadge level={task.difficulty} />
                          </div>
                          <p className="text-sm text-gray-500 line-clamp-2">{task.description}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        )}

        {!loading && currentTab === AppTab.PROGRESS && (
           <div className="space-y-6">
             <div className="bg-white p-6 rounded-2xl shadow-sm">
                <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                   <Calendar className="text-brand-500"/> 本周训练趋势
                </h3>
                <div className="h-48 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={logs.length > 0 ? logs.slice(-7) : [{date: '今天', completedTasks: completedTasks}]}>
                      <XAxis dataKey="date" tick={{fontSize: 10}} tickFormatter={(val) => val.slice(5)} />
                      <YAxis hide />
                      <Tooltip 
                        contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)'}} 
                        labelStyle={{color: '#666'}}
                      />
                      <Bar dataKey="completedTasks" radius={[4, 4, 0, 0]}>
                         {logs.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.completedTasks >= 4 ? '#0ea5e9' : '#93c5fd'} />
                         ))}
                      </Bar>
                    </BarChart>
                  </ResponsiveContainer>
                </div>
             </div>

             <div className="space-y-4">
                <h3 className="font-bold text-gray-800 text-lg px-2 flex items-center gap-2">
                   <History size={20} className="text-brand-600"/> 历史记录
                </h3>
                
                {logs.slice().reverse().map((log) => {
                  const totalMinutes = log.details?.reduce((acc, curr) => acc + curr.durationMinutes, 0) || 0;
                  const isToday = log.date === new Date().toISOString().split('T')[0];

                  return (
                    <div key={log.date} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                       <div className={`p-4 flex justify-between items-center ${isToday ? 'bg-brand-50' : 'bg-gray-50'}`}>
                           <div>
                              <span className="font-bold text-gray-900 block text-lg">{isToday ? '今天' : log.date}</span>
                              <span className="text-xs text-gray-500">完成了 {log.completedTasks} 个任务</span>
                           </div>
                           <div className="flex items-center gap-2">
                              <span className="flex items-center gap-1 text-brand-700 bg-white px-3 py-1 rounded-full text-sm font-bold shadow-sm">
                                 <Clock size={14}/> {totalMinutes} 分钟
                              </span>
                           </div>
                       </div>
                       
                       <div className="p-4 space-y-3">
                          {log.details && log.details.length > 0 ? (
                            log.details.map((detail, idx) => (
                                <div key={idx} className="flex justify-between items-center text-gray-700 border-b border-gray-100 last:border-0 pb-2 last:pb-0">
                                    <div className="flex items-center gap-2">
                                       <div className={`w-2 h-2 rounded-full ${detail.category === 'physical' ? 'bg-blue-400' : detail.category === 'speech' ? 'bg-green-400' : 'bg-purple-400'}`}></div>
                                       <span>{detail.title}</span>
                                    </div>
                                    <span className="text-sm text-gray-400 font-mono">{detail.durationMinutes} min</span>
                                </div>
                            ))
                          ) : (
                            <p className="text-center text-gray-400 text-sm py-2">暂无详细记录</p>
                          )}
                       </div>
                    </div>
                  );
                })}

                {logs.length === 0 && (
                   <div className="text-center py-8 text-gray-400 bg-white rounded-2xl border border-dashed border-gray-200">
                      <p>还没有训练记录，加油！</p>
                   </div>
                )}
             </div>

             <div className="h-12"></div>
           </div>
        )}

      </main>

      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />

      {showAddModal && (
        <AddTaskModal 
          onClose={() => setShowAddModal(false)} 
          onAdd={addCustomTask}
          templates={templates} 
        />
      )}

      {activeTask && (
        <TimerOverlay 
          task={activeTask} 
          onClose={() => setActiveTask(null)}
          onComplete={() => handleTaskComplete(activeTask.id)}
        />
      )}

      {reminderTask && (
        <ReminderAlert 
          task={reminderTask}
          onDismiss={() => setReminderTask(null)}
          onStart={() => {
            setReminderTask(null);
            setActiveTask(reminderTask);
          }}
        />
      )}
    </div>
  );
}

export default App;