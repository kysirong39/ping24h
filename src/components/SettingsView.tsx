import React, { useState } from 'react';
import {
  FileSpreadsheet,
  Save,
  CheckCircle2,
  Loader2,
  AlertCircle,
  Sparkles,
  Server,
  Download,
} from 'lucide-react';
import { BrandConfig, BrandTone, GeminiModelId, RunMode } from '../types';
import { BRAND_PRESETS } from '../data/demoData';
import { downloadGoogleSheetTemplateCsv } from '../utils/canvasMedia';

interface SettingsViewProps {
  brand: BrandConfig;
  hasServerKey: boolean;
  onSaveBrand: (next: BrandConfig) => void;
  onApplyPreset: (presetId: string) => void;
  onNotify: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  brand,
  hasServerKey,
  onSaveBrand,
  onApplyPreset,
  onNotify,
}) => {
  const [form, setForm] = useState<BrandConfig>(brand);
  const [importingSheet, setImportingSheet] = useState(false);
  const [showCsvPaste, setShowCsvPaste] = useState(false);
  const [csvPasteText, setCsvPasteText] = useState('');
  const [sheetError, setSheetError] = useState<string | null>(null);

  React.useEffect(() => {
    setForm(brand);
  }, [brand]);

  const handleImportSheet = async () => {
    setSheetError(null);
    if (!form.sheetUrl.trim()) {
      setShowCsvPaste(true);
      onNotify(
        'Nhập từ Google Sheet',
        'Dán link Google Sheet công khai vào ô bên dưới hoặc dán trực tiếp nội dung CSV từ Sheet.',
        'info'
      );
      return;
    }

    setImportingSheet(true);
    try {
      const isStaticHost = window.location.hostname.endsWith('github.io');
      if (isStaticHost) {
        setShowCsvPaste(true);
        setSheetError(
          'Trên GitHub Pages tĩnh, vui lòng dán trực tiếp dữ liệu copy từ Google Sheet vào khung bên dưới để nạp tức thì.'
        );
        return;
      }

      const res = await fetch('/api/sheets/import', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ sheetUrl: form.sheetUrl.trim() }),
      });
      const ct = res.headers.get('content-type') || '';
      if (!ct.includes('application/json')) {
        setShowCsvPaste(true);
        setSheetError('Máy chủ API không khả dụng ở bản web tĩnh. Hãy dán trực tiếp bảng từ Google Sheet bên dưới.');
        return;
      }
      const json = await res.json();
      if (!res.ok) {
        setSheetError(json.error || 'Không thể đọc Google Sheet.');
        return;
      }

      const d = json.data || {};
      const next: BrandConfig = {
        ...form,
        brandName: d.brandName || form.brandName,
        niche: d.niche || form.niche,
        targetAudience: d.targetAudience || form.targetAudience,
        monthlyGoal: d.monthlyGoal || form.monthlyGoal,
        tone:
          d.tone === 'Hài hước' || d.tone === 'Chuyên gia' || d.tone === 'Gần gũi'
            ? d.tone
            : form.tone,
        facebookUrl: d.facebookUrl || form.facebookUrl,
        threadsUrl: d.threadsUrl || form.threadsUrl,
        instagramUrl: d.instagramUrl || form.instagramUrl,
        telegramId: d.telegramId || form.telegramId,
        email: d.email || form.email,
      };
      setForm(next);
      onSaveBrand(next);
      onNotify(
        'Đã nhập cấu hình từ Google Sheet!',
        `Đọc thành công ${json.rowCount || 1} dòng dữ liệu thương hiệu.`,
        'success'
      );
    } catch {
      setShowCsvPaste(true);
      setSheetError('Không kết nối được máy chủ nhập Sheet. Bạn có thể dán trực tiếp nội dung từ Google Sheet bên dưới.');
    } finally {
      setImportingSheet(false);
    }
  };

  const handleParsePastedCsv = () => {
    const lines = csvPasteText
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter(Boolean);
    const updated = { ...form };
    for (const line of lines) {
      const parts = line.split(/[\t,:]/);
      if (parts.length < 2) continue;
      const key = parts[0].trim().toLowerCase();
      const val = parts.slice(1).join(':').trim();
      if (!val) continue;
      if (key.includes('thương hiệu') || key.includes('brand')) updated.brandName = val;
      else if (key.includes('ngách') || key.includes('lĩnh vực')) updated.niche = val;
      else if (key.includes('khách hàng')) updated.targetAudience = val;
      else if (key.includes('mục tiêu')) updated.monthlyGoal = val;
      else if (key.includes('facebook')) updated.facebookUrl = val;
      else if (key.includes('threads')) updated.threadsUrl = val;
      else if (key.includes('instagram')) updated.instagramUrl = val;
      else if (key.includes('telegram')) updated.telegramId = val;
    }
    setForm(updated);
    onSaveBrand(updated);
    setShowCsvPaste(false);
    setCsvPasteText('');
    onNotify('Đã nạp dữ liệu bảng thành công', 'Toàn bộ thông tin thương hiệu đã được cập nhật.', 'success');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveBrand(form);
    onNotify('Đã lưu cấu hình thương hiệu', `Đội ngũ 10 Agent đã cập nhật hồ sơ cho ${form.brandName}.`, 'success');
  };

  return (
    <div className="max-w-4xl space-y-6">
      {/* Section 1: 3 Quick Brand Presets */}
      <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-4">
        <div>
          <h1 className="text-[20px] font-extrabold text-slate-900 dark:text-white">
            Cấu Hình Thương Hiệu — Bắt Đầu Từ Google Sheet
          </h1>
          <p className="text-[13px] text-slate-500">
            Chọn nhanh 1 trong 3 mẫu có sẵn để nạp ngay hoặc nhập trực tiếp từ Google Sheet của bạn
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {BRAND_PRESETS.map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => onApplyPreset(preset.id)}
              className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/60 hover:border-orange-500 text-left transition-all group"
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[14px] font-bold text-slate-900 dark:text-white group-hover:text-orange-600 dark:group-hover:text-orange-400">
                  {preset.label}
                </span>
                <Sparkles className="w-4 h-4 text-orange-500" />
              </div>
              <p className="text-[12px] text-slate-500 leading-relaxed">{preset.summary}</p>
            </button>
          ))}
        </div>

        {/* Google Sheet Import Bar */}
        <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-3">
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5">
            <input
              type="url"
              value={form.sheetUrl}
              onChange={(e) => setForm({ ...form, sheetUrl: e.target.value })}
              placeholder="Dán link Google Sheet công khai (https://docs.google.com/spreadsheets/d/...)"
              className="flex-1 h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
            />
            <button
              type="button"
              disabled={importingSheet}
              onClick={handleImportSheet}
              className="h-11 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-[13px] font-bold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0"
            >
              {importingSheet ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <FileSpreadsheet className="w-4 h-4" />
              )}
              Nhập từ Google Sheet
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-slate-500">
            <span>Cấu trúc Sheet 2 cột: Cột A = Tên trường (Thương hiệu, Ngách...), Cột B = Giá trị</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                title="Tải file CSV mẫu để mở trên Google Sheets và điền nhanh"
                onClick={() => {
                  downloadGoogleSheetTemplateCsv(form);
                  onNotify('Đã tải mẫu Google Sheet (.CSV)', 'Mở tệp bằng Google Sheets, điền thông tin và bật chia sẻ công khai để nhập tự động.', 'info');
                }}
                className="text-slate-700 dark:text-slate-300 font-semibold hover:underline inline-flex items-center gap-1"
              >
                <Download className="w-3.5 h-3.5" /> Tải mẫu Sheet (.CSV)
              </button>
              <button
                type="button"
                onClick={() => setShowCsvPaste((v) => !v)}
                className="text-orange-600 dark:text-orange-400 font-semibold hover:underline"
              >
                {showCsvPaste ? 'Ẩn dán nhanh' : 'Hoặc dán bảng từ Sheet'}
              </button>
            </div>
          </div>

          {sheetError && (
            <div className="flex items-center gap-2 text-[12px] text-red-600 dark:text-red-400">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{sheetError}</span>
            </div>
          )}

          {showCsvPaste && (
            <div className="space-y-2 pt-1">
              <textarea
                rows={4}
                value={csvPasteText}
                onChange={(e) => setCsvPasteText(e.target.value)}
                placeholder={`Thương hiệu: Lumina Gift Studio\nNgách: Quà tặng cao cấp\nMục tiêu tháng: 30 bài, 10K follow\nTelegram: @lumina_founder`}
                className="w-full p-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[12px] font-mono-tabular"
              />
              <button
                type="button"
                onClick={handleParsePastedCsv}
                className="px-4 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[12px] font-bold"
              >
                Nạp dữ liệu đã dán
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Section 2: Brand Form */}
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-5 shadow-xs space-y-5"
      >
        <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
          Hồ Sơ Thương Hiệu & Kênh Phát Sóng
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Tên thương hiệu
            </label>
            <input
              type="text"
              required
              value={form.brandName}
              onChange={(e) => setForm({ ...form, brandName: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Ngách / Lĩnh vực
            </label>
            <input
              type="text"
              required
              value={form.niche}
              onChange={(e) => setForm({ ...form, niche: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Khách hàng mục tiêu
            </label>
            <input
              type="text"
              value={form.targetAudience}
              onChange={(e) => setForm({ ...form, targetAudience: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Mục tiêu tháng (VD: 30 bài, 10K follow)
            </label>
            <input
              type="text"
              value={form.monthlyGoal}
              onChange={(e) => setForm({ ...form, monthlyGoal: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Giọng văn thương hiệu
            </label>
            <div className="grid grid-cols-3 gap-2.5">
              {(['Hài hước', 'Chuyên gia', 'Gần gũi'] as BrandTone[]).map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => setForm({ ...form, tone })}
                  className={`py-2.5 px-3 rounded-xl border text-[13px] font-semibold transition-colors ${
                    form.tone === tone
                      ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                      : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {tone}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Link Facebook
            </label>
            <input
              type="text"
              value={form.facebookUrl}
              onChange={(e) => setForm({ ...form, facebookUrl: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Link Threads
            </label>
            <input
              type="text"
              value={form.threadsUrl}
              onChange={(e) => setForm({ ...form, threadsUrl: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Link Instagram
            </label>
            <input
              type="text"
              value={form.instagramUrl}
              onChange={(e) => setForm({ ...form, instagramUrl: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Telegram ID nhận thông báo Ping
            </label>
            <input
              type="text"
              value={form.telegramId}
              onChange={(e) => setForm({ ...form, telegramId: e.target.value })}
              placeholder="@username hoặc Chat ID"
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
              Email nhận báo cáo Ping
            </label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
            />
          </div>
        </div>

        {/* Section 3: Gemini AI Engine & Demo/Live Switcher (Server-side managed API key) */}
        <div className="pt-5 border-t border-slate-100 dark:border-slate-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h3 className="text-[15px] font-bold text-slate-900 dark:text-white inline-flex items-center gap-2">
                <Server className="w-4 h-4 text-orange-500" />
                Động Cơ Gemini AI & Chế Độ Chạy
              </h3>
              <p className="text-[12px] text-slate-500">
                Kết nối Gemini API bảo mật phía máy chủ (cấu hình khóa trong Settings &gt; Secrets) hoặc chạy Demo tức thì
              </p>
            </div>

            <span
              className={`text-[12px] font-semibold inline-flex items-center gap-1.5 ${
                hasServerKey ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {hasServerKey ? 'Gemini Server đã sẵn sàng' : 'Đang dùng chế độ Demo Valentine 2026'}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[13px]">
            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Chọn Model Gemini
              </label>
              <select
                value={form.model}
                onChange={(e) => setForm({ ...form, model: e.target.value as GeminiModelId })}
                className="w-full h-11 px-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950"
              >
                <option value="gemini-4-hydrogen">Gemini Flash Latest (gemini-4-hydrogen · Mặc định)</option>
                <option value="gemini-3.5-flash-lite">Gemini Flash Lite (Siêu tốc · Tiết kiệm ngân sách)</option>
              </select>
            </div>

            <div>
              <label className="block font-semibold text-slate-700 dark:text-slate-200 mb-1.5">
                Chế độ vận hành dây chuyền
              </label>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'live', label: 'Gemini AI Thật' },
                    { id: 'demo', label: 'Demo Valentine 2026' },
                  ] as { id: RunMode; label: string }[]
                ).map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setForm({ ...form, runMode: m.id })}
                    className={`h-11 px-3 rounded-xl border text-[13px] font-semibold transition-colors ${
                      form.runMode === m.id
                        ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                        : 'border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-end pt-2">
          <button
            type="submit"
            className="h-12 px-6 rounded-2xl bg-ping-gradient text-white text-[14px] font-bold inline-flex items-center gap-2 shadow-sm"
          >
            <Save className="w-4 h-4" />
            Lưu Cấu Hình
          </button>
        </div>
      </form>
    </div>
  );
};
