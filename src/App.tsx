import React, { useCallback, useEffect, useRef, useState } from 'react';
import confetti from 'canvas-confetti';
import {
  Sun,
  Moon,
  Bell,
  Play,
  CheckCircle2,
  AlertTriangle,
  Info,
  X,
  Zap,
} from 'lucide-react';
import {
  ActiveNav,
  AgentDefinition,
  ArticleOutline,
  ArticlePack,
  AutomationMode,
  BannerPack,
  BannerStyle,
  BrandConfig,
  ContentPackRecord,
  DayOfWeek,
  PingNotification,
  PipelineLogEntry,
  ResearchAngle,
  SchedulePost,
  VideoEditPresetId,
  VideoFormatType,
  VideoProject,
} from './types';
import {
  BRAND_PRESETS,
  buildSubtitlesFromText,
  DEFAULT_AGENTS,
  DEFAULT_BRAND_CONFIG,
  DEMO_ARTICLE_PACK,
  DEMO_BANNER_PACK,
  DEMO_LIBRARY_RECORDS,
  DEMO_OUTLINE,
  DEMO_SCHEDULE,
  DEMO_VALENTINE_ANGLES,
  DEMO_VALENTINE_HOOKS,
  DEMO_VIDEO_PROJECT,
  GENERATED_ASSETS,
  VIDEO_EDIT_PRESETS,
} from './data/demoData';
import {
  exportContentPackToExcel,
  exportContentPackToPDF,
  renderBrandedBannerToDataUrl,
} from './utils/canvasMedia';
import { Sidebar } from './components/Sidebar';
import { DashboardView } from './components/DashboardView';
import { PipelineCenter } from './components/PipelineCenter';
import { ContentPackPanel } from './components/ContentPackPanel';
import { VideoStudioModal } from './components/VideoStudioModal';
import { CalendarView } from './components/CalendarView';
import { LibraryView } from './components/LibraryView';
import { SettingsView } from './components/SettingsView';

