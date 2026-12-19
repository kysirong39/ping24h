import React, { useState } from 'react';
import {
  Play,
  Square,
  CheckCircle2,
  AlertTriangle,
  Clock,
  RefreshCw,
  ExternalLink,
  Copy,
  Check,
  Film,
  Sparkles,
  Send,
  ShieldCheck,
  Users,
  Plus,
  Trash2,
  Save,
  Edit3,
  X,
} from 'lucide-react';
import {
  AgentDefinition,
  ArticleOutline,
  ArticlePack,
  AutomationMode,
  BannerPack,
  BannerStyle,
  BrandConfig,
  PipelineLogEntry,
  ResearchAngle,
  SchedulePost,
  VideoProject,
} from '../types';
import { AgentAvatar } from './AgentAvatar';

interface PipelineCenterProps {
  brand: BrandConfig;
  topic: string;
  onTopicChange: (val: string) => void;
  agents: AgentDefinition[];
  selectedAgentId: string;
  onSelectAgent: (id: string) => void;
  isPipelineRunning: boolean;
  onStartPipeline: (customTopic?: string) => void;
  onStopPipeline: () => void;
  onChangeAutoMode: (mode: AutomationMode) => void;
  angles: ResearchAngle[];
  hooks: string[];
  schedule: SchedulePost[];
  outline: ArticleOutline;
  articles: ArticlePack;
  banner: BannerPack;
  video: VideoProject;
  onRewriteArticle: () => void;
  onApproveReview: (agentId: string) => void;
  onChangeBannerStyle: (style: BannerStyle) => void;
  onRunVisionAudit: () => void;
  onOpenVideoStudio: (tab: 'edit' | 'create') => void;
  onPublishAllChannels: () => void;
  onRunSingleAgent: (agentId: string) => void;
  onAddAgent: (agent: Omit<AgentDefinition, 'status' | 'progress' | 'tasksDone' | 'revisionRound'>) => void;
  onUpdateAgent: (agentId: string, patch: Partial<AgentDefinition>) => void;
  onDeleteAgent: (agentId: string) => void;
  onSaveAgentTeamTemplate: () => void;
  onResetDefaultAgents: () => void;
  onSelectHookAsTopic: (hook: string) => void;
  pipelineLogs: PipelineLogEntry[];
  totalRevisionCycles: number;
}

