export interface ContentPlanDay {
  day: string;
  topic: string;
  format: 'Post' | 'Reel' | 'Story' | 'Video' | 'Carousel';
  idea: string;
  hook: string;
}

export interface SwotAnalysis {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface AudiencePersona {
  type: string; // e.g., "Tech-savvy Millennials"
  interests: string[];
  painPoints: string[];
}

export interface CompetitorInsight {
  name: string; // Competitor name or "General Competitor" if not specific
  keyTakeaway: string; // What can we learn from them?
}

export interface ProfileStats {
  followers: string;
  following: string;
  postsCount: string;
  bio: string;
}

export interface RecentPost {
  titleOrTopic: string;
  insight: string; // Brief analysis of this specific post
}

export interface AnalysisResult {
  pageName: string;
  niche: string;
  summary: string;
  
  // Real Data Extracted
  profileStats: ProfileStats;
  recentPostsDetected: RecentPost[];

  // Deep Analysis Fields
  audience: AudiencePersona;
  brandVoice: string; // e.g. "Authoritative yet approachable"
  visualStyle: string; // e.g. "Clean, minimalist, high contrast"
  competitors: CompetitorInsight[];
  recommendedHashtags: string[];
  
  swot: SwotAnalysis;
  postingTimes: string[];
  engagementStrategy: string[];
  growthTips: string[];
  contentPlan: ContentPlanDay[];
}

export interface GroundingSource {
  title: string;
  url: string;
}