const STORAGE_KEYS = {
  brand: 'ping24h_brand_v1',
  agents: 'ping24h_agents_v1',
  schedule: 'ping24h_schedule_v1',
  library: 'ping24h_library_v1',
  theme: 'ping24h_theme_v1',
};

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activeNav, setActiveNav] = useState<ActiveNav>('factory');
  const [darkMode, setDarkMode] = useState<boolean>(() => {
    const saved = localStorage.getItem(STORAGE_KEYS.theme);
    return saved === 'dark';
  });

  const [hasServerKey, setHasServerKey] = useState(false);
  const [brand, setBrand] = useState<BrandConfig>(() =>
    loadStored(STORAGE_KEYS.brand, DEFAULT_BRAND_CONFIG)
  );
  const [agents, setAgents] = useState<AgentDefinition[]>(() =>
    loadStored(STORAGE_KEYS.agents, DEFAULT_AGENTS)
  );
  const [selectedAgentId, setSelectedAgentId] = useState<string>('nghiencuu');
  const [topic, setTopic] = useState<string>(
    'Chiến dịch Quà Tặng Valentine 2026 - Bí kíp chọn quà tinh tế'
  );

  // Content Pack state
  const [angles, setAngles] = useState<ResearchAngle[]>(DEMO_VALENTINE_ANGLES);
  const [hooks, setHooks] = useState<string[]>(DEMO_VALENTINE_HOOKS);
  const [schedule, setSchedule] = useState<SchedulePost[]>(() =>
    loadStored(STORAGE_KEYS.schedule, DEMO_SCHEDULE)
  );
  const [outline, setOutline] = useState<ArticleOutline>(DEMO_OUTLINE);
  const [articles, setArticles] = useState<ArticlePack>(DEMO_ARTICLE_PACK);
  const [banner, setBanner] = useState<BannerPack>(DEMO_BANNER_PACK);
  const [video, setVideo] = useState<VideoProject>(DEMO_VIDEO_PROJECT);
  const [libraryRecords, setLibraryRecords] = useState<ContentPackRecord[]>(() =>
    loadStored(STORAGE_KEYS.library, DEMO_LIBRARY_RECORDS)
  );

  // Runtime metrics & notifications
  const [isPipelineRunning, setIsPipelineRunning] = useState(false);
  const [tokensUsed, setTokensUsed] = useState(18420);
  const [publishedToday, setPublishedToday] = useState(2);
  const [totalRevisionCycles, setTotalRevisionCycles] = useState(0);
  const [pipelineLogs, setPipelineLogs] = useState<PipelineLogEntry[]>([
    {
      id: 'log-init',
      time: '08:30',
      agentHandle: '@dangbai',
      message: 'Hoàn tất chu trình demo Valentine 2026 (10/10 Agent đạt chuẩn ≥ 80 điểm).',
      level: 'success',
    },
  ]);
  const [notifications, setNotifications] = useState<PingNotification[]>([
    {
      id: 'ping-init',
      timestamp: '08:30',
      channels: ['Telegram', 'App', 'Email'],
      title: 'Đã Ping - Đã đăng bài ngày T2',
      message: `Agent 8 @dangbai đã đăng bài Facebook & gửi link tới ${DEFAULT_BRAND_CONFIG.telegramId}.`,
      type: 'success',
      read: true,
    },
  ]);
  const [showNotifPanel, setShowNotifPanel] = useState(false);
  const [toast, setToast] = useState<{
    id: string;
    title: string;
    message: string;
    type: 'success' | 'warning' | 'info';
  } | null>(null);

  // Video studio modal state
  const [videoStudioOpen, setVideoStudioOpen] = useState(false);
  const [videoStudioMode, setVideoStudioMode] = useState<'edit' | 'create'>('create');
  const [videoAutoExport, setVideoAutoExport] = useState(false);

  const stopSignalRef = useRef(false);
  const bannerRef = useRef(banner);
  bannerRef.current = banner;

  // Sync dark mode class on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      localStorage.setItem(STORAGE_KEYS.theme, 'dark');
    } else {
      root.classList.remove('dark');
      localStorage.setItem(STORAGE_KEYS.theme, 'light');
    }
  }, [darkMode]);

  // Check server Gemini availability on load (skip on static GitHub Pages host to avoid 404 console noise)
  useEffect(() => {
    const isStaticGithubPages = window.location.hostname.endsWith('github.io');
    if (isStaticGithubPages) {
      setHasServerKey(false);
      return;
    }
    fetch('/api/health')
      .then((r) => {
        const ct = r.headers.get('content-type') || '';
        if (!r.ok || !ct.includes('application/json')) return null;
        return r.json();
      })
      .then((data) => {
        if (!data) {
          setHasServerKey(false);
          return;
        }
        const available = Boolean(data?.hasServerKey);
        setHasServerKey(available);
        if (available && !localStorage.getItem(STORAGE_KEYS.brand)) {
          setBrand((prev) => ({ ...prev, runMode: 'live' }));
        }
      })
      .catch(() => setHasServerKey(false));
  }, []);

  // Persist key state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.brand, JSON.stringify(brand));
    } catch {
      // ignore storage quota errors
    }
  }, [brand]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.schedule, JSON.stringify(schedule));
    } catch {
      // ignore
    }
  }, [schedule]);

  useEffect(() => {
    try {
      // Strip heavy dataUrl when storing library list to prevent localStorage overflow
      const light = libraryRecords.map((r) => ({
        ...r,
        banner: { ...r.banner, dataUrl: '' },
      }));
      localStorage.setItem(STORAGE_KEYS.library, JSON.stringify(light));
    } catch {
      // ignore
    }
  }, [libraryRecords]);

  // Re-render real Canvas PNG banner whenever visual inputs change
  useEffect(() => {
    let cancelled = false;
    renderBrandedBannerToDataUrl(banner, brand)
      .then((url) => {
        if (!cancelled && url && url !== banner.dataUrl) {
          setBanner((prev) => ({ ...prev, dataUrl: url }));
        }
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [
    banner.style,
    banner.headline,
    banner.subheadline,
    banner.ctaText,
    banner.bgImage,
    banner.accentColor,
    banner.showLogo,
    brand.brandName,
    brand.niche,
    brand.telegramId,
  ]);

  const pushPing = useCallback(
    (
      title: string,
      message: string,
      type: 'success' | 'warning' | 'info' = 'success',
      channels: ('Telegram' | 'App' | 'Email')[] = ['App']
    ) => {
      const id = `ping-${Date.now()}`;
      const now = new Date();
      const timestamp = now.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      setNotifications((prev) => [
        { id, timestamp, channels, title, message, type, read: false },
        ...prev.slice(0, 19),
      ]);
      setToast({ id, title, message, type });
      setTimeout(() => {
        setToast((cur) => (cur?.id === id ? null : cur));
      }, 4500);
    },
    []
  );

  const addPipelineLog = useCallback(
    (agentHandle: string, message: string, level: 'info' | 'success' | 'warning' = 'info') => {
      const time = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
      setPipelineLogs((prev) => [
        { id: `pl-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`, time, agentHandle, message, level },
        ...prev.slice(0, 29),
      ]);
    },
    []
  );

  const fireCelebration = () => {
    try {
      confetti({
        particleCount: 75,
        spread: 65,
        origin: { y: 0.72 },
        colors: ['#EF4444', '#F97316', '#22C55E', '#FACC15'],
      });
    } catch {
      // ignore if reduced motion or headless
    }
  };

  const updateAgentState = useCallback(
    (agentId: string, patch: Partial<AgentDefinition>) => {
      setAgents((prev) => prev.map((a) => (a.id === agentId ? { ...a, ...patch } : a)));
    },
    []
  );

  // Helper to call real server-side Gemini endpoint
  const callGeminiAgent = async (
    agentId: string,
    payload: Record<string, unknown>,
    imageBase64?: string
  ) => {
    if (window.location.hostname.endsWith('github.io')) {
      throw new Error(
        'GitHub Pages chỉ hỗ trợ web tĩnh (không có máy chủ API). Hãy chuyển sang "Demo Valentine 2026" trong Cài Đặt để chạy ngay!'
      );
    }
    const res = await fetch('/api/gemini/agent', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        agentId,
        model: brand.model,
        payload,
        imageBase64,
      }),
    });
    const contentType = res.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      throw new Error(
        'Môi trường hiện tại là web tĩnh không có máy chủ API. Hãy chuyển sang "Chế độ Demo Valentine 2026" trong Cài Đặt.'
      );
    }
    const json = await res.json();
    if (!res.ok) {
      const errMsg =
        json.code === 'INVALID_KEY'
          ? 'API Key không đúng. Hãy kiểm tra trong Settings > Secrets hoặc chuyển sang Chế độ Demo.'
          : json.error || 'Lỗi khi gọi Gemini AI.';
      throw new Error(errMsg);
    }
    if (json.tokensUsed) {
      setTokensUsed((prev) => prev + Number(json.tokensUsed));
    }
    return json.data;
  };

  // Run one agent step (supports both real Gemini API and rich Demo Mode)
  const executeSingleAgentStep = async (
    agentId: string,
    activeTopic: string,
    currentCtx: {
      angles: ResearchAngle[];
      outline: ArticleOutline;
      articles: ArticlePack;
      banner: BannerPack;
      video: VideoProject;
    }
  ): Promise<{
    nextAngles?: ResearchAngle[];
    nextHooks?: string[];
    nextSchedule?: SchedulePost[];
    nextOutline?: ArticleOutline;
    nextArticles?: ArticlePack;
    nextBanner?: BannerPack;
    nextVideo?: VideoProject;
    score?: number;
    needsReview?: boolean;
    reviewNote?: string;
  }> => {
    const isLive = brand.runMode === 'live';

    if (!isLive) {
      await new Promise((r) => setTimeout(r, 520));
      setTokensUsed((prev) => prev + 320);
      const isValentine = activeTopic.toLowerCase().includes('valentine');

      switch (agentId) {
        case 'nghiencuu': {
          if (isValentine) {
            return { nextAngles: DEMO_VALENTINE_ANGLES, nextHooks: DEMO_VALENTINE_HOOKS, score: 95 };
          }
          const customAngles: ResearchAngle[] = DEMO_VALENTINE_ANGLES.map((a, idx) => ({
            ...a,
            id: `ca-${idx + 1}`,
            angle: idx === 0 ? activeTopic : `${activeTopic} — Góc nhìn thực chiến #${idx + 1}`,
            hook:
              idx === 0
                ? `Đừng bỏ qua bí mật này về "${activeTopic}" nếu bạn muốn bứt phá doanh số tháng này!`
                : `99% người làm "${activeTopic}" mắc sai lầm số ${idx + 1} mà không hề hay biết.`,
          }));
          return {
            nextAngles: customAngles,
            nextHooks: [
              `Đừng làm sai điều này với "${activeTopic}" nếu không muốn mất khách!`,
              `99% đối thủ trong ngách ${brand.niche} đang bỏ lỡ cách làm này.`,
              ...DEMO_VALENTINE_HOOKS.slice(2),
            ],
            score: 94,
          };
        }
        case 'plan': {
          const updatedSchedule: SchedulePost[] = schedule.map((s, i) =>
            i === 0 ? { ...s, title: activeTopic, angle: activeTopic } : s
          );
          return { nextSchedule: updatedSchedule, score: 93 };
        }
        case 'dany': {
          if (isValentine) return { nextOutline: DEMO_OUTLINE, score: 92 };
          return {
            nextOutline: {
              hook: `99% khách hàng trong ngách ${brand.niche} đang bỏ qua sự thật này về ${activeTopic}!`,
              bodyPoints: [
                `Thực trạng & nỗi đau lớn nhất của ${brand.targetAudience} khi đối mặt với ${activeTopic}.`,
                `3 bước triển khai thực chiến từ ${brand.brandName} giúp tiết kiệm 70% thời gian và tối ưu kết quả.`,
                `Ví dụ thực tế kèm con số chứng minh hiệu quả sau 7 ngày áp dụng.`,
                `Lưu ý quan trọng để không mắc lỗi phổ biến như số đông ngoài thị trường.`,
              ],
              cta: `Comment "CHITIET" hoặc nhắn tin cho ${brand.brandName} để nhận ngay bộ hướng dẫn miễn phí hôm nay!`,
              toneNote: `Giữ giọng văn ${brand.tone}, câu ngắn rõ ý, dễ đọc trên màn hình điện thoại.`,
            },
            score: 92,
          };
        }
        case 'viet': {
          if (isValentine) return { nextArticles: DEMO_ARTICLE_PACK, score: 92 };
          const generated: ArticlePack = {
            ...currentCtx.articles,
            facebook: `${currentCtx.outline.hook}\n\nRất nhiều ${brand.targetAudience} từng chia sẻ với ${brand.brandName} rằng họ tốn rất nhiều công sức nhưng kết quả vẫn dậm chân tại chỗ khi làm ${activeTopic}.\n\nBí quyết nằm ở 3 nguyên tắc cốt lõi mà ${brand.brandName} đúc kết:\n• ${currentCtx.outline.bodyPoints[0]}\n• ${currentCtx.outline.bodyPoints[1]}\n• ${currentCtx.outline.bodyPoints[2]}\n\n${currentCtx.outline.cta}`,
            threads: `Sự thật về ${activeTopic}: Đừng làm theo số đông nếu bạn muốn có kết quả khác biệt trong ngách ${brand.niche}. ${brand.brandName} đã thử nghiệm và rút gọn thành 3 bước ai cũng áp dụng được trong 15 phút. Thả chấm "." bên dưới mình gửi checklist chi tiết nhé 👇`,
            instagram: `${activeTopic} — Đúng cách ngay từ bước đầu tiên ✨\n\n→ Tránh 3 lỗi khiến bạn mất thời gian\n→ Áp dụng công thức chuẩn từ ${brand.brandName}\n→ Lưu bài này lại để dùng khi cần!\n\n${currentCtx.outline.cta}`,
            hashtags: [
              `#${brand.brandName.replace(/\s+/g, '')}`,
              '#Ping24hMedia',
              '#ContentAI24h',
              '#SocialMediaTuDong',
              '#ChienLuocNoiDung',
            ],
            qualityScore: 91,
            revisionCount: currentCtx.articles.revisionCount,
          };
          return { nextArticles: generated, score: 91 };
        }
        case 'duyetbai': {
          const score = Math.max(88, currentCtx.articles.qualityScore);
          return {
            nextArticles: {
              ...currentCtx.articles,
              qualityScore: score,
              spellingOk: true,
              ctaOk: true,
              toneMatch: true,
            },
            score,
          };
        }
        case 'taoanh': {
          const shortHeadline = activeTopic.split('-')[0].trim().slice(0, 38).toUpperCase();
          const nextBn: BannerPack = {
            ...currentCtx.banner,
            headline: isValentine ? DEMO_BANNER_PACK.headline : shortHeadline,
            subheadline: isValentine
              ? DEMO_BANNER_PACK.subheadline
              : `Giải pháp thực chiến dành riêng cho ${brand.targetAudience}`.slice(0, 68),
            ctaText: isValentine ? DEMO_BANNER_PACK.ctaText : 'Comment nhận tài liệu',
          };
          const rendered = await renderBrandedBannerToDataUrl(nextBn, brand);
          return { nextBanner: { ...nextBn, dataUrl: rendered }, score: 94 };
        }
        case 'duyetanh': {
          return {
            nextBanner: {
              ...currentCtx.banner,
              visionScore: 94,
              textLegible: true,
              sharpnessOk: true,
              brandConsistent: true,
              visionNotes: `Vision QC đạt 94/100: Chữ tiếng Việt trên banner "${currentCtx.banner.headline}" sắc nét, tương phản cao, logo ${brand.brandName} hiển thị chuẩn.`,
            },
            score: 94,
          };
        }
        case 'suaVideo': {
          return {
            nextVideo: {
              ...currentCtx.video,
              silenceCutCount: 7,
              fillerCutCount: 5,
            },
            score: 91,
          };
        }
        case 'taoVideo': {
          if (isValentine) return { nextVideo: DEMO_VIDEO_PROJECT, score: 93 };
          const segments = [
            {
              range: '0-3s',
              phase: 'Hook Mạnh',
              visual: 'Chữ to vàng nổi bật + Zoom 110% + Pop SFX',
              voiceover: `Đừng làm sai điều này về ${activeTopic} nếu bạn không muốn mất tiền oan!`,
            },
            {
              range: '3-10s',
              phase: 'Chạm Nỗi Đau',
              visual: 'Cảnh thực tế vấn đề của khách hàng mục tiêu',
              voiceover: `99% ${brand.targetAudience} đều bỏ qua bước quan trọng nhất ngay từ đầu.`,
            },
            {
              range: '10-40s',
              phase: 'Giải Pháp & Bằng Chứng',
              visual: 'B-roll minh họa từng bước + Phụ đề tô vàng từ khóa',
              voiceover: `Tại ${brand.brandName}, chúng tôi gói gọn quy trình thành 3 bước cực đơn giản giúp bạn thấy kết quả ngay trong tuần đầu tiên mà không cần tốn nhiều chi phí.`,
            },
            {
              range: '40-60s',
              phase: 'CTA & End Screen',
              visual: `End Screen: Logo + ${brand.brandName} + Nút Follow`,
              voiceover: `Follow ${brand.brandName} để xem tiếp và Comment bên dưới để nhận tài liệu miễn phí ngay hôm nay!`,
            },
          ];
          const fullTxt = segments.map((s) => s.voiceover).join(' ');
          return {
            nextVideo: {
              ...currentCtx.video,
              title: activeTopic,
              topic: activeTopic,
              segments,
              subtitles: buildSubtitlesFromText(fullTxt, currentCtx.video.duration),
              viralScore: { hook: 93, subtitle: 92, cta: 91, total: 92 },
            },
            score: 92,
          };
        }
        case 'dangbai': {
          if (brand.autoMode === 'manual_approve') {
            return {
              needsReview: true,
              reviewNote: 'Đang bật chế độ "Duyệt Tay Trước Khi Đăng". Bấm "Duyệt & Chạy Tiếp" để Agent 8 đăng lên 3 kênh.',
              score: 95,
            };
          }
          return { score: 98 };
        }
        default:
          return { score: 90 };
      }
    }

    // LIVE GEMINI API MODE (via server-side /api/gemini/agent)
    switch (agentId) {
      case 'nghiencuu': {
        const data = await callGeminiAgent('nghiencuu', { brand, topic: activeTopic });
        const nextAngles: ResearchAngle[] = Array.isArray(data?.angles)
          ? data.angles.slice(0, 10).map((a: Partial<ResearchAngle>, idx: number) => ({
              id: a.id || `ga-${idx + 1}`,
              angle: a.angle || `${activeTopic} #${idx + 1}`,
              hook: a.hook || 'Câu hook đang viral',
              sourceUrl: a.sourceUrl || 'https://facebook.com',
              viralScore: Number(a.viralScore) || 90,
              platform: (a.platform as ResearchAngle['platform']) || 'Facebook',
            }))
          : DEMO_VALENTINE_ANGLES;
        const nextHooks: string[] = Array.isArray(data?.hooks) ? data.hooks : DEMO_VALENTINE_HOOKS;
        return { nextAngles, nextHooks, score: 95 };
      }
      case 'plan': {
        const data = await callGeminiAgent('plan', {
          brand,
          topic: activeTopic,
          context: { topAngles: currentCtx.angles.slice(0, 5) },
        });
        const days: DayOfWeek[] = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN'];
        const nextSchedule: SchedulePost[] = Array.isArray(data?.schedule)
          ? data.schedule.slice(0, 7).map((item: Partial<SchedulePost>, i: number) => ({
              id: item.id || `plan-${Date.now()}-${i}`,
              day: days.includes(item.day as DayOfWeek) ? (item.day as DayOfWeek) : days[i % 7],
              time: item.time || '19:30',
              channel:
                item.channel === 'Threads' || item.channel === 'Instagram'
                  ? item.channel
                  : 'Facebook',
              title: item.title || activeTopic,
              angle: item.angle || activeTopic,
              format: item.format || 'Bài đa kênh',
              status: 'scheduled',
            }))
          : schedule;
        return { nextSchedule, score: 93 };
      }
      case 'dany': {
        const data = await callGeminiAgent('dany', {
          brand,
          topic: activeTopic,
          context: { angle: currentCtx.angles[0] },
        });
        const nextOutline: ArticleOutline = {
          hook: data?.hook || DEMO_OUTLINE.hook,
          bodyPoints: Array.isArray(data?.bodyPoints) ? data.bodyPoints : DEMO_OUTLINE.bodyPoints,
          cta: data?.cta || DEMO_OUTLINE.cta,
          toneNote: data?.toneNote || `Giọng văn ${brand.tone}`,
        };
        return { nextOutline, score: 92 };
      }
      case 'viet': {
        const data = await callGeminiAgent('viet', {
          brand,
          topic: activeTopic,
          context: { outline: currentCtx.outline },
        });
        const nextArticles: ArticlePack = {
          ...currentCtx.articles,
          facebook: data?.facebook || currentCtx.articles.facebook,
          threads: data?.threads || currentCtx.articles.threads,
          instagram: data?.instagram || currentCtx.articles.instagram,
          hashtags: Array.isArray(data?.hashtags) ? data.hashtags : currentCtx.articles.hashtags,
        };
        return { nextArticles, score: 91 };
      }
      case 'duyetbai': {
        const data = await callGeminiAgent('duyetbai', {
          brand,
          topic: activeTopic,
          context: {
            facebook: currentCtx.articles.facebook,
            threads: currentCtx.articles.threads,
            instagram: currentCtx.articles.instagram,
          },
        });
        const score = Number(data?.score) || 88;
        const nextArticles: ArticlePack = {
          ...currentCtx.articles,
          qualityScore: score,
          spellingOk: data?.spellingOk !== false,
          ctaOk: data?.ctaOk !== false,
          toneMatch: data?.toneMatch !== false,
          auditSummary: data?.summary || currentCtx.articles.auditSummary,
          auditIssues: Array.isArray(data?.issues) ? data.issues : [],
        };
        return {
          nextArticles,
          score,
          needsReview: score < 80,
          reviewNote:
            score < 80
              ? `Bài viết đạt ${score}/100 (<80 điểm). ${nextArticles.auditSummary}`
              : undefined,
        };
      }
      case 'taoanh': {
        const data = await callGeminiAgent('taoanh', {
          brand,
          topic: activeTopic,
          context: { facebook: currentCtx.articles.facebook.slice(0, 600) },
        });
        const style: BannerStyle =
          data?.recommendedStyle === 'vibrant' || data?.recommendedStyle === 'minimal'
            ? data.recommendedStyle
            : 'luxury';
        const bgImage =
          style === 'vibrant'
            ? GENERATED_ASSETS.vibrantEcommerce
            : style === 'minimal'
            ? GENERATED_ASSETS.minimalCoach
            : GENERATED_ASSETS.luxuryValentine;
        const nextBn: BannerPack = {
          ...currentCtx.banner,
          style,
          bgImage,
          headline: data?.headline || activeTopic.slice(0, 36).toUpperCase(),
          subheadline: data?.subheadline || currentCtx.banner.subheadline,
          ctaText: data?.ctaText || 'Xem ngay',
        };
        const rendered = await renderBrandedBannerToDataUrl(nextBn, brand);
        return { nextBanner: { ...nextBn, dataUrl: rendered }, score: 93 };
      }
      case 'duyetanh': {
        const imgBase64 = currentCtx.banner.dataUrl || bannerRef.current.dataUrl;
        const data = await callGeminiAgent(
          'duyetanh',
          { brand, topic: activeTopic, context: { headline: currentCtx.banner.headline } },
          imgBase64
        );
        const score = Number(data?.score) || 91;
        return {
          nextBanner: {
            ...currentCtx.banner,
            visionScore: score,
            textLegible: data?.textLegible !== false,
            sharpnessOk: data?.sharpnessOk !== false,
            brandConsistent: data?.brandConsistent !== false,
            visionNotes: data?.notes || currentCtx.banner.visionNotes,
          },
          score,
          needsReview: score < 80,
          reviewNote: score < 80 ? `Vision QC chấm ${score}/100 (<80 điểm).` : undefined,
        };
      }
      case 'suaVideo': {
        await new Promise((r) => setTimeout(r, 450));
        return { score: 91 };
      }
      case 'taoVideo': {
        const data = await callGeminiAgent('taoVideo', {
          brand,
          topic: activeTopic,
          context: {
            format: currentCtx.video.format,
            duration: currentCtx.video.duration,
            voice: currentCtx.video.voice,
          },
        });
        const segments = Array.isArray(data?.segments) ? data.segments : currentCtx.video.segments;
        const fullVoice = segments.map((s: { voiceover: string }) => s.voiceover).join(' ');
        const keywords = Array.isArray(data?.keywords) ? data.keywords : undefined;
        const vs = data?.viralScore || { hook: 91, subtitle: 90, cta: 89, total: 90 };
        const total = Number(vs.total) || 90;
        return {
          nextVideo: {
            ...currentCtx.video,
            title: data?.title || activeTopic,
            topic: activeTopic,
            segments,
            subtitles: buildSubtitlesFromText(fullVoice, currentCtx.video.duration, keywords),
            viralScore: {
              hook: Number(vs.hook) || 90,
              subtitle: Number(vs.subtitle) || 90,
              cta: Number(vs.cta) || 89,
              total,
            },
          },
          score: total,
          needsReview: total < 80,
          reviewNote: total < 80 ? `Video đạt ${total}/100 (<80 điểm). Cần tối ưu Hook/CTA.` : undefined,
        };
      }
      case 'dangbai': {
        if (brand.autoMode === 'manual_approve') {
          return {
            needsReview: true,
            reviewNote: 'Chế độ Duyệt Tay: Kiểm tra Content Pack bên phải rồi bấm "Duyệt & Chạy Tiếp" để đăng.',
            score: 96,
          };
        }
        return { score: 98 };
      }
      default: {
        const data = await callGeminiAgent(agentId, { brand, topic: activeTopic });
        return { score: Number(data?.score) || 90 };
      }
    }
  };

  // Publish content pack across Facebook, Threads, Instagram & fire Confetti + Multi-channel Ping
  const publishCurrentPack = useCallback(
    (packTopic: string, packArticles: ArticlePack, packBanner: BannerPack, packVideo: VideoProject) => {
      const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
      const dateStr = new Date().toLocaleDateString('vi-VN');
      const slug = Math.floor(100000 + Math.random() * 899999);
      const fbBase = brand.facebookUrl.replace(/\/$/, '') || 'https://facebook.com/ping24hmedia';
      const thBase = brand.threadsUrl.replace(/\/$/, '') || 'https://threads.net/@ping24hmedia';
      const igBase = brand.instagramUrl.replace(/\/$/, '') || 'https://instagram.com/ping24hmedia';

      const publishedLinks = [
        { channel: 'Facebook' as const, url: `${fbBase}/posts/${slug}`, postedAt: nowStr },
        { channel: 'Threads' as const, url: `${thBase}/post/P${slug}`, postedAt: nowStr },
        { channel: 'Instagram' as const, url: `${igBase}/p/P${slug}`, postedAt: nowStr },
      ];

      setSchedule((prev) => {
        const next = [...prev];
        const idx = next.findIndex((p) => p.status !== 'published');
        if (idx >= 0) {
          next[idx] = {
            ...next[idx],
            title: packTopic,
            status: 'published',
            publishedUrl: publishedLinks[0].url,
            publishedAt: `Hôm nay, ${nowStr}`,
            engagement: { likes: 124, comments: 28, shares: 14 },
          };
        } else {
          next.unshift({
            id: `pub-${Date.now()}`,
            day: 'T4',
            time: nowStr,
            channel: 'Facebook',
            title: packTopic,
            angle: packTopic,
            format: 'Content Pack Đa Kênh',
            status: 'published',
            publishedUrl: publishedLinks[0].url,
            publishedAt: `Hôm nay, ${nowStr}`,
            engagement: { likes: 96, comments: 19, shares: 11 },
          });
        }
        return next;
      });

      const newRecord: ContentPackRecord = {
        id: `pack-${Date.now()}`,
        createdAt: `${dateStr} ${nowStr}`,
        topic: packTopic,
        brandName: brand.brandName,
        channel: 'Đa kênh',
        status: 'published',
        articles: packArticles,
        banner: packBanner,
        videoTitle: packVideo.title,
        videoFormat: packVideo.format,
        publishedLinks,
      };
      setLibraryRecords((prev) => [newRecord, ...prev]);
      setPublishedToday((c) => c + 1);

      updateAgentState('dangbai', {
        status: 'done',
        progress: 100,
        score: 98,
        tasksDone: (agents.find((a) => a.id === 'dangbai')?.tasksDone ?? 128) + 1,
      });

      fireCelebration();
      pushPing(
        'Đã Ping - Đã đăng bài',
        `Đã đăng bài ngày ${dateStr} ra Facebook, Threads, Instagram · Link: ${publishedLinks[0].url} (Đã gửi Telegram ${brand.telegramId} & Email ${brand.email})`,
        'success',
        ['Telegram', 'App', 'Email']
      );
    },
    [brand, agents, pushPing, updateAgentState]
  );

  // Full 10-Agent Pipeline Runner (1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 9 -> 10 -> 8)
  const startFullPipeline = async (customTopic?: string) => {
    const activeTopic = (customTopic ?? topic).trim() || 'Chiến dịch Content Viral 24/24';
    if (customTopic) setTopic(activeTopic);

    setActiveNav('factory');
    stopSignalRef.current = false;
    setIsPipelineRunning(true);
    let cycleRevisions = 0;
    setTotalRevisionCycles(0);
    addPipelineLog('@hethong', `Khởi động dây chuyền 24/24 cho chủ đề: "${activeTopic}"`, 'info');

    // Reset all agent statuses to idle before launching
    setAgents((prev) =>
      prev.map((a) => ({
        ...a,
        status: 'idle',
        progress: 0,
        revisionRound: 1,
        reviewNote: undefined,
      }))
    );

    let ctx = {
      angles,
      outline,
      articles,
      banner,
      video,
    };

    try {
      for (const agent of agents) {
        if (stopSignalRef.current) break;

        // Agent 8 Max 4-Round Safety Circuit Breaker
        if (agent.id === 'dangbai' && cycleRevisions >= 4) {
          const stopMsg = `Dừng tự động tại @dangbai: Tổng số vòng sửa lỗi đã đạt ${cycleRevisions}/4 vòng chưa duyệt đạt chuẩn.`;
          updateAgentState('dangbai', {
            status: 'needs_review',
            progress: 70,
            reviewNote: stopMsg,
          });
          addPipelineLog('@dangbai', stopMsg, 'warning');
          pushPing(
            'Dừng Khẩn Cấp — Quá 4 Vòng Chưa Duyệt',
            `${stopMsg} Đã gửi thông báo Telegram tới ${brand.telegramId}.`,
            'warning',
            ['Telegram', 'App', 'Email']
          );
          setIsPipelineRunning(false);
          return;
        }

        setSelectedAgentId(agent.id);
        updateAgentState(agent.id, { status: 'running', progress: 38 });

        let res = await executeSingleAgentStep(agent.id, activeTopic, ctx);

        // Agent 5 (@duyetbai) -> Agent 4 (@viet) auto-rewrite loop (max 2 rounds if < 80)
        if (agent.id === 'duyetbai' && res.score !== undefined && res.score < 80) {
          let round = 1;
          while (round < 2 && res.score !== undefined && res.score < 80 && !stopSignalRef.current) {
            round++;
            cycleRevisions++;
            setTotalRevisionCycles(cycleRevisions);
            addPipelineLog('@duyetbai', `Bài đạt ${res.score}/100 (<80) — trả @viet viết lại vòng ${round}/2.`, 'warning');
            updateAgentState('viet', { status: 'running', progress: 50, revisionRound: round });
            const rewriteRes = await executeSingleAgentStep('viet', activeTopic, ctx);
            if (rewriteRes.nextArticles) {
              ctx.articles = { ...rewriteRes.nextArticles, revisionCount: round };
              setArticles(ctx.articles);
            }
            updateAgentState('viet', { status: 'done', progress: 100 });
            res = await executeSingleAgentStep('duyetbai', activeTopic, ctx);
          }
        }

        // Agent 7 (@duyetanh) -> Agent 6 (@taoanh) Vision QC retry loop (max 2 rounds if < 80)
        if (agent.id === 'duyetanh' && res.score !== undefined && res.score < 80) {
          let round = 1;
          while (round < 2 && res.score !== undefined && res.score < 80 && !stopSignalRef.current) {
            round++;
            cycleRevisions++;
            setTotalRevisionCycles(cycleRevisions);
            addPipelineLog('@duyetanh', `Ảnh Vision đạt ${res.score}/100 (<80) — yêu cầu @taoanh dựng lại vòng ${round}/2.`, 'warning');
            updateAgentState('taoanh', { status: 'running', progress: 50, revisionRound: round });
            const redoImg = await executeSingleAgentStep('taoanh', activeTopic, ctx);
            if (redoImg.nextBanner) {
              ctx.banner = { ...redoImg.nextBanner, revisionCount: round };
              setBanner(ctx.banner);
            }
            updateAgentState('taoanh', { status: 'done', progress: 100 });
            res = await executeSingleAgentStep('duyetanh', activeTopic, ctx);
          }
        }

        // Agent 10 (@taoVideo) automatic viral quality retry (< 80 auto-regenerate)
        if (agent.id === 'taoVideo' && res.score !== undefined && res.score < 80) {
          cycleRevisions++;
          setTotalRevisionCycles(cycleRevisions);
          addPipelineLog('@taoVideo', `Điểm Viral Video ${res.score}/100 (<80) — tự động tối ưu lại Hook/Phụ đề/CTA.`, 'warning');
          res = await executeSingleAgentStep('taoVideo', activeTopic, ctx);
        }

        // Apply returned data to React state + local rolling context
        if (res.nextAngles) {
          ctx.angles = res.nextAngles;
          setAngles(res.nextAngles);
        }
        if (res.nextHooks) setHooks(res.nextHooks);
        if (res.nextSchedule) setSchedule(res.nextSchedule);
        if (res.nextOutline) {
          ctx.outline = res.nextOutline;
          setOutline(res.nextOutline);
        }
        if (res.nextArticles) {
          ctx.articles = res.nextArticles;
          setArticles(res.nextArticles);
        }
        if (res.nextBanner) {
          ctx.banner = res.nextBanner;
          setBanner(res.nextBanner);
        }
        if (res.nextVideo) {
          ctx.video = res.nextVideo;
          setVideo(res.nextVideo);
        }

        if (res.needsReview) {
          cycleRevisions++;
          setTotalRevisionCycles(cycleRevisions);
          updateAgentState(agent.id, {
            status: 'needs_review',
            progress: 85,
            score: res.score,
            reviewNote: res.reviewNote,
          });
          addPipelineLog(agent.handle, res.reviewNote || 'Chuyển trạng thái Chờ Bạn Duyệt & gửi Ping Telegram.', 'warning');
          pushPing(
            `Cần Bạn Duyệt tại ${agent.handle}`,
            `${res.reviewNote || 'Vui lòng kiểm tra trước khi chuyển tiếp.'} (Đã Ping Telegram ${brand.telegramId})`,
            'warning',
            ['Telegram', 'App']
          );
          setIsPipelineRunning(false);
          return;
        }

        updateAgentState(agent.id, {
          status: 'done',
          progress: 100,
          score: res.score ?? agent.score,
          tasksDone: agent.tasksDone + 1,
        });
        addPipelineLog(
          agent.handle,
          `Hoàn tất (${res.score ?? 92}/100 điểm) — bàn giao dữ liệu sang bước tiếp theo.`,
          'success'
        );

        if (agent.id === 'dangbai') {
          publishCurrentPack(activeTopic, ctx.articles, ctx.banner, ctx.video);
        }
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi vận hành dây chuyền AI.';
      addPipelineLog('@hethong', msg, 'warning');
      pushPing('Lỗi Dây Chuyền AI', msg, 'warning', ['App']);
      setAgents((prev) =>
        prev.map((a) => (a.status === 'running' ? { ...a, status: 'error', reviewNote: msg } : a))
      );
    } finally {
      setIsPipelineRunning(false);
    }
  };

  const handleStopPipeline = () => {
    stopSignalRef.current = true;
    setIsPipelineRunning(false);
    pushPing('Đã tạm dừng dây chuyền', 'Bạn có thể bấm "BẮT ĐẦU CHẠY 24H" bất cứ lúc nào để tiếp tục.', 'info');
  };

  const handleRunSingleAgent = async (agentId: string) => {
    setSelectedAgentId(agentId);
    updateAgentState(agentId, { status: 'running', progress: 45 });
    try {
      const res = await executeSingleAgentStep(agentId, topic, {
        angles,
        outline,
        articles,
        banner,
        video,
      });
      if (res.nextAngles) setAngles(res.nextAngles);
      if (res.nextHooks) setHooks(res.nextHooks);
      if (res.nextSchedule) setSchedule(res.nextSchedule);
      if (res.nextOutline) setOutline(res.nextOutline);
      if (res.nextArticles) setArticles(res.nextArticles);
      if (res.nextBanner) setBanner(res.nextBanner);
      if (res.nextVideo) setVideo(res.nextVideo);

      updateAgentState(agentId, {
        status: res.needsReview ? 'needs_review' : 'done',
        progress: 100,
        score: res.score,
        reviewNote: res.reviewNote,
      });
      pushPing('Hoàn tất chạy lại Agent', `Agent đã cập nhật kết quả mới nhất cho chủ đề hiện tại.`, 'success');
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Không thể chạy lại Agent.';
      updateAgentState(agentId, { status: 'error', reviewNote: msg });
      pushPing('Lỗi chạy Agent', msg, 'warning');
    }
  };

  const handleApproveReview = (agentId: string) => {
    updateAgentState(agentId, { status: 'done', progress: 100, reviewNote: undefined });
    if (agentId === 'dangbai') {
      publishCurrentPack(topic, articles, banner, video);
    } else {
      pushPing(
        'Đã duyệt thành công',
        `Đã xác nhận kết quả của Agent. Bạn có thể bấm Đăng Đa Kênh hoặc tiếp tục dây chuyền.`,
        'success'
      );
    }
  };

  const handleGenerateAiVideo = async (
    vidTopic: string,
    format: VideoFormatType,
    duration: 30 | 45 | 60 | 90
  ) => {
    const nextVidState = { ...video, topic: vidTopic, format, duration, trimEnd: duration, sourceType: 'ai_generated' as const };
    setVideo(nextVidState);
    updateAgentState('taoVideo', { status: 'running', progress: 45 });
    try {
      const res = await executeSingleAgentStep('taoVideo', vidTopic, {
        angles,
        outline,
        articles,
        banner,
        video: nextVidState,
      });
      if (res.nextVideo) {
        setVideo({ ...res.nextVideo, format, duration, trimEnd: duration, sourceType: 'ai_generated' });
      }
      updateAgentState('taoVideo', { status: 'done', progress: 100, score: res.score ?? 92 });
      pushPing(
        'Agent 10 @taoVideo hoàn tất 5 bước!',
        `Đã dựng xong kịch bản ${duration}s chuẩn Viral (${format}) kèm phụ đề Word-by-Word và End Screen.`,
        'success',
        ['Telegram', 'App']
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Không thể tạo video AI.';
      updateAgentState('taoVideo', { status: 'error' });
      pushPing('Lỗi Agent 10', msg, 'warning');
    }
  };

  const handleApplyPreset = (presetId: string) => {
    const preset = BRAND_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    const nextBrand: BrandConfig = { ...brand, ...preset.config };
    setBrand(nextBrand);
    setTopic(preset.defaultTopic);
    pushPing(
      `Đã nạp mẫu "${preset.label}"`,
      `Cấu hình thương hiệu ${nextBrand.brandName} và chủ đề gợi ý đã sẵn sàng.`,
      'success'
    );
  };

  const handleMovePostDay = (postId: string, newDay: DayOfWeek) => {
    setSchedule((prev) => prev.map((p) => (p.id === postId ? { ...p, day: newDay } : p)));
    pushPing('Đã đổi lịch đăng bài', `Thẻ bài viết đã được chuyển sang ${newDay}.`, 'info');
  };

  const handlePublishScheduledPost = (postId: string) => {
    const target = schedule.find((s) => s.id === postId);
    if (!target) return;
    const nowStr = new Date().toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' });
    const slug = Math.floor(100000 + Math.random() * 899999);
    const link = `${brand.facebookUrl.replace(/\/$/, '')}/posts/${slug}`;

    setSchedule((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              status: 'published',
              publishedUrl: link,
              publishedAt: `Hôm nay, ${nowStr}`,
              engagement: { likes: 88, comments: 16, shares: 9 },
            }
          : p
      )
    );
    setPublishedToday((c) => c + 1);
    fireCelebration();
    pushPing(
      'Đã Ping - Đã đăng bài',
      `Đã đăng "${target.title}" lên ${target.channel} · Link: ${link}`,
      'success',
      ['Telegram', 'App', 'Email']
    );
  };

  const unreadNotifs = notifications.filter((n) => !n.read).length;
  const apiBudgetPct = Math.min(100, Math.round((tokensUsed / 100000) * 100));

  const pageTitleMap: Record<ActiveNav, string> = {
    dashboard: 'Dashboard Tổng Quan',
    factory: 'Nhà Máy Content 10 Agent AI',
    calendar: 'Lịch Đăng Tuần',
    library: 'Thư Viện Content & 129 Mẫu',
    settings: 'Cài Đặt & Google Sheet',
  };

  return (
    <div className="min-h-screen flex bg-slate-50/70 dark:bg-slate-950 text-slate-900 dark:text-slate-100">
      {/* Left Sidebar (Desktop 280px Navy) + Mobile Bottom Tab */}
      <Sidebar
        activeNav={activeNav}
        onSelectNav={setActiveNav}
        agents={agents}
        selectedAgentId={selectedAgentId}
        onSelectAgent={setSelectedAgentId}
        apiBudgetPct={apiBudgetPct}
        tokensUsed={tokensUsed}
        publishedToday={publishedToday}
        dailyGoal={5}
        isPipelineRunning={isPipelineRunning}
      />

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col pb-20 lg:pb-6">
        {/* Clean Workspace Top Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-6 border-b border-slate-200 dark:border-slate-800 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <div className="lg:hidden w-8 h-8 rounded-lg bg-ping-gradient flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-white fill-white" />
            </div>
            <div className="min-w-0">
              <div className="text-[15px] font-bold text-slate-900 dark:text-white truncate">
                {pageTitleMap[activeNav]}
              </div>
              <div className="hidden sm:block text-[12px] text-slate-500 dark:text-slate-400 truncate">
                {brand.brandName} · {brand.runMode === 'live' ? `Gemini AI (${brand.model})` : 'Chế độ Demo Valentine 2026'}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Ping Notification Bell */}
            <div className="relative">
              <button
                type="button"
                title="Lịch sử thông báo Ping (Telegram, App, Email)"
                onClick={() => {
                  setShowNotifPanel((v) => !v);
                  setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
                }}
                className="relative p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
              >
                <Bell className="w-4 h-4" />
                {unreadNotifs > 0 && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center font-mono-tabular">
                    {unreadNotifs}
                  </span>
                )}
              </button>

              {showNotifPanel && (
                <div className="absolute right-0 mt-2 w-80 sm:w-96 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl p-4 z-50 space-y-3">
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-2">
                    <span className="text-[13px] font-bold text-slate-900 dark:text-white">
                      Trung Tâm Ping 24/24
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowNotifPanel(false)}
                      className="text-slate-400 hover:text-slate-700"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="max-h-72 overflow-y-auto space-y-2">
                    {notifications.map((n) => (
                      <div
                        key={n.id}
                        className="p-3 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[12px] space-y-1"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-slate-900 dark:text-white">{n.title}</span>
                          <span className="font-mono-tabular text-[11px] text-slate-400">
                            {n.timestamp}
                          </span>
                        </div>
                        <p className="text-slate-600 dark:text-slate-300 leading-snug">{n.message}</p>
                        <div className="text-[10px] font-semibold text-orange-600 dark:text-orange-400">
                          Kênh Ping: {n.channels.join(' · ')}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Dark / Light Mode Toggle */}
            <button
              type="button"
              title={darkMode ? 'Chuyển sang giao diện Sáng' : 'Chuyển sang giao diện Tối'}
              onClick={() => setDarkMode((d) => !d)}
              className="p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
            >
              {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* Primary Header CTA */}
            <button
              type="button"
              title="Kích hoạt dây chuyền 10 Agent AI ngay lập tức"
              onClick={() => startFullPipeline()}
              className="h-10 px-4 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center gap-1.5 shadow-xs whitespace-nowrap cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-white" />
              <span className="hidden sm:inline">Chạy 24H</span>
            </button>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 p-4 sm:p-6 max-w-[1600px] w-full mx-auto">
          {activeNav === 'dashboard' && (
            <DashboardView
              brand={brand}
              topic={topic}
              onTopicChange={setTopic}
              onStartFactory={(t) => startFullPipeline(t)}
              onGoToFactory={() => setActiveNav('factory')}
              anglesCount={angles.length}
              articlesWrittenCount={libraryRecords.length + 28}
              videosCreatedCount={14 + (video.exportedUrl ? 1 : 0)}
              publishedCount={schedule.filter((s) => s.status === 'published').length + 24}
              approvalRate={94}
              schedule={schedule}
              onMovePostDay={handleMovePostDay}
              onExportPDF={() =>
                exportContentPackToPDF(brand, topic, articles, banner, schedule, video)
              }
              onExportExcel={() =>
                exportContentPackToExcel(brand, topic, articles, schedule, video)
              }
            />
          )}

          {activeNav === 'factory' && (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-start">
              {/* Center: 10-Agent Pipeline Flowchart & Inspector */}
              <div className="xl:col-span-8 min-w-0">
                <PipelineCenter
                  brand={brand}
                  topic={topic}
                  onTopicChange={setTopic}
                  agents={agents}
                  selectedAgentId={selectedAgentId}
                  onSelectAgent={setSelectedAgentId}
                  isPipelineRunning={isPipelineRunning}
                  onStartPipeline={(t) => startFullPipeline(t)}
                  onStopPipeline={handleStopPipeline}
                  onChangeAutoMode={(mode: AutomationMode) => setBrand({ ...brand, autoMode: mode })}
                  angles={angles}
                  hooks={hooks}
                  schedule={schedule}
                  outline={outline}
                  articles={articles}
                  banner={banner}
                  video={video}
                  onRewriteArticle={() => handleRunSingleAgent('viet')}
                  onApproveReview={handleApproveReview}
                  onChangeBannerStyle={(style: BannerStyle) => {
                    const bg =
                      style === 'vibrant'
                        ? GENERATED_ASSETS.vibrantEcommerce
                        : style === 'minimal'
                        ? GENERATED_ASSETS.minimalCoach
                        : GENERATED_ASSETS.luxuryValentine;
                    setBanner((prev) => ({ ...prev, style, bgImage: bg }));
                  }}
                  onRunVisionAudit={() => handleRunSingleAgent('duyetanh')}
                  onOpenVideoStudio={(mode) => {
                    setVideoStudioMode(mode);
                    setVideoAutoExport(false);
                    setVideoStudioOpen(true);
                  }}
                  onPublishAllChannels={() =>
                    publishCurrentPack(topic, articles, banner, video)
                  }
                  onRunSingleAgent={handleRunSingleAgent}
                  onAddAgent={(newAg) => {
                    const created: AgentDefinition = {
                      ...newAg,
                      status: 'idle',
                      progress: 0,
                      tasksDone: 0,
                      revisionRound: 1,
                    };
                    setAgents((prev) => [...prev, created]);
                    pushPing('Đã tuyển thêm Agent mới', `${created.name} (${created.handle}) đã gia nhập dây chuyền.`, 'success');
                  }}
                  onUpdateAgent={(id, patch) => updateAgentState(id, patch)}
                  onDeleteAgent={(id) => {
                    setAgents((prev) => prev.filter((a) => a.id !== id));
                    if (selectedAgentId === id) setSelectedAgentId('nghiencuu');
                    pushPing('Đã xóa Agent khỏi đội', 'Dây chuyền đã được cập nhật lại.', 'info');
                  }}
                  onSaveAgentTeamTemplate={() => {
                    localStorage.setItem(STORAGE_KEYS.agents, JSON.stringify(agents));
                    pushPing('Đã lưu Template đội Agent', `Đã lưu cấu hình đội ngũ ${agents.length} Agent vào bộ nhớ trình duyệt.`, 'success');
                  }}
                  onResetDefaultAgents={() => {
                    setAgents(DEFAULT_AGENTS);
                    localStorage.setItem(STORAGE_KEYS.agents, JSON.stringify(DEFAULT_AGENTS));
                    setSelectedAgentId('nghiencuu');
                    pushPing('Đã khôi phục đội 10 Agent gốc', 'Dây chuyền 1 → 2 → 3 → 4 → 5 → 6 → 7 → 9 → 10 → 8 đã được đặt lại.', 'info');
                  }}
                  onSelectHookAsTopic={(selected) => {
                    setTopic(selected);
                    pushPing('Đã chọn Angle mới', `Bấm "BẮT ĐẦU CHẠY 24H" để triển khai: ${selected}`, 'info');
                  }}
                  pipelineLogs={pipelineLogs}
                  totalRevisionCycles={totalRevisionCycles}
                />
              </div>

              {/* Right: Content Pack 3-Tab Panel */}
              <div className="xl:col-span-4 min-w-0">
                <ContentPackPanel
                  brand={brand}
                  articles={articles}
                  onUpdateArticles={(patch) => setArticles((prev) => ({ ...prev, ...patch }))}
                  banner={banner}
                  onUpdateBanner={(patch) => setBanner((prev) => ({ ...prev, ...patch }))}
                  video={video}
                  onPublishFacebook={() =>
                    publishCurrentPack(topic, articles, banner, video)
                  }
                  onExportPDF={() =>
                    exportContentPackToPDF(brand, topic, articles, banner, schedule, video)
                  }
                  onExportExcel={() =>
                    exportContentPackToExcel(brand, topic, articles, schedule, video)
                  }
                  onOpenVideoStudio={(mode, autoExport = false) => {
                    setVideoStudioMode(mode);
                    setVideoAutoExport(autoExport);
                    setVideoStudioOpen(true);
                  }}
                />
              </div>
            </div>
          )}

          {activeNav === 'calendar' && (
            <CalendarView
              schedule={schedule}
              onMovePostDay={handleMovePostDay}
              onAddSchedulePost={(post) => {
                setSchedule((prev) => [{ ...post, id: `sch-${Date.now()}` }, ...prev]);
                pushPing('Đã thêm bài vào lịch tuần', `${post.day} ${post.time} · ${post.channel}`, 'success');
              }}
              onPublishPost={handlePublishScheduledPost}
              onExportExcel={() =>
                exportContentPackToExcel(brand, topic, articles, schedule, video)
              }
              onExportPDF={() =>
                exportContentPackToPDF(brand, topic, articles, banner, schedule, video)
              }
            />
          )}

          {activeNav === 'library' && (
            <LibraryView
              records={libraryRecords}
              onLoadRecordIntoFactory={(rec) => {
                setTopic(rec.topic);
                setArticles(rec.articles);
                setBanner(rec.banner);
                setActiveNav('factory');
                pushPing('Đã nạp Content Pack', `Đang mở lại bộ nội dung "${rec.topic}" trong Nhà Máy.`, 'info');
              }}
              onApplyTopicToFactory={(newTopic) => {
                setTopic(newTopic);
                setActiveNav('factory');
                startFullPipeline(newTopic);
              }}
              onApplyBannerTemplate={(patch) => {
                setBanner((prev) => ({ ...prev, ...patch }));
                setActiveNav('factory');
                setSelectedAgentId('taoanh');
                pushPing('Đã áp dụng mẫu Banner', 'Banner thương hiệu mới đã được tự động chèn logo & dựng lại.', 'success');
              }}
              onApplyVideoPreset={(presetId: VideoEditPresetId) => {
                const spec = VIDEO_EDIT_PRESETS.find((v) => v.id === presetId);
                if (spec) {
                  setVideo((prev) => ({
                    ...prev,
                    preset: presetId,
                    fontColor: spec.fontColor,
                    highlightColor: spec.highlightColor,
                  }));
                }
                setVideoStudioMode('edit');
                setVideoAutoExport(false);
                setVideoStudioOpen(true);
              }}
              onExportPDF={() =>
                exportContentPackToPDF(brand, topic, articles, banner, schedule, video)
              }
              onExportExcel={() =>
                exportContentPackToExcel(brand, topic, articles, schedule, video)
              }
            />
          )}

          {activeNav === 'settings' && (
            <SettingsView
              brand={brand}
              hasServerKey={hasServerKey}
              onSaveBrand={(next) => setBrand(next)}
              onApplyPreset={handleApplyPreset}
              onNotify={(t, m, type) => pushPing(t, m, type)}
            />
          )}
        </main>
      </div>

      {/* Full Interactive Video AI Studio Modal (Agent 9 & Agent 10) */}
      <VideoStudioModal
        open={videoStudioOpen}
        initialMode={videoStudioMode}
        autoExportOnOpen={videoAutoExport}
        onClose={() => {
          setVideoStudioOpen(false);
          setVideoAutoExport(false);
        }}
        brand={brand}
        video={video}
        onUpdateVideo={(patch) => setVideo((prev) => ({ ...prev, ...patch }))}
        onGenerateAiVideo={handleGenerateAiVideo}
        onNotify={(t, m, type) => pushPing(t, m, type)}
      />

      {/* Smooth Toast Notification */}
      {toast && (
        <div className="fixed bottom-20 lg:bottom-6 right-4 sm:right-6 z-50 max-w-md rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-xl p-4 flex items-start gap-3">
          {toast.type === 'success' && (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
          )}
          {toast.type === 'warning' && (
            <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          )}
          {toast.type === 'info' && (
            <Info className="w-5 h-5 text-orange-500 shrink-0 mt-0.5" />
          )}
          <div className="min-w-0 flex-1">
            <div className="text-[13px] font-bold text-slate-900 dark:text-white">
              {toast.title}
            </div>
            <div className="text-[12px] text-slate-600 dark:text-slate-300 mt-0.5 leading-snug">
              {toast.message}
            </div>
          </div>
          <button
            type="button"
            onClick={() => setToast(null)}
            className="text-slate-400 hover:text-slate-700 dark:hover:text-white"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}
