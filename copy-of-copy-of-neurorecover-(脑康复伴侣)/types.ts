export enum AppTab {
  HOME = 'HOME',
  LIBRARY = 'LIBRARY',
  PROGRESS = 'PROGRESS',
  PROFILE = 'PROFILE'
}

export interface UserProfile {
  name: string;
  age: number;
  conditionType: 'stroke_ischemic' | 'stroke_hemorrhagic' | 'other'; // 脑血栓 | 脑溢血
  affectedSide: 'left' | 'right' | 'both' | 'none';
  mobilityLevel: 'bedridden' | 'wheelchair' | 'walking_aid' | 'independent';
  setupComplete: boolean;
  emergencyContact: string;
}

export interface RehabTask {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  videoPlaceholderKw: string; // Keyword for placeholder image
  difficulty: 'easy' | 'medium' | 'hard';
  category: 'physical' | 'speech' | 'cognitive';
  isCompleted: boolean;
  scheduledTime?: string; // HH:MM 24-hour format
}

export interface CompletedTaskDetail {
  title: string;
  durationMinutes: number;
  category: string;
}

export interface DailyLog {
  date: string; // ISO date string YYYY-MM-DD
  mood: 'great' | 'good' | 'neutral' | 'bad' | 'terrible';
  completedTasks: number;
  totalTasks: number;
  notes?: string;
  details?: CompletedTaskDetail[];
}

export const MOCK_USER: UserProfile = {
  name: "",
  age: 65,
  conditionType: 'stroke_ischemic',
  affectedSide: 'right',
  mobilityLevel: 'walking_aid',
  setupComplete: false,
  emergencyContact: "120"
};