export const PipelineCenter: React.FC<PipelineCenterProps> = ({
  brand,
  topic,
  onTopicChange,
  agents,
  selectedAgentId,
  onSelectAgent,
  isPipelineRunning,
  onStartPipeline,
  onStopPipeline,
  onChangeAutoMode,
  angles,
  hooks,
  schedule,
  outline,
  articles,
  banner,
  video,
  onRewriteArticle,
  onApproveReview,
  onChangeBannerStyle,
  onRunVisionAudit,
  onOpenVideoStudio,
  onPublishAllChannels,
  onRunSingleAgent,
  onAddAgent,
  onUpdateAgent,
  onDeleteAgent,
  onSaveAgentTeamTemplate,
  onResetDefaultAgents,
  onSelectHookAsTopic,
  pipelineLogs,
  totalRevisionCycles,
}) => {
  const [articleSubTab, setArticleSubTab] = useState<'facebook' | 'threads' | 'instagram'>('facebook');
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [showTeamModal, setShowTeamModal] = useState(false);
  const [newAgentName, setNewAgentName] = useState('');
  const [newAgentHandle, setNewAgentHandle] = useState('@agentmoi');
  const [newAgentRole, setNewAgentRole] = useState('Phân tích SEO & Hashtag');
  const [newAgentPrompt, setNewAgentPrompt] = useState('');
  const [editingAgentId, setEditingAgentId] = useState<string | null>(null);

  const selectedAgent = agents.find((a) => a.id === selectedAgentId) ?? agents[0];
  const reviewAgents = agents.filter((a) => a.status === 'needs_review');

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const handleCreateAgent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newAgentName.trim()) return;
    const nextNum = Math.max(...agents.map((a) => a.number), 10) + 1;
    onAddAgent({
      id: `custom-${Date.now()}`,
      number: nextNum,
      handle: newAgentHandle.startsWith('@') ? newAgentHandle : `@${newAgentHandle}`,
      name: newAgentName.trim(),
      role: newAgentRole.trim() || 'Chuyên viên AI mở rộng',
      description: newAgentPrompt.trim() || 'Agent AI tùy biến chạy nối tiếp trong dây chuyền Ping24h.',
      customPrompt: newAgentPrompt.trim(),
      isCustom: true,
      accentColor: '#F97316',
    });
    setNewAgentName('');
    setNewAgentHandle('@agentmoi');
    setNewAgentRole('Phân tích SEO & Hashtag');
    setNewAgentPrompt('');
  };

  const statusLabel = (status: AgentDefinition['status']) => {
    switch (status) {
      case 'running':
        return 'Đang làm';
      case 'done':
        return 'Đã xong';
      case 'needs_review':
        return 'Cần bạn duyệt';
      case 'error':
        return 'Lỗi xử lý';
      default:
        return 'Chờ';
    }
  };

  return (
    <div className="space-y-5">
      {/* Urgent Red Review Banner when any agent needs user approval */}
      {reviewAgents.length > 0 && (
        <button
          type="button"
          onClick={() => onSelectAgent(reviewAgents[0].id)}
          className="w-full flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 rounded-2xl bg-red-600 text-white shadow-sm hover:bg-red-700 transition-colors text-left"
        >
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <div>
              <div className="text-[14px] font-bold">
                Cần Bạn Duyệt - Bấm Vào Đây ({reviewAgents.map((a) => a.handle).join(', ')})
              </div>
              <div className="text-[12px] text-red-100">
                {reviewAgents[0].reviewNote || 'Có nội dung dưới ngưỡng 80 điểm hoặc đang chờ duyệt tay trước khi đăng.'}
              </div>
            </div>
          </div>
          <span className="px-3 py-1.5 rounded-xl bg-white/15 text-[12px] font-semibold whitespace-nowrap">
            Xem & Duyệt ngay
          </span>
        </button>
      )}

      {/* Command Bar: Topic Input + Big Start 24H CTA + Automation Mode */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-[18px] font-bold text-slate-900 dark:text-white">
              Dây Chuyền Nhà Máy Content 24/24
            </h2>
            <p className="text-[13px] text-slate-500 dark:text-slate-400">
              Thứ tự tự động: Agent 1 → 2 → 3 → 4 → 5 → 6 → 7 → 9 → 10 → 8 · Thương hiệu: {brand.brandName}
            </p>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Mode Segmented Toggle */}
            <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                title="10 Agent tự chạy liền mạch và tự đăng khi đạt >= 80 điểm"
                onClick={() => onChangeAutoMode('auto_100')}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  brand.autoMode === 'auto_100'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Tự Động 100%
              </button>
              <button
                type="button"
                title="Dừng lại ở Agent 8 để bạn duyệt trước khi đăng đa kênh"
                onClick={() => onChangeAutoMode('manual_approve')}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  brand.autoMode === 'manual_approve'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                Duyệt Tay Trước Khi Đăng
              </button>
            </div>

            <button
              type="button"
              title="Tuyển thêm, sửa, xóa hoặc lưu template đội ngũ Agent"
              onClick={() => setShowTeamModal(true)}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors whitespace-nowrap"
            >
              <Users className="w-3.5 h-3.5" />
              Đội Agent ({agents.length})
            </button>
          </div>
        </div>

        {/* 1-Sentence Topic Launcher + Big Gradient CTA */}
        <div className="flex flex-col md:flex-row items-stretch md:items-center gap-3">
          <div className="flex-1 relative">
            <input
              type="text"
              value={topic}
              onChange={(e) => onTopicChange(e.target.value)}
              placeholder="Nhập 1 câu chủ đề mới (VD: Chiến dịch Quà Tặng Valentine 2026...)"
              className="w-full h-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[14px] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 focus:border-orange-500"
            />
          </div>

          {!isPipelineRunning ? (
            <button
              type="button"
              title="Bấm 1 lần để cả 10 Agent tự động chạy dây chuyền từ nghiên cứu đến đăng bài"
              onClick={() => onStartPipeline()}
              className="h-12 px-6 rounded-2xl bg-ping-gradient text-white font-bold text-[14px] inline-flex items-center justify-center gap-2 shadow-sm transition-transform active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-white" />
              BẮT ĐẦU CHẠY 24H
            </button>
          ) : (
            <button
              type="button"
              title="Dừng dây chuyền đang chạy"
              onClick={onStopPipeline}
              className="h-12 px-6 rounded-2xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 font-bold text-[14px] inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Square className="w-4 h-4 fill-current" />
              Tạm Dừng Dây Chuyền
            </button>
          )}
        </div>

        {/* Visual 10-Step Bottleneck Timeline */}
        <div className="pt-1">
          <div className="flex items-center justify-between text-[12px] text-slate-500 dark:text-slate-400 mb-2">
            <span>Tiến độ 10 bước — nhìn nhanh điểm đang xử lý hoặc cần duyệt</span>
            <span className="font-mono-tabular font-semibold text-slate-700 dark:text-slate-200">
              {agents.filter((a) => a.status === 'done').length}/{agents.length} bước hoàn tất
            </span>
          </div>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {agents.map((agent) => {
              const barColor =
                agent.status === 'done'
                  ? 'bg-emerald-500'
                  : agent.status === 'running'
                  ? 'bg-orange-500'
                  : agent.status === 'needs_review' || agent.status === 'error'
                  ? 'bg-red-500'
                  : 'bg-slate-200 dark:bg-slate-800';
              return (
                <button
                  key={agent.id}
                  type="button"
                  title={`Bước Agent ${agent.number} (${agent.handle}): ${statusLabel(agent.status)}`}
                  onClick={() => onSelectAgent(agent.id)}
                  className="group text-left focus:outline-none"
                >
                  <div className={`h-2 rounded-full transition-colors ${barColor}`} />
                  <div
                    className={`mt-1 text-[11px] font-mono-tabular truncate ${
                      selectedAgentId === agent.id
                        ? 'font-bold text-orange-600 dark:text-orange-400'
                        : 'text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-slate-200'
                    }`}
                  >
                    A{agent.number}
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Connected 10-Agent Pipeline Flowchart (Horizontal scroll on mobile, clean grid on desktop) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-[15px] font-bold text-slate-900 dark:text-white">
            Sơ Đồ Dây Chuyền ({agents.length} Agent nối tiếp)
          </h3>
          <span className="text-[12px] text-slate-500 dark:text-slate-400">
            Bấm vào từng Agent để xem chi tiết đầu ra
          </span>
        </div>

        <div className="flex items-center gap-2 overflow-x-auto pb-2 snap-x">
          {agents.map((agent, idx) => {
            const isSelected = selectedAgent.id === agent.id;
            const isRunning = agent.status === 'running';
            const isDone = agent.status === 'done';
            const isReview = agent.status === 'needs_review' || agent.status === 'error';

            return (
              <React.Fragment key={agent.id}>
                <button
                  type="button"
                  title={`${agent.handle} — ${agent.description}`}
                  onClick={() => onSelectAgent(agent.id)}
                  className={`snap-start shrink-0 w-[166px] p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    isSelected
                      ? 'border-orange-500 bg-orange-50/60 dark:bg-orange-950/20 ring-1 ring-orange-500/30'
                      : isReview
                      ? 'border-red-300 dark:border-red-800 bg-red-50/50 dark:bg-red-950/20'
                      : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/60 hover:border-slate-300 dark:hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <AgentAvatar
                      number={agent.number}
                      accentColor={agent.accentColor}
                      size={32}
                      isRunning={isRunning}
                    />
                    <span className="text-[11px] font-mono-tabular font-semibold text-slate-500 dark:text-slate-400">
                      #{agent.number}
                    </span>
                  </div>

                  <div className="text-[13px] font-bold text-slate-900 dark:text-white truncate">
                    {agent.name}
                  </div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate mb-2.5">
                    {agent.handle}
                  </div>

                  {/* Status row */}
                  <div className="flex items-center justify-between text-[11px] font-semibold">
                    {isRunning ? (
                      <span className="inline-flex items-center gap-1.5 text-orange-600 dark:text-orange-400">
                        <span>Đang làm</span>
                        <span className="inline-flex items-center gap-0.5">
                          <span className="w-1 h-1 rounded-full bg-orange-500 dot-bounce-1" />
                          <span className="w-1 h-1 rounded-full bg-orange-500 dot-bounce-2" />
                          <span className="w-1 h-1 rounded-full bg-orange-500 dot-bounce-3" />
                        </span>
                      </span>
                    ) : isDone ? (
                      <span className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        Đã xong
                      </span>
                    ) : isReview ? (
                      <span className="inline-flex items-center gap-1 text-red-600 dark:text-red-400">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Cần duyệt
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-slate-400">
                        <Clock className="w-3.5 h-3.5" />
                        Chờ
                      </span>
                    )}

                    {typeof agent.score === 'number' && agent.status !== 'idle' && (
                      <span className="font-mono-tabular text-slate-600 dark:text-slate-300">
                        {agent.score}đ
                      </span>
                    )}
                  </div>

                  {/* Mini progress bar */}
                  <div className="mt-2 h-1.5 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div
                      className={`h-full rounded-full transition-all duration-300 ${
                        isReview
                          ? 'bg-red-500'
                          : isDone
                          ? 'bg-emerald-500'
                          : isRunning
                          ? 'bg-ping-gradient'
                          : 'bg-transparent'
                      }`}
                      style={{ width: `${agent.progress}%` }}
                    />
                  </div>
                </button>

                {/* Animated Arrow Connector */}
                {idx < agents.length - 1 && (
                  <div className="shrink-0 flex items-center" aria-hidden="true">
                    <svg width="28" height="16" viewBox="0 0 28 16" fill="none">
                      <line
                        x1="2"
                        y1="8"
                        x2="21"
                        y2="8"
                        stroke={isDone || isRunning ? '#F97316' : '#CBD5E1'}
                        strokeWidth="2"
                        className={isRunning ? 'animate-flow-dash' : ''}
                      />
                      <path
                        d="M18 3.5L24 8L18 12.5"
                        stroke={isDone || isRunning ? '#F97316' : '#CBD5E1'}
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      {/* Selected Agent Live Inspector */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-3">
            <AgentAvatar
              number={selectedAgent.number}
              accentColor={selectedAgent.accentColor}
              size={42}
              isRunning={selectedAgent.status === 'running'}
            />
            <div>
              <div className="flex items-center gap-2 text-[16px] font-bold text-slate-900 dark:text-white">
                <span>
                  Agent {selectedAgent.number} — {selectedAgent.name}
                </span>
                <span className="text-[13px] font-mono-tabular font-medium text-slate-500 dark:text-slate-400">
                  {selectedAgent.handle}
                </span>
              </div>
              <p className="text-[13px] text-slate-500 dark:text-slate-400">
                {selectedAgent.description}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {selectedAgent.status === 'needs_review' && (
              <button
                type="button"
                title="Xác nhận duyệt nội dung này để chuyển tiếp cho Agent kế tiếp"
                onClick={() => onApproveReview(selectedAgent.id)}
                className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
              >
                <CheckCircle2 className="w-4 h-4" />
                Duyệt & Chạy Tiếp
              </button>
            )}
            <button
              type="button"
              title="Chạy lại riêng Agent này với cấu hình hiện tại"
              disabled={isPipelineRunning}
              onClick={() => onRunSingleAgent(selectedAgent.id)}
              className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 disabled:opacity-50 inline-flex items-center gap-1.5 transition-colors whitespace-nowrap"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${selectedAgent.status === 'running' ? 'animate-spin' : ''}`} />
              Chạy lại Agent này
            </button>
          </div>
        </div>

        {/* Skeleton loading when this agent is actively running */}
        {selectedAgent.status === 'running' ? (
          <div className="space-y-3 py-2">
            <div className="flex items-center gap-2 text-[13px] font-semibold text-orange-600 dark:text-orange-400">
              <span>{selectedAgent.handle} đang xử lý dữ liệu bằng {brand.runMode === 'live' ? brand.model : 'Chế độ Demo'}</span>
              <span className="inline-flex items-center gap-0.5">
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 dot-bounce-1" />
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 dot-bounce-2" />
                <span className="w-1.5 h-1.5 rounded-full bg-orange-500 dot-bounce-3" />
              </span>
            </div>
            <div className="h-4 w-3/4 rounded-lg skeleton-line" />
            <div className="h-4 w-full rounded-lg skeleton-line" />
            <div className="h-4 w-5/6 rounded-lg skeleton-line" />
            <div className="grid grid-cols-3 gap-3 pt-2">
              <div className="h-20 rounded-xl skeleton-line" />
              <div className="h-20 rounded-xl skeleton-line" />
              <div className="h-20 rounded-xl skeleton-line" />
            </div>
          </div>
        ) : (
          <div>
            {/* AGENT 1: RESEARCH ANGLES & 20 HOOKS */}
            {selectedAgent.id === 'nghiencuu' && (
              <div className="space-y-5">
                <div>
                  <div className="flex items-center justify-between mb-2.5">
                    <h4 className="text-[14px] font-bold text-slate-900 dark:text-white">
                      10 Angle Hot Đang Viral ({angles.length})
                    </h4>
                    <span className="text-[12px] text-slate-500 dark:text-slate-400">
                      Bấm vào dòng để chọn làm chủ đề mới
                    </span>
                  </div>
                  <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                    <table className="w-full text-left border-collapse text-[13px]">
                      <thead>
                        <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[12px] text-slate-500 dark:text-slate-400">
                          <th className="py-2.5 px-3 font-semibold">#</th>
                          <th className="py-2.5 px-3 font-semibold">Angle Hot</th>
                          <th className="py-2.5 px-3 font-semibold">Câu Hook Đề Xuất</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Độ Viral</th>
                          <th className="py-2.5 px-3 font-semibold text-right">Nguồn</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                        {angles.map((item, i) => (
                          <tr
                            key={item.id}
                            onClick={() => onSelectHookAsTopic(item.angle)}
                            className="hover:bg-slate-50 dark:hover:bg-slate-800/40 cursor-pointer transition-colors"
                          >
                            <td className="py-2.5 px-3 font-mono-tabular text-slate-400">{i + 1}</td>
                            <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-slate-100 max-w-[240px]">
                              {item.angle}
                            </td>
                            <td className="py-2.5 px-3 text-slate-600 dark:text-slate-300 max-w-[280px]">
                              {item.hook}
                            </td>
                            <td className="py-2.5 px-3 text-right font-mono-tabular font-bold text-emerald-600 dark:text-emerald-400">
                              {item.viralScore}/100
                            </td>
                            <td className="py-2.5 px-3 text-right">
                              <a
                                href={item.sourceUrl}
                                target="_blank"
                                rel="noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 hover:underline font-medium"
                              >
                                {item.platform}
                                <ExternalLink className="w-3 h-3" />
                              </a>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                <div>
                  <h4 className="text-[14px] font-bold text-slate-900 dark:text-white mb-2.5">
                    20 Câu Hook Viral Hay Nhất
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 max-h-[260px] overflow-y-auto pr-1">
                    {hooks.map((hook, idx) => (
                      <div
                        key={idx}
                        className="flex items-start justify-between gap-2 p-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/40 text-[13px]"
                      >
                        <span className="text-slate-700 dark:text-slate-200">
                          <span className="font-mono-tabular font-semibold text-slate-400 mr-1.5">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          {hook}
                        </span>
                        <button
                          type="button"
                          title="Copy câu Hook này"
                          onClick={() => handleCopy(`hk-${idx}`, hook)}
                          className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white shrink-0"
                        >
                          {copiedId === `hk-${idx}` ? (
                            <Check className="w-3.5 h-3.5 text-emerald-500" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* AGENT 2: 7-DAY SCHEDULE */}
            {selectedAgent.id === 'plan' && (
              <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
                <table className="w-full text-left border-collapse text-[13px]">
                  <thead>
                    <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[12px] text-slate-500 dark:text-slate-400">
                      <th className="py-2.5 px-3 font-semibold">Ngày</th>
                      <th className="py-2.5 px-3 font-semibold">Giờ vàng</th>
                      <th className="py-2.5 px-3 font-semibold">Kênh</th>
                      <th className="py-2.5 px-3 font-semibold">Chủ đề bài đăng</th>
                      <th className="py-2.5 px-3 font-semibold">Định dạng</th>
                      <th className="py-2.5 px-3 font-semibold text-right">Trạng thái</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
                    {schedule.map((post) => (
                      <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                        <td className="py-2.5 px-3 font-mono-tabular font-bold text-slate-900 dark:text-white">
                          {post.day}
                        </td>
                        <td className="py-2.5 px-3 font-mono-tabular text-slate-600 dark:text-slate-300">
                          {post.time}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-700 dark:text-slate-200">
                          {post.channel}
                        </td>
                        <td className="py-2.5 px-3 font-medium text-slate-900 dark:text-slate-100">
                          {post.title}
                        </td>
                        <td className="py-2.5 px-3 text-slate-500 dark:text-slate-400">
                          {post.format}
                        </td>
                        <td className="py-2.5 px-3 text-right font-semibold">
                          <span
                            className={
                              post.status === 'published'
                                ? 'text-emerald-600 dark:text-emerald-400'
                                : post.status === 'scheduled'
                                ? 'text-orange-600 dark:text-orange-400'
                                : 'text-slate-500'
                            }
                          >
                            {post.status === 'published'
                              ? 'Đã đăng'
                              : post.status === 'scheduled'
                              ? 'Đã lên lịch'
                              : 'Bản nháp'}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* AGENT 3: OUTLINE HOOK - BODY - CTA */}
            {selectedAgent.id === 'dany' && (
              <div className="space-y-4">
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[12px] font-bold text-orange-600 dark:text-orange-400 mb-1">
                    01. Hook mở đầu (3 giây giữ chân)
                  </div>
                  <p className="text-[14px] font-semibold text-slate-900 dark:text-white">
                    {outline.hook}
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  <div className="text-[12px] font-bold text-slate-600 dark:text-slate-300 mb-2">
                    02. Triển khai thân bài (Body)
                  </div>
                  <ol className="space-y-2 list-decimal list-inside text-[14px] text-slate-700 dark:text-slate-200">
                    {outline.bodyPoints.map((pt, idx) => (
                      <li key={idx} className="leading-relaxed">
                        {pt}
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                      03. Kêu gọi hành động (CTA)
                    </div>
                    <p className="text-[13px] text-slate-700 dark:text-slate-200">{outline.cta}</p>
                  </div>
                  <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] font-bold text-slate-500 dark:text-slate-400 mb-1">
                      Giọng văn thương hiệu ({brand.tone})
                    </div>
                    <p className="text-[13px] text-slate-700 dark:text-slate-200">
                      {outline.toneNote}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* AGENT 4: MULTI-CHANNEL WRITER */}
            {selectedAgent.id === 'viet' && (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="inline-flex items-center p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
                    {(['facebook', 'threads', 'instagram'] as const).map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setArticleSubTab(tab)}
                        className={`px-3.5 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap ${
                          articleSubTab === tab
                            ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                            : 'text-slate-600 dark:text-slate-400'
                        }`}
                      >
                        {tab === 'facebook'
                          ? 'Facebook (Dài)'
                          : tab === 'threads'
                          ? 'Threads (Ngắn)'
                          : 'Instagram (+Hashtag)'}
                      </button>
                    ))}
                  </div>
                  <button
                    type="button"
                    title="Yêu cầu Agent 4 viết lại phiên bản mới"
                    onClick={onRewriteArticle}
                    className="px-3.5 py-1.5 rounded-xl bg-ping-gradient text-white text-[12px] font-semibold inline-flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Viết Lại
                  </button>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 whitespace-pre-line text-[14px] leading-relaxed text-slate-800 dark:text-slate-100 max-h-[300px] overflow-y-auto">
                  {articleSubTab === 'facebook' && articles.facebook}
                  {articleSubTab === 'threads' && articles.threads}
                  {articleSubTab === 'instagram' && (
                    <>
                      {articles.instagram}
                      {'\n\n'}
                      <span className="text-orange-600 dark:text-orange-400 font-medium">
                        {articles.hashtags.join(' ')}
                      </span>
                    </>
                  )}
                </div>
              </div>
            )}

            {/* AGENT 5: QUALITY AUDIT & AUTO-REWRITE LOOP */}
            {selectedAgent.id === 'duyetbai' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Điểm chất lượng</div>
                    <div
                      className={`text-[24px] font-extrabold font-mono-tabular ${
                        articles.qualityScore >= 80 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600'
                      }`}
                    >
                      {articles.qualityScore}/100
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Chính tả tiếng Việt</div>
                    <div className="text-[15px] font-bold text-slate-900 dark:text-white mt-1">
                      {articles.spellingOk ? 'Đạt chuẩn' : 'Cần sửa'}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Soát CTA</div>
                    <div className="text-[15px] font-bold text-slate-900 dark:text-white mt-1">
                      {articles.ctaOk ? 'Rõ ràng' : 'Yếu'}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Vòng sửa tự động</div>
                    <div className="text-[15px] font-bold font-mono-tabular text-slate-900 dark:text-white mt-1">
                      {articles.revisionCount} / 2 vòng
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[13px] space-y-2">
                  <div className="font-bold text-slate-900 dark:text-white">Nhận xét từ @duyetbai:</div>
                  <p className="text-slate-600 dark:text-slate-300">{articles.auditSummary}</p>
                  {articles.auditIssues.length > 0 && (
                    <ul className="list-disc list-inside text-amber-700 dark:text-amber-400 space-y-1 pt-1">
                      {articles.auditIssues.map((iss, i) => (
                        <li key={i}>{iss}</li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={onRewriteArticle}
                    className="px-4 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800"
                  >
                    Trả Agent 4 Viết Lại
                  </button>
                  <button
                    type="button"
                    onClick={() => onApproveReview('duyetbai')}
                    className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-semibold"
                  >
                    Xác Nhận Đạt & Chuyển Agent 6
                  </button>
                </div>
              </div>
            )}

            {/* AGENT 6: BANNER CREATOR */}
            {selectedAgent.id === 'taoanh' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                <div className="aspect-square max-w-[280px] mx-auto w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950">
                  {banner.dataUrl ? (
                    <img
                      src={banner.dataUrl}
                      alt={banner.headline}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-[13px] text-slate-400">
                      Đang dựng ảnh Canvas...
                    </div>
                  )}
                </div>
                <div className="space-y-3">
                  <div className="text-[13px] font-bold text-slate-900 dark:text-white">
                    Chọn 3 phong cách thương hiệu
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'luxury', label: 'Sang trọng' },
                        { id: 'vibrant', label: 'Bắt mắt' },
                        { id: 'minimal', label: 'Tối giản' },
                      ] as const
                    ).map((st) => (
                      <button
                        key={st.id}
                        type="button"
                        onClick={() => onChangeBannerStyle(st.id)}
                        className={`py-2.5 px-3 rounded-xl border text-[13px] font-semibold transition-colors ${
                          banner.style === st.id
                            ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                            : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800'
                        }`}
                      >
                        {st.label}
                      </button>
                    ))}
                  </div>
                  <p className="text-[12px] text-slate-500 dark:text-slate-400">
                    Tự động chèn logo & tên thương hiệu <strong>{brand.brandName}</strong>. Bạn có thể chỉnh sửa chi tiết chữ & màu ở cột Content Pack bên phải.
                  </p>
                </div>
              </div>
            )}

            {/* AGENT 7: VISION IMAGE AUDIT */}
            {selectedAgent.id === 'duyetanh' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Điểm Vision QC</div>
                    <div className="text-[24px] font-extrabold font-mono-tabular text-emerald-600 dark:text-emerald-400">
                      {banner.visionScore}/100
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Chữ không lỗi dấu</div>
                    <div className="text-[14px] font-bold text-slate-900 dark:text-white mt-1">
                      {banner.textLegible ? 'Rõ nét' : 'Cần chỉnh'}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Độ nét hình ảnh</div>
                    <div className="text-[14px] font-bold text-slate-900 dark:text-white mt-1">
                      {banner.sharpnessOk ? '1080p Sắc nét' : 'Mờ'}
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Nhận diện Brand</div>
                    <div className="text-[14px] font-bold text-slate-900 dark:text-white mt-1">
                      {banner.brandConsistent ? 'Đúng chuẩn' : 'Sai lệch'}
                    </div>
                  </div>
                </div>
                <p className="text-[13px] text-slate-600 dark:text-slate-300 p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                  {banner.visionNotes}
                </p>
                <button
                  type="button"
                  onClick={onRunVisionAudit}
                  className="px-4 py-2 rounded-xl bg-ping-gradient text-white text-[13px] font-semibold inline-flex items-center gap-2"
                >
                  <ShieldCheck className="w-4 h-4" />
                  Chạy Gemini Vision Kiểm Tra Ảnh
                </button>
              </div>
            )}

            {/* AGENT 9: VIDEO AI EDITOR */}
            {selectedAgent.id === 'suaVideo' && (
              <div className="space-y-4">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[13px]">
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Cắt im lặng &gt;0.8s</div>
                    <div className="text-[18px] font-bold font-mono-tabular text-slate-900 dark:text-white">
                      {video.silenceCutCount} đoạn
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Cắt từ thừa "ừ/à"</div>
                    <div className="text-[18px] font-bold font-mono-tabular text-slate-900 dark:text-white">
                      {video.fillerCutCount} đoạn
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Hạ nhạc nền khi nói</div>
                    <div className="text-[18px] font-bold font-mono-tabular text-emerald-600 dark:text-emerald-400">
                      {video.musicDuckingDb} dB
                    </div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                    <div className="text-[12px] text-slate-500">Tỷ lệ xuất hiện tại</div>
                    <div className="text-[18px] font-bold font-mono-tabular text-orange-600 dark:text-orange-400">
                      {video.aspectRatio}
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onOpenVideoStudio('edit')}
                  className="px-5 py-2.5 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center gap-2"
                >
                  <Film className="w-4 h-4" />
                  Mở Studio Sửa Video Chia Đôi Màn Hình (Upload MP4/MOV & 9 Mẫu Edit)
                </button>
              </div>
            )}

            {/* AGENT 10: VIRAL VIDEO CREATOR */}
            {selectedAgent.id === 'taoVideo' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {video.segments.map((seg, i) => (
                    <div
                      key={i}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="flex items-center justify-between text-[12px] font-bold mb-1">
                        <span className="text-orange-600 dark:text-orange-400">{seg.phase}</span>
                        <span className="font-mono-tabular text-slate-500">{seg.range}</span>
                      </div>
                      <p className="text-[13px] text-slate-800 dark:text-slate-100 leading-snug">
                        {seg.voiceover}
                      </p>
                      <div className="text-[11px] text-slate-500 mt-1.5">Hình ảnh: {seg.visual}</div>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <div className="flex items-center gap-4 text-[13px] font-mono-tabular">
                    <span>
                      Hook: <strong>{video.viralScore.hook}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      Phụ đề: <strong>{video.viralScore.subtitle}</strong>
                    </span>
                    <span>·</span>
                    <span>
                      CTA: <strong>{video.viralScore.cta}</strong>
                    </span>
                    <span>·</span>
                    <span className="text-emerald-600 dark:text-emerald-400 font-bold">
                      Tổng: {video.viralScore.total}/100
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onOpenVideoStudio('create')}
                    className="px-5 py-2.5 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center gap-2"
                  >
                    <Sparkles className="w-4 h-4" />
                    Mở Studio Tạo Video AI 5 Bước & Xuất File Thật
                  </button>
                </div>
              </div>
            )}

            {/* AGENT 8: MULTI-CHANNEL PUBLISHER */}
            {selectedAgent.id === 'dangbai' && (
              <div className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {[
                    { name: 'Facebook', url: brand.facebookUrl, note: 'Bài dài + Banner 1080px' },
                    { name: 'Threads', url: brand.threadsUrl, note: 'Bài ngắn sắc bén' },
                    { name: 'Instagram', url: brand.instagramUrl, note: 'Ảnh/Reels + Bộ Hashtag' },
                  ].map((ch) => (
                    <div
                      key={ch.name}
                      className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                    >
                      <div className="text-[14px] font-bold text-slate-900 dark:text-white">{ch.name}</div>
                      <div className="text-[12px] text-slate-500 truncate mt-0.5">{ch.url}</div>
                      <div className="text-[12px] text-emerald-600 dark:text-emerald-400 font-medium mt-2">
                        {ch.note}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="text-[12px] text-slate-500 dark:text-slate-400">
                    Ping Telegram: <strong className="text-slate-700 dark:text-slate-200">{brand.telegramId}</strong> · Bộ đếm an toàn:{' '}
                    <strong className={totalRevisionCycles >= 4 ? 'text-red-600' : 'text-slate-700 dark:text-slate-200'}>
                      {totalRevisionCycles}/4 vòng kiểm duyệt
                    </strong>
                    .
                  </div>
                  <button
                    type="button"
                    onClick={onPublishAllChannels}
                    className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold inline-flex items-center gap-2 transition-colors"
                  >
                    <Send className="w-4 h-4" />
                    Nhân Bản & Đăng 3 Kênh + Ping Telegram
                  </button>
                </div>
              </div>
            )}

            {/* CUSTOM HIRED AGENT */}
            {selectedAgent.isCustom && (
              <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 text-[13px] space-y-2">
                <div className="font-bold text-slate-900 dark:text-white">
                  Nhiệm vụ tùy chỉnh của {selectedAgent.handle}:
                </div>
                <p className="text-slate-600 dark:text-slate-300">
                  {selectedAgent.customPrompt || selectedAgent.description}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Pipeline Handoff Log (Real sequential audit trail) */}
      {pipelineLogs.length > 0 && (
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-xs">
          <div className="flex items-center justify-between mb-2.5">
            <span className="text-[13px] font-bold text-slate-900 dark:text-white">
              Nhật Ký Bàn Giao Tự Động Giữa Các Agent
            </span>
            <span className="text-[11px] font-mono-tabular text-slate-500">
              Vòng QC: {totalRevisionCycles}/4
            </span>
          </div>
          <div className="max-h-36 overflow-y-auto space-y-1.5 text-[12px]">
            {pipelineLogs.slice(0, 12).map((log) => (
              <div
                key={log.id}
                className="flex items-start gap-2.5 py-1 border-b border-slate-100 dark:border-slate-800/70 last:border-0"
              >
                <span className="font-mono-tabular text-[11px] text-slate-400 shrink-0">
                  {log.time}
                </span>
                <span className="font-mono-tabular font-semibold text-orange-600 dark:text-orange-400 shrink-0">
                  {log.agentHandle}
                </span>
                <span
                  className={
                    log.level === 'warning'
                      ? 'text-red-600 dark:text-red-400 font-medium'
                      : log.level === 'success'
                      ? 'text-emerald-700 dark:text-emerald-400'
                      : 'text-slate-600 dark:text-slate-300'
                  }
                >
                  {log.message}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Agent Team Management Modal (Hire / Edit / Delete / Save Team Template) */}
      {showTeamModal && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="w-full max-w-2xl max-h-[88vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 shadow-xl space-y-5">
            <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-3">
              <div>
                <h3 className="text-[17px] font-bold text-slate-900 dark:text-white">
                  Quản Lý Đội Ngũ Agent AI ({agents.length} nhân sự)
                </h3>
                <p className="text-[12px] text-slate-500">
                  Tuyển thêm Agent chuyên biệt, chỉnh sửa vai trò hoặc lưu lại thành Template cả đội
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTeamModal(false)}
                className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Hire New Agent Form */}
            <form onSubmit={handleCreateAgent} className="p-4 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="text-[13px] font-bold text-slate-900 dark:text-white">
                Tuyển Thêm Agent Mới
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                <input
                  type="text"
                  required
                  value={newAgentName}
                  onChange={(e) => setNewAgentName(e.target.value)}
                  placeholder="Tên Agent (VD: Seeding AI)"
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
                />
                <input
                  type="text"
                  value={newAgentHandle}
                  onChange={(e) => setNewAgentHandle(e.target.value)}
                  placeholder="@handle"
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
                />
                <input
                  type="text"
                  value={newAgentRole}
                  onChange={(e) => setNewAgentRole(e.target.value)}
                  placeholder="Vai trò ngắn"
                  className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
                />
              </div>
              <input
                type="text"
                value={newAgentPrompt}
                onChange={(e) => setNewAgentPrompt(e.target.value)}
                placeholder="Mô tả nhiệm vụ / Prompt hướng dẫn cho Agent mới..."
                className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onSaveAgentTeamTemplate}
                    className="px-3.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Lưu Template Cả Đội
                  </button>
                  <button
                    type="button"
                    onClick={onResetDefaultAgents}
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 inline-flex items-center gap-1.5"
                  >
                    <RefreshCw className="w-3.5 h-3.5" />
                    Khôi Phục 10 Agent Gốc
                  </button>
                </div>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-ping-gradient text-white text-[12px] font-bold inline-flex items-center gap-1.5"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Tuyển Thêm Agent
                </button>
              </div>
            </form>

            {/* Agent List with Edit/Delete */}
            <div className="space-y-2">
              {agents.map((ag) => (
                <div
                  key={ag.id}
                  className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl border border-slate-200 dark:border-slate-800"
                >
                  <div className="flex items-center gap-2.5 min-w-0 flex-1">
                    <AgentAvatar number={ag.number} accentColor={ag.accentColor} size={32} />
                    {editingAgentId === ag.id ? (
                      <div className="flex flex-wrap gap-2 flex-1">
                        <input
                          type="text"
                          value={ag.name}
                          onChange={(e) => onUpdateAgent(ag.id, { name: e.target.value })}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[13px] w-36"
                        />
                        <input
                          type="text"
                          value={ag.role}
                          onChange={(e) => onUpdateAgent(ag.id, { role: e.target.value })}
                          className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-[13px] flex-1"
                        />
                      </div>
                    ) : (
                      <div className="min-w-0">
                        <div className="text-[13px] font-bold text-slate-900 dark:text-white truncate">
                          Agent {ag.number}: {ag.name}{' '}
                          <span className="font-normal text-slate-500">{ag.handle}</span>
                        </div>
                        <div className="text-[12px] text-slate-500 truncate">{ag.role}</div>
                      </div>
                    )}
                  </div>

                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      title="Sửa tên & vai trò Agent"
                      onClick={() => setEditingAgentId(editingAgentId === ag.id ? null : ag.id)}
                      className="p-2 rounded-lg text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white"
                    >
                      {editingAgentId === ag.id ? (
                        <Check className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Edit3 className="w-4 h-4" />
                      )}
                    </button>
                    {agents.length > 3 && (
                      <button
                        type="button"
                        title="Xóa Agent khỏi dây chuyền"
                        onClick={() => onDeleteAgent(ag.id)}
                        className="p-2 rounded-lg text-slate-400 hover:bg-red-50 dark:hover:bg-red-950/30 hover:text-red-600"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
