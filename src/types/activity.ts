export interface Activity {
  id: string;
  name: string;
  timeSlot: string;
  startTime: string;
  endTime: string;
  isActive: boolean;
  isCompleted: boolean;
  actualStartTime?: string;
  actualEndTime?: string;   

}

export interface User {
  id: string;
  name: string;
}

export type AppState = 'login' | 'dashboard' | 'confirmation' | 'logout';
