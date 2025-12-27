// 学习相关类型定义

export interface UserLearningProfile {
  id: string;
  userId: string;
  currentLevel: 'beginner' | 'intermediate' | 'advanced';
  learningGoals: LearningGoal[];
  preferredLearningStyle: LearningStyle[];
  availableTimePerDay: number; // 分钟
  preferredDifficulty: 'easy' | 'medium' | 'hard';
  strengths: string[];
  weaknesses: string[];
  interests: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface LearningGoal {
  id: string;
  skillCategory: SkillCategory;
  targetSkill: string;
  targetLevel: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  targetDate?: Date;
  priority: 'high' | 'medium' | 'low';
  estimatedDuration: number; // 小时
  description: string;
}

export enum SkillCategory {
  PROGRAMMING = 'programming',
  DESIGN = 'design',
  LANGUAGE = 'language',
  MUSIC = 'music',
  BUSINESS = 'business',
  LIFE_SKILLS = 'life_skills'
}

export type LearningStyle = 
  | 'visual' 
  | 'auditory' 
  | 'kinesthetic' 
  | 'reading'
  | 'interactive';

export interface LearningPath {
  id: string;
  userId: string;
  title: string;
  description: string;
  skillCategory: SkillCategory;
  targetSkill: string;
  currentLevel: string;
  targetLevel: string;
  modules: LearningModule[];
  estimatedTotalHours: number;
  currentModuleIndex: number;
  progress: number; // 0-100
  difficulty: 'easy' | 'medium' | 'hard';
  learningStyle: LearningStyle[];
  createdAt: Date;
  updatedAt: Date;
  isActive: boolean;
}

export interface LearningModule {
  id: string;
  title: string;
  description: string;
  objectives: string[];
  content: LearningContent[];
  exercises: Exercise[];
  estimatedHours: number;
  difficulty: 'easy' | 'medium' | 'hard';
  prerequisites: string[]; // module IDs
  status: 'not_started' | 'in_progress' | 'completed';
  progress: number; // 0-100
  order: number;
}

export interface LearningContent {
  id: string;
  type: ContentType;
  title: string;
  description: string;
  url?: string;
  content?: string;
  duration: number; // 分钟
  order: number;
  isRequired: boolean;
}

export enum ContentType {
  VIDEO = 'video',
  ARTICLE = 'article',
  INTERACTIVE = 'interactive',
  DOCUMENTATION = 'documentation',
  QUIZ = 'quiz',
  PROJECT = 'project'
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  type: ExerciseType;
  difficulty: 'easy' | 'medium' | 'hard';
  estimatedTime: number; // 分钟
  instructions: string;
  solution?: string;
  hints: string[];
  testCases?: TestCase[];
  isCompleted: boolean;
  completedAt?: Date;
  score?: number;
}

export enum ExerciseType {
  CODING = 'coding',
  MULTIPLE_CHOICE = 'multiple_choice',
  WRITTEN = 'written',
  PROJECT = 'project',
  PRACTICE = 'practice'
}

export interface TestCase {
  input: any;
  expectedOutput: any;
  description: string;
}

export interface LearningSession {
  id: string;
  userId: string;
  pathId: string;
  moduleId: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // 分钟
  activities: LearningActivity[];
  notes?: string;
  difficulty: 'too_easy' | 'just_right' | 'too_hard';
  satisfaction: number; // 1-5
}

export interface LearningActivity {
  id: string;
  type: 'content' | 'exercise' | 'break' | 'review';
  contentId?: string;
  exerciseId?: string;
  startTime: Date;
  endTime?: Date;
  duration: number; // 分钟
  completed: boolean;
}

export interface LearningProgress {
  userId: string;
  pathId: string;
  totalHoursCompleted: number;
  totalExercisesCompleted: number;
  currentStreak: number; // 连续学习天数
  longestStreak: number;
  averageSessionDuration: number;
  completionRate: number;
  lastActiveDate: Date;
  skillsProgress: SkillProgress[];
}

export interface SkillProgress {
  skill: string;
  level: number; // 1-100
  improvements: string[];
  areasToWork: string[];
  lastAssessed: Date;
}

export interface AILearningRecommendation {
  id: string;
  userId: string;
  type: RecommendationType;
  title: string;
  description: string;
  reasoning: string;
  priority: 'high' | 'medium' | 'low';
  actionRequired: boolean;
  metadata: Record<string, any>;
  createdAt: Date;
  isRead: boolean;
  isActioned: boolean;
}

export enum RecommendationType {
  MODULE_ADJUSTMENT = 'module_adjustment',
  DIFFICULTY_CHANGE = 'difficulty_change',
  PACE_ADJUSTMENT = 'pace_adjustment',
  RESOURCE_RECOMMENDATION = 'resource_recommendation',
  BREAK_REMINDER = 'break_reminder',
  REVIEW_SESSION = 'review_session',
  GOAL_UPDATE = 'goal_update'
}

export interface StudySchedule {
  id: string;
  userId: string;
  pathId: string;
  weekOf: Date;
  sessions: ScheduledSession[];
  totalPlannedHours: number;
  isFlexible: boolean;
}

export interface ScheduledSession {
  id: string;
  moduleId: string;
  scheduledTime: Date;
  duration: number; // 分钟
  type: 'learning' | 'practice' | 'review' | 'assessment';
  isCompleted: boolean;
  actualDuration?: number;
  notes?: string;
}

export interface LearningResource {
  id: string;
  title: string;
  description: string;
  type: ResourceType;
  url?: string;
  content?: string;
  skillTags: string[];
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // 分钟
  learningStyles: LearningStyle[];
  rating: number;
  reviewCount: number;
  isFree: boolean;
  provider?: string;
  language: string;
  lastUpdated: Date;
}

export enum ResourceType {
  TUTORIAL = 'tutorial',
  DOCUMENTATION = 'documentation',
  VIDEO_COURSE = 'video_course',
  BOOK = 'book',
  ARTICLE = 'article',
  INTERACTIVE_TUTORIAL = 'interactive_tutorial',
  PRACTICE_PLATFORM = 'practice_platform',
  TOOL = 'tool'
}

// AI 分析结果类型
export interface LearningAnalysisResult {
  userId: string;
  currentPerformance: PerformanceMetrics;
  learningPatterns: LearningPattern[];
  recommendations: AILearningRecommendation[];
  nextOptimalSession: OptimalSession;
  difficultyAdjustment: DifficultyAdjustment;
}

export interface PerformanceMetrics {
  averageAccuracy: number;
  completionRate: number;
  timeEfficiency: number;
  retentionRate: number;
  engagementScore: number;
  overallProgress: number;
}

export interface LearningPattern {
  pattern: string;
  description: string;
  confidence: number;
  impact: 'positive' | 'negative' | 'neutral';
}

export interface OptimalSession {
  recommendedDuration: number;
  optimalTimeOfDay: string;
  suggestedModuleId: string;
  suggestedDifficulty: string;
  focusAreas: string[];
}

export interface DifficultyAdjustment {
  currentDifficulty: string;
  recommendedDifficulty: string;
  reason: string;
  confidence: number;
  adjustmentType: 'increase' | 'decrease' | 'maintain';
  createdAt?: Date;
}