import React, { useState } from 'react';
import {
  Play,
  Flame,
  FileText,
  Film,
  CheckCircle2,
  ExternalLink,
  GripVertical,
  ArrowRight,
  FileDown,
  FileSpreadsheet,
  TrendingUp,
} from 'lucide-react';
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts';
import { BrandConfig, DayOfWeek, SchedulePost } from '../types';
import { DEMO_WEEKLY_ANALYTICS, TREND_RADAR_2026_2027 } from '../data/demoData';

const DAYS: { id: DayOfWeek; label: string }[] = [
  { id: 'T2', label: 'Thứ 2' },
  { id: 'T3', label: 'Thứ 3' },
  { id: 'T4', label: 'Thứ 4' },
  { id: 'T5', label: 'Thứ 5' },
  { id: 'T6', label: 'Thứ 6' },
  { id: 'T7', label: 'Thứ 7' },
  { id: 'CN', label: 'Chủ Nhật' },
];

interface DashboardViewProps {
  brand: BrandConfig;
  topic: string;
  onTopicChange: (val: string) => void;
  onStartFactory: (customTopic?: string) => void;
  onGoToFactory: () => void;
  anglesCount: number;
  articlesWrittenCount: number;
  videosCreatedCount: number;
  publishedCount: number;
  approvalRate: number;
  schedule: SchedulePost[];
  onMovePostDay: (postId: string, newDay: DayOfWeek) => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
}

