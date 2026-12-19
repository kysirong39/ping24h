import React, { useState } from 'react';
import {
  Search,
  Copy,
  Check,
  Sparkles,
  FileDown,
  FileSpreadsheet,
  ExternalLink,
  Wand2,
} from 'lucide-react';
import {
  BannerPack,
  ContentPackRecord,
  SocialChannel,
  VideoEditPresetId,
} from '../types';
import {
  BANNER_TEMPLATES,
  CAPTION_TEMPLATES,
  HOOK_TEMPLATES,
  TEMPLATE_INDUSTRIES,
  TemplateIndustry,
} from '../data/templatesLibrary';
import { VIDEO_EDIT_PRESETS } from '../data/demoData';

interface LibraryViewProps {
  records: ContentPackRecord[];
  onLoadRecordIntoFactory: (record: ContentPackRecord) => void;
  onApplyTopicToFactory: (topic: string) => void;
  onApplyBannerTemplate: (patch: Partial<BannerPack>) => void;
  onApplyVideoPreset: (presetId: VideoEditPresetId) => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
}

export const LibraryView: React.FC<LibraryViewProps> = ({
  records,
  onLoadRecordIntoFactory,
  onApplyTopicToFactory,
  onApplyBannerTemplate,
  onApplyVideoPreset,
  onExportPDF,
  onExportExcel,
}) => {
  const [section, setSection] = useState<'saved' | 'templates'>('saved');
  const [search, setSearch] = useState('');
  const [channelFilter, setChannelFilter] = useState<'all' | SocialChannel | 'Đa kênh'>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'published' | 'needs_review' | 'draft'>('all');

  const [tplTab, setTplTab] = useState<'hooks' | 'captions' | 'banners' | 'videos'>('hooks');
  const [industryFilter, setIndustryFilter] = useState<'all' | TemplateIndustry>('all');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = (id: string, text: string) => {
    navigator.clipboard.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1600);
  };

  const filteredRecords = records.filter((r) => {
    const matchQ =
      !search.trim() ||
      r.topic.toLowerCase().includes(search.toLowerCase()) ||
      r.articles.facebook.toLowerCase().includes(search.toLowerCase()) ||
      r.videoTitle.toLowerCase().includes(search.toLowerCase());
    const matchCh = channelFilter === 'all' || r.channel === channelFilter;
    const matchSt = statusFilter === 'all' || r.status === statusFilter;
    return matchQ && matchCh && matchSt;
  });

  const q = search.trim().toLowerCase();
  const filteredHooks = HOOK_TEMPLATES.filter(
    (h) =>
      (industryFilter === 'all' || h.industry === industryFilter) &&
      (!q || h.text.toLowerCase().includes(q) || h.type.toLowerCase().includes(q))
  );
  const filteredCaptions = CAPTION_TEMPLATES.filter(
    (c) =>
      (industryFilter === 'all' || c.industry === industryFilter) &&
      (!q || c.title.toLowerCase().includes(q) || c.body.toLowerCase().includes(q))
  );
  const filteredBanners = BANNER_TEMPLATES.filter(
    (b) =>
      (industryFilter === 'all' || b.industry === industryFilter) &&
      (!q || b.name.toLowerCase().includes(q) || b.headline.toLowerCase().includes(q))
  );
  const filteredVideos = VIDEO_EDIT_PRESETS.filter(
    (v) =>
      (industryFilter === 'all' || v.industry === industryFilter) &&
      (!q || v.name.toLowerCase().includes(q) || v.tagline.toLowerCase().includes(q))
  );

  return (
    <div className="space-y-5">
      {/* Top Header & Section Switcher */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h1 className="text-[20px] font-extrabold text-slate-900 dark:text-white">
              Thư Viện Content & Kho 129 Mẫu Thực Chiến
            </h1>
            <p className="text-[13px] text-slate-500">
              Lưu trữ toàn bộ bài viết, ảnh, video đã tạo + 50 Hook, 50 Caption, 20 Banner & 9 Mẫu Edit Video
            </p>
          </div>

          <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
            <button
              type="button"
              onClick={() => setSection('saved')}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap ${
                section === 'saved'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Content Đã Tạo ({records.length})
            </button>
            <button
              type="button"
              onClick={() => setSection('templates')}
              className={`px-4 py-2 rounded-lg text-[13px] font-semibold transition-colors whitespace-nowrap ${
                section === 'templates'
                  ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400'
              }`}
            >
              Thư Viện Mẫu (129)
            </button>
          </div>
        </div>

        {/* Search & Filter Row */}
        <div className="flex flex-col md:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={
                section === 'saved'
                  ? 'Tìm kiếm bài viết, chủ đề, tiêu đề video...'
                  : 'Tìm mẫu Hook, Caption, Banner theo từ khóa...'
              }
              className="w-full h-11 pl-10 pr-4 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 text-[13px]"
            />
          </div>

          {section === 'saved' ? (
            <div className="flex flex-wrap items-center gap-2">
              <select
                value={channelFilter}
                onChange={(e) => setChannelFilter(e.target.value as typeof channelFilter)}
                className="h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
              >
                <option value="all">Tất cả kênh</option>
                <option value="Đa kênh">Đa kênh</option>
                <option value="Facebook">Facebook</option>
                <option value="Threads">Threads</option>
                <option value="Instagram">Instagram</option>
              </select>
              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
                className="h-11 px-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
              >
                <option value="all">Mọi trạng thái</option>
                <option value="published">Đã đăng</option>
                <option value="needs_review">Cần duyệt</option>
                <option value="draft">Bản nháp</option>
              </select>
              <button
                type="button"
                onClick={onExportExcel}
                className="h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold inline-flex items-center gap-1.5"
              >
                <FileSpreadsheet className="w-4 h-4" /> Excel
              </button>
              <button
                type="button"
                onClick={onExportPDF}
                className="h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold inline-flex items-center gap-1.5"
              >
                <FileDown className="w-4 h-4" /> PDF
              </button>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-1.5">
              <button
                type="button"
                onClick={() => setIndustryFilter('all')}
                className={`px-3 py-2 rounded-xl text-[12px] font-semibold border transition-colors ${
                  industryFilter === 'all'
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300'
                    : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                }`}
              >
                Tất cả ngành
              </button>
              {TEMPLATE_INDUSTRIES.map((ind) => (
                <button
                  key={ind}
                  type="button"
                  onClick={() => setIndustryFilter(ind)}
                  className={`px-3 py-2 rounded-xl text-[12px] font-semibold border transition-colors whitespace-nowrap ${
                    industryFilter === ind
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {ind}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* SECTION 1: SAVED CONTENT PACKS */}
      {section === 'saved' && (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredRecords.length === 0 ? (
            <div className="col-span-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-10 text-center text-[14px] text-slate-500">
              Không tìm thấy Content Pack phù hợp với bộ lọc hiện tại.
            </div>
          ) : (
            filteredRecords.map((rec) => (
              <div
                key={rec.id}
                className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-xs flex flex-col"
              >
                <div className="h-44 bg-slate-100 dark:bg-slate-950 relative overflow-hidden">
                  <img
                    src={rec.banner.dataUrl || rec.banner.bgImage}
                    alt={rec.topic}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <div className="text-[11px] text-slate-200 font-mono-tabular">
                      {rec.createdAt} · {rec.channel}
                    </div>
                    <div className="text-[14px] font-bold leading-snug line-clamp-2">
                      {rec.topic}
                    </div>
                  </div>
                </div>

                <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="text-slate-500">
                        Điểm QC:{' '}
                        <strong className="font-mono-tabular text-slate-900 dark:text-white">
                          {rec.articles.qualityScore}/100
                        </strong>
                      </span>
                      <span
                        className={`font-semibold ${
                          rec.status === 'published'
                            ? 'text-emerald-600 dark:text-emerald-400'
                            : rec.status === 'needs_review'
                            ? 'text-red-600 dark:text-red-400'
                            : 'text-slate-500'
                        }`}
                      >
                        {rec.status === 'published'
                          ? 'Đã đăng'
                          : rec.status === 'needs_review'
                          ? 'Cần bạn duyệt'
                          : 'Bản nháp'}
                      </span>
                    </div>
                    <p className="text-[13px] text-slate-600 dark:text-slate-300 line-clamp-3">
                      {rec.articles.facebook}
                    </p>
                    {rec.publishedLinks.length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-1 text-[11px]">
                        {rec.publishedLinks.map((lnk, i) => (
                          <a
                            key={i}
                            href={lnk.url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 text-orange-600 dark:text-orange-400 font-semibold hover:underline"
                          >
                            {lnk.channel} <ExternalLink className="w-3 h-3" />
                          </a>
                        ))}
                      </div>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={() => onLoadRecordIntoFactory(rec)}
                    className="w-full py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-800 dark:text-slate-100 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
                  >
                    Mở Lại Trong Nhà Máy Content
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      )}

      {/* SECTION 2: 129 TEMPLATE LIBRARY */}
      {section === 'templates' && (
        <div className="space-y-4">
          {/* Sub-tabs: 50 Hook / 50 Caption / 20 Banner / 9 Video Edit */}
          <div className="flex flex-wrap gap-2">
            {(
              [
                { id: 'hooks', label: `50 Mẫu Hook (${filteredHooks.length})` },
                { id: 'captions', label: `50 Mẫu Caption (${filteredCaptions.length})` },
                { id: 'banners', label: `20 Mẫu Banner (${filteredBanners.length})` },
                { id: 'videos', label: `9 Mẫu Edit Video (${filteredVideos.length})` },
              ] as const
            ).map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTplTab(t.id)}
                className={`px-4 py-2 rounded-xl text-[13px] font-bold transition-colors whitespace-nowrap ${
                  tplTab === t.id
                    ? 'bg-ping-gradient text-white shadow-xs'
                    : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* 50 HOOKS */}
          {tplTab === 'hooks' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredHooks.map((hk, idx) => (
                <div
                  key={hk.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] text-slate-500 font-medium mb-1">
                      <span className="font-mono-tabular">#{String(idx + 1).padStart(2, '0')}</span> ·{' '}
                      {hk.industry} · {hk.type}
                    </div>
                    <p className="text-[14px] font-semibold text-slate-900 dark:text-white leading-snug">
                      {hk.text}
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(hk.id, hk.text)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-600 dark:text-slate-300 inline-flex items-center gap-1"
                    >
                      {copiedId === hk.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyTopicToFactory(hk.text)}
                      className="px-3 py-1.5 rounded-lg bg-ping-gradient text-white text-[12px] font-semibold inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Chạy Nhà Máy
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 50 CAPTIONS */}
          {tplTab === 'captions' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredCaptions.map((cap) => (
                <div
                  key={cap.id}
                  className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-3"
                >
                  <div>
                    <div className="text-[11px] text-slate-500 font-medium mb-1">
                      {cap.industry} · {cap.channel}
                    </div>
                    <div className="text-[14px] font-bold text-slate-900 dark:text-white mb-1.5">
                      {cap.title}
                    </div>
                    <p className="text-[13px] text-slate-600 dark:text-slate-300 whitespace-pre-line leading-relaxed">
                      {cap.body}
                    </p>
                  </div>
                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => handleCopy(cap.id, cap.body)}
                      className="px-3 py-1.5 rounded-lg border border-slate-200 dark:border-slate-700 text-[12px] font-semibold inline-flex items-center gap-1"
                    >
                      {copiedId === cap.id ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                      Copy Caption
                    </button>
                    <button
                      type="button"
                      onClick={() => onApplyTopicToFactory(cap.title)}
                      className="px-3 py-1.5 rounded-lg bg-ping-gradient text-white text-[12px] font-semibold inline-flex items-center gap-1"
                    >
                      <Sparkles className="w-3.5 h-3.5" /> Biến tấu bằng AI
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 20 BANNERS */}
          {tplTab === 'banners' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {filteredBanners.map((bn) => (
                <div
                  key={bn.id}
                  className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden flex flex-col"
                >
                  <div className="h-36 relative overflow-hidden bg-slate-900">
                    <img
                      src={bn.bgImage}
                      alt={bn.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent p-3 flex flex-col justify-end text-white">
                      <div className="text-[10px] text-slate-300">
                        {bn.industry} · {bn.style === 'luxury' ? 'Sang trọng' : bn.style === 'vibrant' ? 'Bắt mắt' : 'Tối giản'}
                      </div>
                      <div className="text-[13px] font-extrabold leading-tight">{bn.headline}</div>
                    </div>
                  </div>
                  <div className="p-3.5 flex-1 flex flex-col justify-between gap-2.5">
                    <div>
                      <div className="text-[13px] font-bold text-slate-900 dark:text-white">
                        {bn.name}
                      </div>
                      <p className="text-[12px] text-slate-500 line-clamp-2 mt-0.5">
                        {bn.subheadline}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() =>
                        onApplyBannerTemplate({
                          style: bn.style,
                          headline: bn.headline,
                          subheadline: bn.subheadline,
                          ctaText: bn.ctaText,
                          bgImage: bn.bgImage,
                          accentColor: bn.accentColor,
                        })
                      }
                      className="w-full py-2 px-3 rounded-xl bg-slate-900 dark:bg-slate-100 text-white dark:text-slate-900 text-[12px] font-bold hover:opacity-90"
                    >
                      Áp Dụng Mẫu Banner Này
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* 9 VIDEO EDIT PRESETS */}
          {tplTab === 'videos' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredVideos.map((vp) => (
                <div
                  key={vp.id}
                  className="p-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-[12px] text-slate-500">
                      <span>{vp.industry}</span>
                      <span className="font-mono-tabular">Zoom {Math.round(vp.zoomScale * 100)}%</span>
                    </div>
                    <div className="text-[16px] font-extrabold text-slate-900 dark:text-white">
                      {vp.name}
                    </div>
                    <p className="text-[13px] text-slate-600 dark:text-slate-300">{vp.tagline}</p>
                    {/* Live Mini Subtitle Style Preview */}
                    <div
                      className="p-3 rounded-xl text-center text-[13px] font-extrabold tracking-tight"
                      style={{
                        backgroundColor: vp.bgBoxColor,
                        color: vp.fontColor,
                        border: vp.id === 'vong_do_sach' ? '2px solid #EF4444' : 'none',
                      }}
                    >
                      ĐỪNG LÀM <span style={{ color: vp.highlightColor }}>SAI CÁCH</span> NÀY!
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onApplyVideoPreset(vp.id)}
                    className="w-full py-2.5 px-4 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5"
                  >
                    <Wand2 className="w-4 h-4" /> Mở Trong Studio Video
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
