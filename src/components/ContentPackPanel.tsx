import React, { useState } from 'react';
import {
  FileText,
  Image as ImageIcon,
  Video,
  Copy,
  Check,
  FileDown,
  Send,
  Download,
  SlidersHorizontal,
  Upload,
  Sparkles,
  Play,
  FileSpreadsheet,
  Eye,
  Edit3,
  Heart,
  MessageCircle,
  Share2,
  Bookmark,
} from 'lucide-react';
import { ArticlePack, BannerPack, BannerStyle, BrandConfig, VideoProject } from '../types';
import { GENERATED_ASSETS } from '../data/demoData';

interface ContentPackPanelProps {
  brand: BrandConfig;
  articles: ArticlePack;
  onUpdateArticles: (patch: Partial<ArticlePack>) => void;
  banner: BannerPack;
  onUpdateBanner: (patch: Partial<BannerPack>) => void;
  video: VideoProject;
  onPublishFacebook: () => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
  onOpenVideoStudio: (mode: 'edit' | 'create', autoExport?: boolean) => void;
}

export const ContentPackPanel: React.FC<ContentPackPanelProps> = ({
  brand,
  articles,
  onUpdateArticles,
  banner,
  onUpdateBanner,
  video,
  onPublishFacebook,
  onExportPDF,
  onExportExcel,
  onOpenVideoStudio,
}) => {
  const [activeTab, setActiveTab] = useState<'article' | 'image' | 'video'>('article');
  const [channelTab, setChannelTab] = useState<'facebook' | 'threads' | 'instagram'>('facebook');
  const [articleViewMode, setArticleViewMode] = useState<'edit' | 'preview'>('edit');
  const [copied, setCopied] = useState(false);
  const [editingBanner, setEditingBanner] = useState(false);

  const currentArticleText =
    channelTab === 'facebook'
      ? articles.facebook
      : channelTab === 'threads'
      ? articles.threads
      : `${articles.instagram}\n\n${articles.hashtags.join(' ')}`;

  const handleCopy = () => {
    navigator.clipboard.writeText(currentArticleText).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const handleDownloadBanner = () => {
    if (!banner.dataUrl) return;
    const a = document.createElement('a');
    a.href = banner.dataUrl;
    a.download = `Ping24h-Banner-${brand.brandName.replace(/\s+/g, '-')}.png`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xs flex flex-col h-fit sticky top-5">
      {/* Panel Header */}
      <div className="px-5 pt-5 pb-3 border-b border-slate-100 dark:border-slate-800">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="text-[16px] font-bold text-slate-900 dark:text-white">
              Content Pack Đầu Ra
            </h3>
            <p className="text-[12px] text-slate-500 dark:text-slate-400">
              Sẵn sàng đăng đa kênh · Điểm duyệt {articles.qualityScore}/100
            </p>
          </div>
          <button
            type="button"
            title="Xuất toàn bộ Content Pack ra Excel"
            onClick={onExportExcel}
            className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors"
          >
            <FileSpreadsheet className="w-4 h-4" />
          </button>
        </div>

        {/* 3 Main Tabs: Bài Viết / Ảnh / Video */}
        <div className="grid grid-cols-3 gap-1 p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
          <button
            type="button"
            onClick={() => setActiveTab('article')}
            className={`py-2 px-2 rounded-lg text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'article'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            Bài Viết
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('image')}
            className={`py-2 px-2 rounded-lg text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'image'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <ImageIcon className="w-3.5 h-3.5" />
            Ảnh
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('video')}
            className={`py-2 px-2 rounded-lg text-[12px] font-semibold inline-flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap ${
              activeTab === 'video'
                ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Video className="w-3.5 h-3.5" />
            Video
          </button>
        </div>
      </div>

      {/* Panel Content */}
      <div className="p-5 space-y-4">
        {/* TAB 1: BÀI VIẾT */}
        {activeTab === 'article' && (
          <>
            <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] font-medium">
              <div className="flex items-center gap-1">
                {(['facebook', 'threads', 'instagram'] as const).map((ch) => (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setChannelTab(ch)}
                    className={`px-2.5 py-1.5 rounded-lg border transition-colors whitespace-nowrap ${
                      channelTab === ch
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300 font-semibold'
                        : 'border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400'
                    }`}
                  >
                    {ch === 'facebook' ? 'Facebook' : ch === 'threads' ? 'Threads' : 'Instagram'}
                  </button>
                ))}
              </div>

              <button
                type="button"
                title={articleViewMode === 'edit' ? 'Xem trước bài đăng thật trên điện thoại' : 'Quay lại chỉnh sửa nội dung'}
                onClick={() => setArticleViewMode((m) => (m === 'edit' ? 'preview' : 'edit'))}
                className="px-2.5 py-1.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold inline-flex items-center gap-1 whitespace-nowrap"
              >
                {articleViewMode === 'edit' ? (
                  <>
                    <Eye className="w-3.5 h-3.5" /> Xem thử
                  </>
                ) : (
                  <>
                    <Edit3 className="w-3.5 h-3.5" /> Sửa chữ
                  </>
                )}
              </button>
            </div>

            {articleViewMode === 'edit' ? (
              <>
                <textarea
                  value={
                    channelTab === 'facebook'
                      ? articles.facebook
                      : channelTab === 'threads'
                      ? articles.threads
                      : articles.instagram
                  }
                  onChange={(e) => {
                    if (channelTab === 'facebook') onUpdateArticles({ facebook: e.target.value });
                    else if (channelTab === 'threads') onUpdateArticles({ threads: e.target.value });
                    else onUpdateArticles({ instagram: e.target.value });
                  }}
                  rows={11}
                  className="w-full p-3.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 text-[13px] leading-relaxed text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-orange-500/30 resize-y"
                />

                {channelTab === 'instagram' && (
                  <div className="text-[12px] text-orange-600 dark:text-orange-400 font-medium">
                    {articles.hashtags.join(' ')}
                  </div>
                )}
              </>
            ) : (
              /* Native Mobile Social Feed Preview */
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-950 overflow-hidden">
                <div className="px-3.5 py-3 flex items-center gap-2.5 border-b border-slate-100 dark:border-slate-800">
                  <div className="w-8 h-8 rounded-full bg-ping-gradient text-white text-[11px] font-extrabold flex items-center justify-center shrink-0">
                    {(brand.brandName || 'P24').slice(0, 2).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <div className="text-[13px] font-bold text-slate-900 dark:text-white truncate">
                      {brand.brandName}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      Vừa xong · {channelTab === 'facebook' ? 'Facebook Công khai' : channelTab === 'threads' ? 'Threads' : 'Instagram Feed'}
                    </div>
                  </div>
                </div>

                {channelTab !== 'instagram' && (
                  <div className="px-3.5 py-3 text-[12.5px] leading-relaxed text-slate-800 dark:text-slate-200 whitespace-pre-line max-h-[190px] overflow-y-auto">
                    {channelTab === 'facebook' ? articles.facebook : articles.threads}
                  </div>
                )}

                {banner.dataUrl && channelTab !== 'threads' && (
                  <div className="aspect-square w-full bg-slate-100 dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
                    <img
                      src={banner.dataUrl}
                      alt={banner.headline}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}

                <div className="px-3.5 py-2.5 flex items-center justify-between text-slate-500 border-t border-slate-100 dark:border-slate-800">
                  <div className="flex items-center gap-4 text-[12px]">
                    <span className="inline-flex items-center gap-1"><Heart className="w-4 h-4" /> 128</span>
                    <span className="inline-flex items-center gap-1"><MessageCircle className="w-4 h-4" /> 24</span>
                    <span className="inline-flex items-center gap-1"><Share2 className="w-4 h-4" /> 15</span>
                  </div>
                  <Bookmark className="w-4 h-4" />
                </div>

                {channelTab === 'instagram' && (
                  <div className="px-3.5 pb-3 text-[12px] leading-relaxed text-slate-700 dark:text-slate-300 max-h-[140px] overflow-y-auto">
                    <strong className="text-slate-900 dark:text-white mr-1.5">{brand.brandName}</strong>
                    {articles.instagram}
                    <div className="mt-1 text-orange-600 dark:text-orange-400 font-medium">
                      {articles.hashtags.join(' ')}
                    </div>
                  </div>
                )}
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                title="Copy toàn bộ nội dung bài viết"
                onClick={handleCopy}
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                {copied ? 'Đã Copy' : 'Copy Bài'}
              </button>
              <button
                type="button"
                title="Xuất Content Pack ra file PDF in ấn"
                onClick={onExportPDF}
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5"
              >
                <FileDown className="w-4 h-4" />
                Tải PDF
              </button>
            </div>

            <button
              type="button"
              title="Đăng bài lên Facebook và lưu link vào lịch sử"
              onClick={onPublishFacebook}
              className="w-full py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 transition-colors"
            >
              <Send className="w-4 h-4" />
              Đăng Facebook & Ping Telegram
            </button>
          </>
        )}

        {/* TAB 2: ẢNH BANNER */}
        {activeTab === 'image' && (
          <>
            <div className="aspect-square w-full rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-950 relative">
              {banner.dataUrl ? (
                <img
                  src={banner.dataUrl}
                  alt={banner.headline}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-[13px] text-slate-400">
                  Đang tạo ảnh Banner 1080x1080...
                </div>
              )}
            </div>

            <div className="flex items-center justify-between text-[12px] text-slate-500 dark:text-slate-400">
              <span>Vision QC: {banner.visionScore}/100 điểm</span>
              <span>Logo: {banner.showLogo ? 'Đang bật' : 'Đã ẩn'}</span>
            </div>

            {/* 3 Brand Styles */}
            <div className="grid grid-cols-3 gap-1.5">
              {(
                [
                  { id: 'luxury', label: 'Sang trọng', bg: GENERATED_ASSETS.luxuryValentine },
                  { id: 'vibrant', label: 'Bắt mắt', bg: GENERATED_ASSETS.vibrantEcommerce },
                  { id: 'minimal', label: 'Tối giản', bg: GENERATED_ASSETS.minimalCoach },
                ] as { id: BannerStyle; label: string; bg: string }[]
              ).map((st) => (
                <button
                  key={st.id}
                  type="button"
                  onClick={() => onUpdateBanner({ style: st.id, bgImage: st.bg })}
                  className={`py-2 px-2 rounded-xl border text-[12px] font-semibold transition-colors ${
                    banner.style === st.id
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {st.label}
                </button>
              ))}
            </div>

            {/* Manual Editor Drawer */}
            {editingBanner && (
              <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-2.5 text-[12px]">
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Tiêu đề chính Banner
                  </label>
                  <input
                    type="text"
                    value={banner.headline}
                    onChange={(e) => onUpdateBanner({ headline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Dòng phụ
                  </label>
                  <input
                    type="text"
                    value={banner.subheadline}
                    onChange={(e) => onUpdateBanner({ subheadline: e.target.value })}
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Nút CTA
                    </label>
                    <input
                      type="text"
                      value={banner.ctaText}
                      onChange={(e) => onUpdateBanner({ ctaText: e.target.value })}
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Màu nhấn
                    </label>
                    <div className="flex items-center gap-2">
                      <input
                        type="color"
                        value={banner.accentColor}
                        onChange={(e) => onUpdateBanner({ accentColor: e.target.value })}
                        className="w-9 h-9 rounded-lg border border-slate-200 cursor-pointer"
                      />
                      <label className="inline-flex items-center gap-1.5 text-[12px] cursor-pointer">
                        <input
                          type="checkbox"
                          checked={banner.showLogo}
                          onChange={(e) => onUpdateBanner({ showLogo: e.target.checked })}
                        />
                        Chèn Logo
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                title="Chỉnh sửa chữ, màu nhấn và logo trên banner"
                onClick={() => setEditingBanner((v) => !v)}
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-[13px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5"
              >
                <SlidersHorizontal className="w-4 h-4" />
                {editingBanner ? 'Xong Sửa Tay' : 'Sửa Tay'}
              </button>
              <button
                type="button"
                title="Tải ảnh Banner độ phân giải 1080x1080 PNG"
                onClick={handleDownloadBanner}
                className="py-2.5 px-3 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center justify-center gap-1.5"
              >
                <Download className="w-4 h-4" />
                Tải Ảnh
              </button>
            </div>
          </>
        )}

        {/* TAB 3: VIDEO PREVIEW */}
        {activeTab === 'video' && (
          <>
            <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-800 bg-slate-950 aspect-[9/14] max-h-[340px] mx-auto w-full flex flex-col justify-between p-4 text-white">
              <img
                src={video.brollImage || GENERATED_ASSETS.videoBrollStudio}
                alt={video.title}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover opacity-70"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/25 to-slate-950/60" />

              <div className="relative z-10 flex items-center justify-between text-[11px] font-semibold">
                <span>{brand.brandName}</span>
                <span className="font-mono-tabular">
                  {video.aspectRatio} · {video.duration}s
                </span>
              </div>

              <div className="relative z-10 my-auto text-center space-y-2">
                <div className="inline-block px-3 py-1.5 rounded-xl bg-red-600/95 text-[13px] font-extrabold leading-snug shadow-sm">
                  {video.title}
                </div>
                <div>
                  <button
                    type="button"
                    title="Mở Studio xem trước và chỉnh sửa Video"
                    onClick={() => onOpenVideoStudio('create')}
                    className="w-12 h-12 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-sm border border-white/40 inline-flex items-center justify-center transition-transform hover:scale-105"
                  >
                    <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                  </button>
                </div>
              </div>

              <div className="relative z-10 text-center">
                <div className="px-3 py-2 rounded-xl bg-slate-950/75 text-[13px] font-extrabold">
                  <span className="text-yellow-400">ĐỪNG LÀM</span> ĐIỀU NÀY NẾU KHÔNG MUỐN{' '}
                  <span className="text-yellow-400">MẤT ĐIỂM</span>
                </div>
                <div className="mt-2 text-[11px] text-slate-300 font-mono-tabular">
                  Điểm Viral: Hook {video.viralScore.hook} · Sub {video.viralScore.subtitle} · CTA{' '}
                  {video.viralScore.cta}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                title="Upload video thô MP4/MOV lên đến 500MB để Agent 9 tự cắt & gắn phụ đề"
                onClick={() => onOpenVideoStudio('edit')}
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Upload className="w-3.5 h-3.5" />
                Upload Video
              </button>
              <button
                type="button"
                title="Agent 10 tạo video viral từ 1 câu chủ đề không cần quay"
                onClick={() => onOpenVideoStudio('create')}
                className="py-2.5 px-3 rounded-xl border border-slate-200 dark:border-slate-700 text-[12px] font-semibold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
              >
                <Sparkles className="w-3.5 h-3.5" />
                Tạo Video AI
              </button>
            </div>

            <button
              type="button"
              title="Xuất video thật bằng Canvas API + MediaRecorder"
              onClick={() => onOpenVideoStudio('create', true)}
              className="w-full py-3 px-4 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center justify-center gap-2"
            >
              <Download className="w-4 h-4" />
              Xuất Video 1080p Thật
            </button>
          </>
        )}
      </div>
    </div>
  );
};
