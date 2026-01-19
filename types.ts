export interface Exercise {
  name: string;
  method: string;
  slug: string;
  restTime: number;
}

// Type for AI-generated suggestions, before they are formally added to the plan (and get a slug)
export type ExerciseAlternative = Omit<Exercise, 'slug'>;

export interface WorkoutDay {
  day: number;
  title: string;
  focus: string;
  exercises: Exercise[];
}

export interface SetProgress {
  weight: string;
  reps: string;
}

export interface WorkoutProgress {
  [slug: string]: {
    sets: SetProgress[];
  };
}

export interface DailyProgress {
  [date: string]: {
    workoutDayIndex: number;
    progress: WorkoutProgress;
    startTime?: number;
    accumulatedDuration?: number;
    timerState?: 'idle' | 'running' | 'paused' | 'finished';
    summary?: string;
  }
}

export interface ChatMessage {
  role: 'user' | 'model';
  parts: { text: string }[];
}

export interface StravaConnection {
  accessToken: string;
  athlete: {
    firstname: string;
    lastname: string;
  };
}
