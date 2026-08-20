export type MissionStep =
  | 'welcome'
  | 'video_intro'
  | 'explore'
  | 'protect'
  | 'respect'
  | 'collaborate'
  | 'challenge'
  | 'reflect'
  | 'summary';

export interface CategoryScore {
  literacy: number;
  security: number;
  ethics: number;
  collaboration: number;
}

export interface ReflectionData {
  studentName: string;
  studentClass: string;
  habitChange: string;
  mostImportantPillar: string;
  pastExperience: string;
  digitalPromise: string;
  completedAt?: string;
}

export interface SecurityScenario {
  id: number;
  title: string;
  situation: string;
  contextTag: string;
  iconName: string;
  options: {
    id: string;
    text: string;
    isSafe: boolean;
    feedback: string;
    riskAnalysis: string;
  }[];
}

export interface ConsequenceOption {
  id: string;
  label: string;
  actionText: string;
  isRecommended: boolean;
  chain: {
    step1Action: string;
    step2Immediate: string;
    step3SocialImpact: string;
    step4LongTerm: string;
  };
  takeaway: string;
}

export interface ConsequenceScenario {
  id: number;
  title: string;
  tag: string;
  situation: string;
  options: ConsequenceOption[];
}

export interface CollaborateScenario {
  id: number;
  title: string;
  situation: string;
  involvedPerson: string;
  role: string;
  chatSnippet?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
    feedback: string;
  }[];
}

export interface QuizQuestion {
  id: number;
  category: 'literacy' | 'security' | 'ethics' | 'collaboration';
  type: 'multiple_choice' | 'true_false' | 'scenario';
  question: string;
  context?: string;
  options: {
    id: string;
    text: string;
    isCorrect: boolean;
  }[];
  explanation: string;
}

export interface Badge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedAtStep: MissionStep;
}
