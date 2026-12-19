import React, { useState } from 'react';
import {
  GripVertical,
  Plus,
  ExternalLink,
  Send,
  FileSpreadsheet,
  FileDown,
} from 'lucide-react';
import { DayOfWeek, SchedulePost, SocialChannel } from '../types';

const DAYS: { id: DayOfWeek; label: string }[] = [
  { id: 'T2', label: 'Thứ 2' },
  { id: 'T3', label: 'Thứ 3' },
  { id: 'T4', label: 'Thứ 4' },
  { id: 'T5', label: 'Thứ 5' },
  { id: 'T6', label: 'Thứ 6' },
  { id: 'T7', label: 'Thứ 7' },
  { id: 'CN', label: 'Chủ Nhật' },
];

interface CalendarViewProps {
  schedule: SchedulePost[];
  onMovePostDay: (postId: string, newDay: DayOfWeek) => void;
  onAddSchedulePost: (post: Omit<SchedulePost, 'id'>) => void;
  onPublishPost: (postId: string) => void;
  onExportExcel: () => void;
  onExportPDF: () => void;
}

export const CalendarView: React.FC<CalendarViewProps> = ({
  schedule,
  onMovePostDay,
  onAddSchedulePost,
  onPublishPost,
  onExportExcel,
  onExportPDF,
}) => {
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dragOverDay, setDragOverDay] = useState<DayOfWeek | null>(null);
  const [channelFilter, setChannelFilter] = useState<'all' | SocialChannel>('all');
  const [newTitle, setNewTitle] = useState('');
  const [newDay, setNewDay] = useState<DayOfWeek>('T4');
  const [newTime, setNewTime] = useState('19:30');
  const [newChannel, setNewChannel] = useState<SocialChannel>('Facebook');

  const filtered =
    channelFilter === 'all' ? schedule : schedule.filter((p) => p.channel === channelFilter);

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddSchedulePost({
      day: newDay,
      time: newTime,
      channel: newChannel,
      title: newTitle.trim(),
      angle: 'Chủ đề bổ sung thủ công',
      format: newChannel === 'Instagram' ? 'Reels / Ảnh vuông' : 'Bài viết đa kênh',
      status: 'scheduled',
    });
    setNewTitle('');
  };

  return (
    <div className="space-y-6">
      {/* Header & Controls */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[20px] font-extrabold text-slate-900 dark:text-white">
              Lịch Đăng Tuần & Lịch Sử Xuất Bản
            </h1>
            <p className="text-[13px] text-slate-500">
              Kéo thả thẻ giữa Thứ 2 đến Chủ Nhật để điều chỉnh lịch đăng tự động của Agent 8
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              {(['all', 'Facebook', 'Threads', 'Instagram'] as const).map((ch) => (
                <button
                  key={ch}
                  type="button"
                  onClick={() => setChannelFilter(ch)}
                  className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap ${
                    channelFilter === ch
                      ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                      : 'text-slate-600 dark:text-slate-400'
                  }`}
                >
                  {ch === 'all' ? 'Tất cả kênh' : ch}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={onExportExcel}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" /> Excel
            </button>
            <button
              type="button"
              onClick={onExportPDF}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <FileDown className="w-3.5 h-3.5" /> PDF
            </button>
          </div>
        </div>

        {/* Quick Add Post to Calendar */}
        <form onSubmit={handleAdd} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 pt-2 border-t border-slate-100 dark:border-slate-800">
          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            placeholder="Thêm nhanh bài đăng mới vào lịch tuần..."
            className="sm:col-span-5 px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[13px]"
          />
          <select
            value={newDay}
            onChange={(e) => setNewDay(e.target.value as DayOfWeek)}
            className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
          >
            {DAYS.map((d) => (
              <option key={d.id} value={d.id}>
                {d.label}
              </option>
            ))}
          </select>
          <input
            type="time"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
            className="sm:col-span-2 px-3 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px] font-mono-tabular"
          />
          <select
            value={newChannel}
            onChange={(e) => setNewChannel(e.target.value as SocialChannel)}
            className="sm:col-span-1 px-2 py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[12px]"
          >
            <option value="Facebook">FB</option>
            <option value="Threads">Threads</option>
            <option value="Instagram">IG</option>
          </select>
          <button
            type="submit"
            className="sm:col-span-2 py-2.5 px-3 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
          >
            <Plus className="w-4 h-4" /> Thêm Lịch
          </button>
        </form>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-3">
        {DAYS.map((dayObj) => {
          const dayPosts = filtered.filter((p) => p.day === dayObj.id);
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
              className={`min-h-[260px] rounded-2xl p-3 border transition-colors flex flex-col gap-2.5 ${
                isOver
                  ? 'border-orange-500 bg-orange-50/70 dark:bg-orange-950/30'
                  : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900'
              }`}
            >
              <div className="flex items-center justify-between pb-2 border-b border-slate-100 dark:border-slate-800">
                <span className="text-[13px] font-bold text-slate-900 dark:text-white">
                  {dayObj.label}
                </span>
                <span className="text-[12px] font-mono-tabular text-slate-400">
                  {dayPosts.length} bài
                </span>
              </div>

              {dayPosts.map((post) => (
                <div
                  key={post.id}
                  draggable
                  onDragStart={() => setDraggingId(post.id)}
                  onDragEnd={() => {
                    setDraggingId(null);
                    setDragOverDay(null);
                  }}
                  className="p-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/80 cursor-grab active:cursor-grabbing hover:border-orange-400 space-y-2"
                >
                  <div className="flex items-center justify-between text-[11px] text-slate-500">
                    <span className="font-mono-tabular font-semibold">
                      {post.time} · {post.channel}
                    </span>
                    <GripVertical className="w-3.5 h-3.5 text-slate-400" />
                  </div>
                  <div className="text-[12px] font-semibold text-slate-900 dark:text-slate-100 leading-snug">
                    {post.title}
                  </div>
                  <div className="text-[11px] text-slate-500">{post.format}</div>
                  <div className="pt-1 flex items-center justify-between text-[11px]">
                    <span
                      className={
                        post.status === 'published'
                          ? 'text-emerald-600 dark:text-emerald-400 font-semibold'
                          : 'text-orange-600 dark:text-orange-400 font-semibold'
                      }
                    >
                      {post.status === 'published'
                        ? 'Đã đăng'
                        : post.status === 'scheduled'
                        ? 'Chờ giờ đăng'
                        : 'Bản nháp'}
                    </span>
                    {post.status !== 'published' && (
                      <button
                        type="button"
                        title="Đăng ngay bài này và gửi Ping Telegram"
                        onClick={() => onPublishPost(post.id)}
                        className="inline-flex items-center gap-1 text-emerald-600 dark:text-emerald-400 font-bold hover:underline"
                      >
                        <Send className="w-3 h-3" /> Đăng ngay
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>

      {/* Published History Full Table */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs">
        <h2 className="text-[16px] font-bold text-slate-900 dark:text-white mb-3">
          Bảng Ghi Nhận Lịch Sử Đăng Bài & Tương Tác
        </h2>
        <div className="overflow-x-auto border border-slate-200 dark:border-slate-800 rounded-xl">
          <table className="w-full text-left border-collapse text-[13px]">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-950 border-b border-slate-200 dark:border-slate-800 text-[12px] text-slate-500">
                <th className="py-2.5 px-3 font-semibold">Ngày / Giờ</th>
                <th className="py-2.5 px-3 font-semibold">Kênh</th>
                <th className="py-2.5 px-3 font-semibold">Tiêu đề bài viết</th>
                <th className="py-2.5 px-3 font-semibold">Link đã đăng</th>
                <th className="py-2.5 px-3 font-semibold text-right">Tương tác (Demo)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800/80">
              {schedule
                .filter((s) => s.status === 'published')
                .map((post) => (
                  <tr key={post.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/40">
                    <td className="py-2.5 px-3 font-mono-tabular text-slate-600 dark:text-slate-300">
                      {post.publishedAt || `${post.day} ${post.time}`}
                    </td>
                    <td className="py-2.5 px-3 font-semibold text-slate-900 dark:text-white">
                      {post.channel}
                    </td>
                    <td className="py-2.5 px-3 text-slate-800 dark:text-slate-200">{post.title}</td>
                    <td className="py-2.5 px-3">
                      {post.publishedUrl ? (
                        <a
                          href={post.publishedUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 hover:underline font-medium"
                        >
                          {post.publishedUrl.replace(/^https?:\/\//, '').slice(0, 32)}...
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        '—'
                      )}
                    </td>
                    <td className="py-2.5 px-3 text-right font-mono-tabular text-slate-600 dark:text-slate-300">
                      {post.engagement
                        ? `${post.engagement.likes} 👍 · ${post.engagement.comments} 💬 · ${post.engagement.shares} ↗`
                        : 'Đang cập nhật'}
                    </td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