export const DashboardView: React.FC<DashboardViewProps> = ({
  brand,
  topic,
  onTopicChange,
  onStartFactory,
  onGoToFactory,
  anglesCount,
  articlesWrittenCount,
  videosCreatedCount,
  publishedCount,
  approvalRate,
  schedule,
  onMovePostDay,
  onExportPDF,
  onExportExcel,
}) => {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverDay, setDragOverDay] = useState<DayOfWeek | null>(null);

  const publishedPosts = schedule.filter((p) => p.status === 'published');

  return (
    <div className="space-y-6">
      {/* Hero Command Strip */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 sm:p-6 shadow-xs">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-2xl">
            <div className="text-[12px] font-semibold text-orange-600 dark:text-orange-400">
              {brand.brandName} · {brand.niche}
            </div>
            <h1 className="text-[24px] sm:text-[28px] font-extrabold tracking-tight text-slate-900 dark:text-white leading-tight">
              Nhà Máy Content AI Chạy 24/24 — Bạn Ngủ, Content Vẫn Chạy
            </h1>
            <p className="text-[14px] text-slate-500 dark:text-slate-400">
              Nhập 1 câu chủ đề bất kỳ để kích hoạt cả 10 Agent tự nghiên cứu, viết bài đa kênh, tạo ảnh banner và dựng video viral.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              title="Xuất toàn bộ Content Pack ra Excel"
              onClick={onExportExcel}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <FileSpreadsheet className="w-4 h-4" />
              Xuất Excel
            </button>
            <button
              type="button"
              title="Xuất toàn bộ Content Pack ra PDF"
              onClick={onExportPDF}
              className="px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <FileDown className="w-4 h-4" />
              Xuất PDF
            </button>
          </div>
        </div>

        {/* Create New Content 1-sentence bar */}
        <div className="mt-5 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <input
            type="text"
            value={topic}
            onChange={(e) => onTopicChange(e.target.value)}
            placeholder="Nhập 1 câu chủ đề mới để tạo Content Pack hoàn chỉnh..."
            className="flex-1 h-12 px-4 rounded-2xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[14px] text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          />
          <button
            type="button"
            title="Chạy tự động cả 10 Agent AI cho chủ đề này"
            onClick={() => onStartFactory(topic)}
            className="h-12 px-6 rounded-2xl bg-ping-gradient text-white font-bold text-[14px] inline-flex items-center justify-center gap-2 shadow-sm whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Play className="w-4 h-4 fill-white" />
            BẮT ĐẦU CHẠY 24H
          </button>
        </div>
      </div>

      {/* 4 Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-[13px] text-slate-500 dark:text-slate-400">
            <span>Angle Hot Hôm Nay</span>
            <Flame className="w-4 h-4 text-orange-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-[30px] font-extrabold font-mono-tabular text-slate-900 dark:text-white">
              {anglesCount}
            </span>
            <span className="text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
              +20 Hook viral
            </span>
          </div>
          <div className="mt-1 text-[12px] text-slate-500">Quét từ Facebook, Threads, TikTok</div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-[13px] text-slate-500 dark:text-slate-400">
            <span>Bài Đã Viết</span>
            <FileText className="w-4 h-4 text-slate-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-[30px] font-extrabold font-mono-tabular text-slate-900 dark:text-white">
              {articlesWrittenCount}
            </span>
            <span className="text-[12px] font-semibold text-emerald-600 dark:text-emerald-400">
              3 phiên bản/bài
            </span>
          </div>
          <div className="mt-1 text-[12px] text-slate-500">Facebook · Threads · Instagram</div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-[13px] text-slate-500 dark:text-slate-400">
            <span>Video Đã Tạo</span>
            <Film className="w-4 h-4 text-orange-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-[30px] font-extrabold font-mono-tabular text-slate-900 dark:text-white">
              {videosCreatedCount}
            </span>
            <span className="text-[12px] font-semibold text-orange-600 dark:text-orange-400">
              9:16 · 1:1 · 16:9
            </span>
          </div>
          <div className="mt-1 text-[12px] text-slate-500">Tự gắn phụ đề & End Screen</div>
        </div>

        <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between text-[13px] text-slate-500 dark:text-slate-400">
            <span>Bài Đã Đăng · Duyệt Đạt</span>
            <CheckCircle2 className="w-4 h-4 text-emerald-500" />
          </div>
          <div className="mt-2 flex items-baseline justify-between">
            <span className="text-[30px] font-extrabold font-mono-tabular text-slate-900 dark:text-white">
              {publishedCount}
            </span>
            <span className="text-[14px] font-bold font-mono-tabular text-emerald-600 dark:text-emerald-400">
              {approvalRate}% đạt QC
            </span>
          </div>
          <div className="mt-1 text-[12px] text-slate-500">Mục tiêu: {brand.monthlyGoal}</div>
        </div>
      </div>

      {/* Trend Radar Cuối Năm 2026 & Đón Sóng Tết 2027 */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-orange-500" />
            <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
              Trend Radar Ngữ Cảnh Thực Tế (Tháng 12/2026 → Tết 2027)
            </h2>
          </div>
          <span className="text-[12px] text-slate-500">
            Bấm 1 lần để nạp chủ đề nóng vào dây chuyền 10 Agent
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-3">
          {TREND_RADAR_2026_2027.map((tr) => (
            <button
              key={tr.id}
              type="button"
              onClick={() => onStartFactory(tr.topicPrompt)}
              className="p-4 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/60 hover:border-orange-500 text-left transition-all flex flex-col justify-between gap-2.5 group cursor-pointer"
            >
              <div className="space-y-1">
                <div className="text-[11px] font-semibold text-orange-600 dark:text-orange-400">
                  {tr.season} · {tr.channelFocus}
                </div>
                <div className="text-[14px] font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400 leading-snug">
                  {tr.title}
                </div>
                <p className="text-[12px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {tr.insight}
                </p>
              </div>
              <div className="text-[12px] font-semibold text-slate-800 dark:text-slate-200 inline-flex items-center gap-1">
                Chạy chiến dịch này <ArrowRight className="w-3.5 h-3.5" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* 7-Day Line Chart + Published History */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-5">
        {/* 7-Day Analytics Line Chart */}
        <div className="xl:col-span-7 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
                Hiệu Suất Sản Xuất & Tiếp Cận 7 Ngày Qua
              </h2>
              <p className="text-[12px] text-slate-500">
                Tổng lượt tiếp cận tự nhiên & tỷ lệ nội dung vượt chuẩn 80 điểm của Agent 5/7
              </p>
            </div>
            <button
              type="button"
              onClick={onGoToFactory}
              className="text-[12px] font-semibold text-orange-600 dark:text-orange-400 hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              Mở Nhà Máy <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={DEMO_WEEKLY_ANALYTICS} margin={{ top: 8, right: 12, left: -12, bottom: 0 }}>
                <defs>
                  <linearGradient id="pingReachGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F97316" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#EF4444" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#94A3B8" strokeOpacity={0.2} />
                <XAxis dataKey="day" tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 12, fill: '#64748B' }} axisLine={false} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    fontSize: 12,
                  }}
                />
                <Area
                  type="monotone"
                  dataKey="luotXem"
                  name="Lượt xem"
                  stroke="#EF4444"
                  strokeWidth={2.5}
                  fill="url(#pingReachGrad)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Published History Table */}
        <div className="xl:col-span-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs flex flex-col">
          <div className="mb-3">
            <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
              Lịch Sử Đăng Bài Gần Nhất
            </h2>
            <p className="text-[12px] text-slate-500">
              Agent 8 @dangbai tự ghi nhận link bài và thống kê tương tác
            </p>
          </div>

          <div className="flex-1 overflow-y-auto space-y-2.5">
            {publishedPosts.length === 0 ? (
              <div className="text-center py-8 text-[13px] text-slate-400">
                Chưa có bài nào được đăng. Bấm "BẮT ĐẦU CHẠY 24H" để xuất bản bài đầu tiên.
              </div>
            ) : (
              publishedPosts.map((post) => (
                <div
                  key={post.id}
                  className="p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/60 space-y-1.5"
                >
                  <div className="flex items-center justify-between text-[12px] text-slate-500">
                    <span>
                      <strong className="text-slate-900 dark:text-white">{post.channel}</strong> ·{' '}
                      {post.publishedAt || `${post.day} ${post.time}`}
                    </span>
                    {post.publishedUrl && (
                      <a
                        href={post.publishedUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 font-semibold hover:underline"
                      >
                        Mở link <ExternalLink className="w-3 h-3" />
                      </a>
                    )}
                  </div>
                  <div className="text-[13px] font-semibold text-slate-900 dark:text-slate-100 line-clamp-1">
                    {post.title}
                  </div>
                  {post.engagement && (
                    <div className="text-[11px] font-mono-tabular text-slate-500">
                      {post.engagement.likes} thích · {post.engagement.comments} bình luận ·{' '}
                      {post.engagement.shares} chia sẻ
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {/* 7-Day Drag-and-Drop Kanban Schedule (Thứ 2 -> Chủ Nhật) */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
              Lịch Đăng Tuần Dạng Kanban (Thứ 2 → Chủ Nhật)
            </h2>
            <p className="text-[12px] text-slate-500">
              Kéo thả thẻ bài đăng sang ngày khác để đổi lịch phát sóng tức thì
            </p>
          </div>
          <span className="text-[12px] font-mono-tabular text-slate-500">
            Tổng {schedule.length} bài trong tuần
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
          {DAYS.map((dayObj) => {
            const dayPosts = schedule.filter((p) => p.day === dayObj.id);
            const isOver = dragOverDay === dayObj.id;
            return (
              <div
                key={dayObj.id}
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragOverDay(dayObj.id);
                }}
                onDragLeave={() => setDragOverDay(null)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragOverDay(null);
                  if (draggingId) {
                    onMovePostDay(draggingId, dayObj.id);
                    setDraggingId(null);
                  }
                }}
                className={`min-h-[160px] rounded-xl p-2.5 border transition-colors flex flex-col gap-2 ${
                  isOver
                    ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30'
                    : 'border-slate-200 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-950/50'
                }`}
              >
                <div className="flex items-center justify-between px-1 pb-1.5 border-b border-slate-200/70 dark:border-slate-800">
                  <span className="text-[12px] font-bold text-slate-900 dark:text-white">
                    {dayObj.label}
                  </span>
                  <span className="text-[11px] font-mono-tabular text-slate-400">
                    {dayPosts.length}
                  </span>
                </div>

                {dayPosts.length === 0 ? (
                  <div className="flex-1 flex items-center justify-center text-[11px] text-slate-400 text-center px-2">
                    Thả bài vào đây
                  </div>
                ) : (
                  dayPosts.map((post) => (
                    <div
                      key={post.id}
                      draggable
                      onDragStart={() => setDraggingId(post.id)}
                      onDragEnd={() => {
                        setDraggingId(null);
                        setDragOverDay(null);
                      }}
                      className="p-2.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 cursor-grab active:cursor-grabbing hover:border-orange-400 transition-colors space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[11px] text-slate-500">
                        <span className="font-mono-tabular font-semibold">{post.time}</span>
                        <GripVertical className="w-3.5 h-3.5 text-slate-400" />
                      </div>
                      <div className="text-[12px] font-semibold text-slate-900 dark:text-slate-100 leading-snug line-clamp-2">
                        {post.title}
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-slate-500">{post.channel}</span>
                        <span
                          className={
                            post.status === 'published'
                              ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                              : post.status === 'scheduled'
                              ? 'text-orange-600 dark:text-orange-400 font-semibold'
                              : 'text-slate-400'
                          }
                        >
                          {post.status === 'published'
                            ? 'Đã đăng'
                            : post.status === 'scheduled'
                            ? 'Lên lịch'
                            : 'Nháp'}
                        </span>
                      </div>
                    </div>
                  ))
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
