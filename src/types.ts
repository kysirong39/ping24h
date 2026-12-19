export type BrandTone = 'Hài hước' | 'Chuyên gia' | 'Gần gũi';

export type GeminiModelId = 'gemini-4-hydrogen' | 'gemini-3.5-flash-lite';

export type RunMode = 'demo' | 'live';

export type AutomationMode = 'auto_100' | 'manual_approve';

export interface BrandConfig {
  brandName: string;
  niche: string;
  targetAudience: string;
  monthlyGoal: string;
  tone: BrandTone;
  facebookUrl: string;
  threadsUrl: string;
  instagramUrl: string;
  telegramId: string;
  email: string;
  sheetUrl: string;
  model: GeminiModelId;
  runMode: RunMode;
  autoMode: AutomationMode;
}

export type AgentStatus = 'idle' | 'running' | 'done' | 'needs_review' | 'error';

export type CoreAgentId =
  | 'nghiencuu'
  | 'plan'
  | 'dany'
  | 'viet'
  | 'duyetbai'
  | 'taoanh'
  | 'duyetanh'
  | 'suaVideo'
  | 'taoVideo'
  | 'dangbai';

export interface AgentDefinition {
  id: string;
  number: number;
  handle: string;
  name: string;
  role: string;
  description: string;
  status: AgentStatus;
  progress: number;
  tasksDone: number;
  score?: number;
  revisionRound: number;
  reviewNote?: string;
  customPrompt?: string;
  isCustom?: boolean;
  accentColor: string;
}

export interface ResearchAngle {
  id: string;
  angle: string;
  hook: string;
  sourceUrl: string;
  viralScore: number;
  platform: 'Facebook' | 'Threads' | 'Instagram' | 'TikTok';
}

export type DayOfWeek = 'T2' | 'T3' | 'T4' | 'T5' | 'T6' | 'T7' | 'CN';
export type SocialChannel = 'Facebook' | 'Threads' | 'Instagram';

export interface SchedulePost {
  id: string;
  day: DayOfWeek;
  time: string;
  channel: SocialChannel;
  title: string;
  angle: string;
  format: string;
  status: 'draft' | 'needs_review' | 'scheduled' | 'published';
  publishedUrl?: string;
  publishedAt?: string;
  engagement?: {
    likes: number;
    comments: number;
    shares: number;
  };
}

export interface ArticleOutline {
  hook: string;
  bodyPoints: string[];
  cta: string;
  toneNote: string;
}

export interface ArticlePack {
  facebook: string;
  threads: string;
  instagram: string;
  hashtags: string[];
  qualityScore: number;
  spellingOk: boolean;
  ctaOk: boolean;
  toneMatch: boolean;
  auditSummary: string;
  auditIssues: string[];
  revisionCount: number;
}

export type BannerStyle = 'luxury' | 'vibrant' | 'minimal';

export interface BannerPack {
  style: BannerStyle;
  headline: string;
  subheadline: string;
  ctaText: string;
  bgImage: string;
  accentColor: string;
  showLogo: boolean;
  visionScore: number;
  visionNotes: string;
  textLegible: boolean;
  sharpnessOk: boolean;
  brandConsistent: boolean;
  revisionCount: number;
  dataUrl: string;
}

export type VideoEditPresetId =
  | 'caption_pop'
  | 'ant_lon'
  | 'max_vfx'
  | 'expert_talk'
  | 'vong_do_sach'
  | 'toi_gian_sang'
  | 'walk_and_talk'
  | 'chuyen_gia_sang'
  | 'vani';

export type VideoAspectRatio = '9:16' | '1:1' | '16:9';

export type VideoFormatType =
  | 'Kể Chuyện'
  | 'Top 5 / List'
  | 'Hook Mạnh'
  | 'Hỏi - Đáp'
  | 'Walk and Talk';

export type VietnameseVoice = 'Nam Bắc' | 'Nữ Bắc' | 'Nam Nam' | 'Nữ Nam';

export interface SubtitleWord {
  id: string;
  text: string;
  start: number;
  end: number;
  isKeyword?: boolean;
  customColor?: string;
}

export interface VideoScriptSegment {
  range: string;
  phase: string;
  visual: string;
  voiceover: string;
}

export interface VideoProject {
  sourceType: 'upload' | 'ai_generated';
  rawVideoUrl: string | null;
  rawFileName?: string;
  title: string;
  topic: string;
  format: VideoFormatType;
  voice: VietnameseVoice;
  speed: number;
  duration: 30 | 45 | 60 | 90;
  aspectRatio: VideoAspectRatio;
  preset: VideoEditPresetId;
  musicTrack: string;
  musicDuckingDb: number;
  zoomEmphasis: boolean;
  popVfx: boolean;
  brollEnabled: boolean;
  brollImage: string;
  silenceCutCount: number;
  fillerCutCount: number;
  silenceSegments?: { start: number; end: number }[];
  trimStart: number;
  trimEnd: number;
  fontColor: string;
  highlightColor: string;
  fontFamily: string;
  subtitles: SubtitleWord[];
  segments: VideoScriptSegment[];
  viralScore: {
    hook: number;
    subtitle: number;
    cta: number;
    total: number;
  };
  exportedUrl?: string;
}

export interface PipelineLogEntry {
  id: string;
  time: string;
  agentHandle: string;
  message: string;
  level: 'info' | 'success' | 'warning';
}

export interface ContentPackRecord {
  id: string;
  createdAt: string;
  topic: string;
  brandName: string;
  channel: SocialChannel | 'Đa kênh';
  status: 'published' | 'needs_review' | 'draft';
  articles: ArticlePack;
  banner: BannerPack;
  videoTitle: string;
  videoFormat: VideoFormatType;
  publishedLinks: { channel: SocialChannel; url: string; postedAt: string }[];
}

export interface PingNotification {
  id: string;
  timestamp: string;
  channels: ('Telegram' | 'App' | 'Email')[];
  title: string;
  message: string;
  type: 'success' | 'warning' | 'info';
  read: boolean;
}

export type ActiveNav = 'dashboard' | 'factory' | 'calendar' | 'library' | 'settings';
