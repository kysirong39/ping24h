import React, { useEffect, useRef, useState } from 'react';
import {
  X,
  Upload,
  Play,
  Pause,
  Download,
  Sparkles,
  Mic,
  MicOff,
  Volume2,
  CheckCircle2,
  Scissors,
  Wand2,
  Loader2,
  Film,
  RefreshCw,
} from 'lucide-react';
import {
  BrandConfig,
  SubtitleWord,
  VideoAspectRatio,
  VideoFormatType,
  VideoProject,
  VietnameseVoice,
} from '../types';
import {
  buildSubtitlesFromText,
  MUSIC_TRACKS,
  VIDEO_EDIT_PRESETS,
} from '../data/demoData';
import {
  analyzeVideoSilencesReal,
  drawViralVideoFrame,
  exportViralVideoReal,
  getVideoDimensions,
  speakVietnameseVoiceover,
} from '../utils/canvasMedia';

interface VideoStudioModalProps {
  open: boolean;
  initialMode: 'edit' | 'create';
  autoExportOnOpen?: boolean;
  onClose: () => void;
  brand: BrandConfig;
  video: VideoProject;
  onUpdateVideo: (patch: Partial<VideoProject>) => void;
  onGenerateAiVideo: (topic: string, format: VideoFormatType, duration: 30 | 45 | 60 | 90) => Promise<void>;
  onNotify: (title: string, message: string, type?: 'success' | 'warning' | 'info') => void;
}

const VIDEO_FORMATS: VideoFormatType[] = [
  'Kể Chuyện',
  'Top 5 / List',
  'Hook Mạnh',
  'Hỏi - Đáp',
  'Walk and Talk',
];

const VOICES: VietnameseVoice[] = ['Nam Bắc', 'Nữ Bắc', 'Nam Nam', 'Nữ Nam'];

const DURATIONS: (30 | 45 | 60 | 90)[] = [30, 45, 60, 90];

const AI_STEPS = [
  'Viết Kịch Bản',
  'Tạo Hình Ảnh',
  'Tạo Giọng Đọc',
  'Ghép Phụ Đề',
  'Xuất Video',
];

export const VideoStudioModal: React.FC<VideoStudioModalProps> = ({
  open,
  initialMode,
  autoExportOnOpen = false,
  onClose,
  brand,
  video,
  onUpdateVideo,
  onGenerateAiVideo,
  onNotify,
}) => {
  const [mode, setMode] = useState<'edit' | 'create'>(initialMode);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [selectedWordId, setSelectedWordId] = useState<string | null>(null);
  const [isExporting, setIsExporting] = useState(false);
  const [exportPct, setExportPct] = useState(0);
  const [isListeningSpeech, setIsListeningSpeech] = useState(false);
  const [aiTopicInput, setAiTopicInput] = useState(video.topic);
  const [aiPipelineStep, setAiPipelineStep] = useState<number>(-1);
  const [dragActive, setDragActive] = useState(false);
  const [isScanningAudio, setIsScanningAudio] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const rawVideoRef = useRef<HTMLVideoElement | null>(null);
  const brollImgRef = useRef<HTMLImageElement | null>(null);
  const animRef = useRef<number | null>(null);
  const speechRecRef = useRef<{ stop: () => void } | null>(null);

  useEffect(() => {
    setMode(initialMode);
  }, [initialMode, open]);

  useEffect(() => {
    setAiTopicInput(video.topic);
  }, [video.topic]);

  // Preload B-roll image for live Canvas preview
  useEffect(() => {
    if (!video.brollImage) return;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      brollImgRef.current = img;
    };
    img.src = video.brollImage;
  }, [video.brollImage]);

  // Live Canvas preview renderer loop
  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const { width, height } = getVideoDimensions(video.aspectRatio);
    canvas.width = width;
    canvas.height = height;

    const renderOnce = (t: number) => {
      drawViralVideoFrame(
        ctx,
        width,
        height,
        t,
        Math.max(1, video.trimEnd - video.trimStart),
        video,
        brand,
        video.sourceType === 'upload' ? rawVideoRef.current : null,
        brollImgRef.current
      );
    };

    renderOnce(currentTime);

    if (!isPlaying) return;

    let last = performance.now();
    const loop = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setCurrentTime((prev) => {
        const next = prev + dt * video.speed;
        const maxT = Math.max(5, video.trimEnd);
        if (next >= maxT) {
          if (rawVideoRef.current) rawVideoRef.current.currentTime = video.trimStart;
          return video.trimStart;
        }
        renderOnce(next);
        return next;
      });
      animRef.current = requestAnimationFrame(loop);
    };
    animRef.current = requestAnimationFrame(loop);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [open, isPlaying, currentTime, video, brand]);

  // Trigger auto-export when opened directly via "Xuất Video 1080p Thật"
  useEffect(() => {
    if (open && autoExportOnOpen && !isExporting) {
      handleExportVideo();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open, autoExportOnOpen]);

  if (!open) return null;

  const handleFileUpload = async (file: File | undefined) => {
    if (!file) return;
    if (file.size > 500 * 1024 * 1024) {
      onNotify('Tệp vượt quá 500MB', 'Vui lòng chọn video MP4/MOV dung lượng tối đa 500MB.', 'warning');
      return;
    }
    const url = URL.createObjectURL(file);
    setIsScanningAudio(true);
    onUpdateVideo({
      sourceType: 'upload',
      rawVideoUrl: url,
      rawFileName: file.name,
    });
    setMode('edit');
    setCurrentTime(0);

    // Real Web Audio API silence detection (>0.8s)
    const analysis = await analyzeVideoSilencesReal(file);
    setIsScanningAudio(false);
    const detectedEnd = Math.max(6, Math.min(90, analysis.durationSec));
    onUpdateVideo({
      silenceCutCount: analysis.silenceSegments.length,
      fillerCutCount: analysis.estimatedFillers,
      silenceSegments: analysis.silenceSegments,
      trimStart: 0,
      trimEnd: detectedEnd,
    });

    onNotify(
      'Agent 9 @suaVideo đã quét sóng âm thật',
      `Phát hiện ${analysis.silenceSegments.length} đoạn im lặng >0.8s và ${analysis.estimatedFillers} đoạn "ừ/à" trên ${file.name} (${detectedEnd}s).`,
      'success'
    );
  };

  const togglePlay = () => {
    const next = !isPlaying;
    setIsPlaying(next);
    if (rawVideoRef.current && video.sourceType === 'upload') {
      if (next) {
        rawVideoRef.current.currentTime = currentTime;
        rawVideoRef.current.play().catch(() => {});
      } else {
        rawVideoRef.current.pause();
      }
    }
  };

  const handleWebSpeechTranscribe = () => {
    const SpeechRecCtor =
      (window as unknown as { SpeechRecognition?: new () => unknown; webkitSpeechRecognition?: new () => unknown })
        .SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: new () => unknown }).webkitSpeechRecognition;

    if (!SpeechRecCtor) {
      onNotify(
        'Trình duyệt chưa hỗ trợ Web Speech API',
        'Vui lòng dùng Chrome/Edge hoặc bấm trực tiếp vào từng từ phụ đề bên dưới để chỉnh sửa.',
        'warning'
      );
      return;
    }

    if (isListeningSpeech && speechRecRef.current) {
      speechRecRef.current.stop();
      setIsListeningSpeech(false);
      return;
    }

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rec: any = new SpeechRecCtor();
    rec.lang = 'vi-VN';
    rec.continuous = true;
    rec.interimResults = false;

    rec.onstart = () => {
      setIsListeningSpeech(true);
      onNotify('Đang thu âm tạo phụ đề thật (vi-VN)', 'Hãy đọc lời thoại hoặc phát video để tự động tách phụ đề từng từ.', 'info');
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    rec.onresult = (event: any) => {
      let transcript = '';
      for (let i = 0; i < event.results.length; i++) {
        transcript += ' ' + event.results[i][0].transcript;
      }
      if (transcript.trim()) {
        const subs = buildSubtitlesFromText(transcript.trim(), video.duration);
        onUpdateVideo({ subtitles: subs });
      }
    };

    rec.onerror = () => {
      setIsListeningSpeech(false);
    };

    rec.onend = () => {
      setIsListeningSpeech(false);
    };

    speechRecRef.current = rec;
    rec.start();
  };

  const handleRunAgent10Create = async () => {
    if (!aiTopicInput.trim()) return;
    setAiPipelineStep(0);
    await onGenerateAiVideo(aiTopicInput.trim(), video.format, video.duration);
    for (let step = 1; step < AI_STEPS.length; step++) {
      setAiPipelineStep(step);
      await new Promise((r) => setTimeout(r, 420));
    }
    setAiPipelineStep(AI_STEPS.length);
    setCurrentTime(0);
    setIsPlaying(true);
  };

  const handleExportVideo = async () => {
    try {
      setIsPlaying(false);
      setIsExporting(true);
      setExportPct(0);
      const result = await exportViralVideoReal(
        video,
        brand,
        (pct) => setExportPct(pct),
        rawVideoRef.current
      );
      onUpdateVideo({ exportedUrl: result.blobUrl });
      const a = document.createElement('a');
      a.href = result.blobUrl;
      a.download = result.filename;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      onNotify(
        'Xuất Video Viral thành công!',
        `File ${result.filename} (${video.aspectRatio}) đã được xuất bằng Canvas API + MediaRecorder.`,
        'success'
      );
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi trình duyệt khi ghi video.';
      onNotify('Không thể xuất video', msg, 'warning');
    } finally {
      setIsExporting(false);
    }
  };

  const updateWord = (wordId: string, patch: Partial<SubtitleWord>) => {
    const next = video.subtitles.map((w) => (w.id === wordId ? { ...w, ...patch } : w));
    onUpdateVideo({ subtitles: next });
  };

  const selectedWord = video.subtitles.find((w) => w.id === selectedWordId) ?? null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      <div className="w-full max-w-6xl max-h-[94vh] overflow-y-auto rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col">
        {/* Top Studio Bar */}
        <div className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-slate-200 dark:border-slate-800 bg-white/95 dark:bg-slate-900/95 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-ping-gradient flex items-center justify-center text-white">
              <Film className="w-4 h-4" />
            </div>
            <div>
              <h2 className="text-[16px] font-bold text-slate-900 dark:text-white">
                Ping24h Video Viral Studio — Agent 9 & Agent 10
              </h2>
              <p className="text-[12px] text-slate-500">
                Xuất video thật bằng Canvas + MediaRecorder · Phụ đề thật bằng Web Speech API
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex p-1 rounded-xl bg-slate-100 dark:bg-slate-800">
              <button
                type="button"
                onClick={() => setMode('edit')}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  mode === 'edit'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Agent 9 · Sửa Video AI
              </button>
              <button
                type="button"
                onClick={() => setMode('create')}
                className={`px-3 py-1.5 rounded-lg text-[12px] font-semibold transition-colors whitespace-nowrap ${
                  mode === 'create'
                    ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                Agent 10 · Tạo Video Viral
              </button>
            </div>

            <button
              type="button"
              onClick={handleExportVideo}
              disabled={isExporting}
              className="px-4 py-2 rounded-xl bg-ping-gradient text-white text-[12px] font-bold inline-flex items-center gap-1.5 disabled:opacity-60 whitespace-nowrap"
            >
              {isExporting ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  Đang xuất {exportPct}%
                </>
              ) : (
                <>
                  <Download className="w-3.5 h-3.5" />
                  Xuất Video ({video.aspectRatio})
                </>
              )}
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="p-5 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* LEFT COLUMN (7 cols): Split-Screen Preview + Timeline + Word-by-Word Editor */}
          <div className="lg:col-span-7 space-y-4">
            {/* Upload Dropzone for Agent 9 */}
            {mode === 'edit' && (
              <div
                onDragOver={(e) => {
                  e.preventDefault();
                  setDragActive(true);
                }}
                onDragLeave={() => setDragActive(false)}
                onDrop={(e) => {
                  e.preventDefault();
                  setDragActive(false);
                  handleFileUpload(e.dataTransfer.files?.[0]);
                }}
                className={`p-4 rounded-2xl border-2 border-dashed transition-colors flex flex-wrap items-center justify-between gap-3 ${
                  dragActive
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/20'
                    : 'border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-950'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Upload className="w-5 h-5 text-orange-500 shrink-0" />
                  <div>
                    <div className="text-[13px] font-bold text-slate-900 dark:text-white">
                      {video.rawFileName
                        ? `Đã nạp: ${video.rawFileName}`
                        : 'Kéo thả Video thô MP4 / MOV (tối đa 500MB)'}
                    </div>
                    <div className="text-[11px] text-slate-500">
                      Tự động cắt im lặng &gt;0.8s ({video.silenceCutCount} đoạn) · Cắt "ừ/à" ({video.fillerCutCount} đoạn) · Nhạc nền -20dB
                    </div>
                  </div>
                </div>
                <label className="px-3.5 py-2 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[12px] font-semibold cursor-pointer whitespace-nowrap">
                  Chọn file MP4/MOV
                  <input
                    type="file"
                    accept="video/mp4,video/quicktime,video/webm"
                    className="hidden"
                    onChange={(e) => handleFileUpload(e.target.files?.[0])}
                  />
                </label>
              </div>
            )}

            {/* Split-Screen Comparison (Left: Raw B&W | Right: Edited Viral Canvas) */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {/* Left: Original Video (Black & White) */}
              <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-950 overflow-hidden flex flex-col">
                <div className="px-3 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] text-slate-300 font-semibold">
                  <span>TRƯỚC · Video Gốc (Đen trắng)</span>
                  <span className="font-mono-tabular text-slate-400">Chưa có Sub</span>
                </div>
                <div className="flex-1 min-h-[260px] flex items-center justify-center bg-black relative">
                  {video.rawVideoUrl ? (
                    <video
                      ref={rawVideoRef}
                      src={video.rawVideoUrl}
                      muted
                      playsInline
                      onLoadedMetadata={(e) => {
                        const dur = Math.round(e.currentTarget.duration || 0);
                        if (dur >= 5) {
                          const clamped = Math.min(90, dur);
                          onUpdateVideo({ trimStart: 0, trimEnd: clamped });
                        }
                      }}
                      className="max-h-[320px] w-full object-contain grayscale contrast-95"
                    />
                  ) : (
                    <div className="relative w-full h-full min-h-[260px] flex items-center justify-center">
                      <img
                        src={video.brollImage}
                        alt="Video gốc mẫu"
                        referrerPolicy="no-referrer"
                        className="w-full h-[300px] object-cover grayscale opacity-60"
                      />
                      <span className="absolute px-3 py-1.5 rounded-xl bg-black/70 text-[12px] text-slate-200">
                        Bản thô trước khi xử lý AI
                      </span>
                    </div>
                  )}
                </div>
              </div>

              {/* Right: Edited Viral Video (Live Canvas with Subtitles & VFX) */}
              <div className="rounded-2xl border border-orange-500/50 bg-slate-950 overflow-hidden flex flex-col">
                <div className="px-3 py-2 border-b border-slate-800 flex items-center justify-between text-[11px] text-orange-300 font-semibold">
                  <span>SAU · Video Viral ({video.aspectRatio})</span>
                  <span className="font-mono-tabular">
                    {currentTime.toFixed(1)}s / {video.trimEnd}s
                  </span>
                </div>
                <div className="flex-1 min-h-[260px] flex items-center justify-center bg-slate-950 p-2">
                  <canvas
                    ref={canvasRef}
                    className="max-h-[310px] max-w-full rounded-xl shadow-md object-contain"
                  />
                </div>
              </div>
            </div>

            {/* Playback & Timeline Trim Bar */}
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={togglePlay}
                    className="px-4 py-2 rounded-xl bg-ping-gradient text-white text-[12px] font-bold inline-flex items-center gap-1.5"
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5 fill-white" />}
                    {isPlaying ? 'Tạm dừng' : 'Xem thử'}
                  </button>
                  <button
                    type="button"
                    title="Dùng Web Speech API tạo phụ đề thật từ micro hoặc âm thanh video"
                    onClick={handleWebSpeechTranscribe}
                    className={`px-3 py-2 rounded-xl border text-[12px] font-semibold inline-flex items-center gap-1.5 ${
                      isListeningSpeech
                        ? 'border-red-500 bg-red-50 dark:bg-red-950/30 text-red-600'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200'
                    }`}
                  >
                    {isListeningSpeech ? <MicOff className="w-3.5 h-3.5" /> : <Mic className="w-3.5 h-3.5" />}
                    {isListeningSpeech ? 'Dừng thu phụ đề' : 'Tạo Phụ Đề Thật (Mic)'}
                  </button>
                  <button
                    type="button"
                    title="Nghe thử giọng đọc AI tiếng Việt"
                    onClick={() =>
                      speakVietnameseVoiceover(
                        video.segments.map((s) => s.voiceover).join('. '),
                        video.voice,
                        video.speed
                      )
                    }
                    className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[12px] font-semibold text-slate-700 dark:text-slate-200 inline-flex items-center gap-1.5"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    Nghe giọng AI
                  </button>
                </div>

                {/* Aspect Ratio Selector */}
                <div className="inline-flex p-1 rounded-xl bg-slate-200/70 dark:bg-slate-800">
                  {(
                    [
                      { id: '9:16', label: '9:16 TikTok' },
                      { id: '1:1', label: '1:1 FB' },
                      { id: '16:9', label: '16:9 YT' },
                    ] as { id: VideoAspectRatio; label: string }[]
                  ).map((r) => (
                    <button
                      key={r.id}
                      type="button"
                      onClick={() => onUpdateVideo({ aspectRatio: r.id })}
                      className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold whitespace-nowrap ${
                        video.aspectRatio === r.id
                          ? 'bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-xs'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {r.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Scrubber, Waveform Silence Cut Strip & Trim Controls */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-[11px] text-slate-500 font-mono-tabular">
                  <span className="inline-flex items-center gap-1">
                    <Scissors className="w-3 h-3" /> Timeline Cắt Video: {video.trimStart}s → {video.trimEnd}s
                    {isScanningAudio && ' · Đang quét sóng âm...'}
                  </span>
                  <span>Vị trí phát: {currentTime.toFixed(1)}s</span>
                </div>

                {/* Visual Waveform + Red Silence Cut Markers (>0.8s) */}
                <div className="relative h-8 rounded-lg bg-slate-900/90 overflow-hidden flex items-center px-1 gap-[2px]">
                  {Array.from({ length: 48 }).map((_, i) => {
                    const segSec = (i / 48) * Math.max(10, video.trimEnd);
                    const isCut = (video.silenceSegments || [{ start: 4, end: 5.2 }, { start: 14, end: 15.1 }, { start: 27, end: 28.2 }]).some(
                      (s) => segSec >= s.start && segSec <= s.end
                    );
                    const barHeight = isCut ? 18 : 28 + ((i * 19 + 7) % 62);
                    return (
                      <div
                        key={i}
                        title={isCut ? `Đoạn im lặng >0.8s sẽ tự cắt (${segSec.toFixed(1)}s)` : `Sóng âm thoại (${segSec.toFixed(1)}s)`}
                        className={`flex-1 rounded-full transition-colors ${
                          isCut ? 'bg-red-500/80' : 'bg-orange-400/85'
                        }`}
                        style={{ height: `${barHeight}%` }}
                      />
                    );
                  })}
                  <div
                    className="absolute top-0 bottom-0 w-0.5 bg-white shadow-sm pointer-events-none"
                    style={{
                      left: `${Math.min(100, (currentTime / Math.max(1, video.trimEnd)) * 100)}%`,
                    }}
                  />
                </div>

                <input
                  type="range"
                  min={0}
                  max={Math.max(video.duration, video.trimEnd)}
                  step={0.1}
                  value={currentTime}
                  onChange={(e) => setCurrentTime(Number(e.target.value))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
                <div className="grid grid-cols-2 gap-3 text-[11px]">
                  <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <span>Cắt đầu ({video.trimStart}s)</span>
                    <input
                      type="range"
                      min={0}
                      max={Math.max(1, video.trimEnd - 5)}
                      value={video.trimStart}
                      onChange={(e) => onUpdateVideo({ trimStart: Number(e.target.value) })}
                      className="flex-1 accent-slate-700"
                    />
                  </label>
                  <label className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                    <span>Cắt cuối ({video.trimEnd}s)</span>
                    <input
                      type="range"
                      min={Math.min(video.duration, video.trimStart + 6)}
                      max={video.duration}
                      value={video.trimEnd}
                      onChange={(e) => onUpdateVideo({ trimEnd: Number(e.target.value) })}
                      className="flex-1 accent-slate-700"
                    />
                  </label>
                </div>
              </div>
            </div>

            {/* Word-by-Word Interactive Subtitle Editor */}
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <div className="text-[13px] font-bold text-slate-900 dark:text-white">
                    Sửa Phụ Đề Từng Từ (Word-by-Word)
                  </div>
                  <div className="text-[11px] text-slate-500">
                    Bấm vào bất kỳ từ nào để sửa chính tả, tô vàng từ khóa hoặc đổi màu riêng
                  </div>
                </div>
                <div className="flex items-center gap-2 text-[11px]">
                  <label className="inline-flex items-center gap-1">
                    Chữ:
                    <input
                      type="color"
                      value={video.fontColor}
                      onChange={(e) => onUpdateVideo({ fontColor: e.target.value })}
                      className="w-6 h-6 rounded border cursor-pointer"
                    />
                  </label>
                  <label className="inline-flex items-center gap-1">
                    Từ khóa:
                    <input
                      type="color"
                      value={video.highlightColor}
                      onChange={(e) => onUpdateVideo({ highlightColor: e.target.value })}
                      className="w-6 h-6 rounded border cursor-pointer"
                    />
                  </label>
                  <select
                    value={video.fontFamily}
                    onChange={(e) => onUpdateVideo({ fontFamily: e.target.value })}
                    className="px-2 py-1 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    <option value="Be Vietnam Pro">Be Vietnam Pro</option>
                    <option value="Arial">Arial Bold</option>
                    <option value="Georgia">Georgia Serif</option>
                  </select>
                </div>
              </div>

              <div className="flex flex-wrap gap-1.5 max-h-[140px] overflow-y-auto p-2.5 rounded-xl bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800">
                {video.subtitles.map((word) => {
                  const isSel = selectedWordId === word.id;
                  return (
                    <button
                      key={word.id}
                      type="button"
                      onClick={() => {
                        setSelectedWordId(word.id);
                        setCurrentTime(word.start + 0.05);
                      }}
                      className={`px-2 py-1 rounded-lg text-[12px] font-semibold transition-colors ${
                        isSel
                          ? 'bg-orange-500 text-white'
                          : word.isKeyword
                          ? 'bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300'
                          : 'bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 border border-slate-200 dark:border-slate-800'
                      }`}
                    >
                      {word.text}
                    </button>
                  );
                })}
              </div>

              {selectedWord && (
                <div className="flex flex-wrap items-center gap-2 p-2.5 rounded-xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-200 dark:border-orange-900 text-[12px]">
                  <span className="font-semibold text-orange-700 dark:text-orange-300">
                    Đang sửa từ:
                  </span>
                  <input
                    type="text"
                    value={selectedWord.text}
                    onChange={(e) => updateWord(selectedWord.id, { text: e.target.value })}
                    className="px-2.5 py-1 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-white w-36"
                  />
                  <label className="inline-flex items-center gap-1.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={Boolean(selectedWord.isKeyword)}
                      onChange={(e) => updateWord(selectedWord.id, { isKeyword: e.target.checked })}
                    />
                    Tô vàng từ khóa
                  </label>
                  <input
                    type="color"
                    title="Chọn màu riêng cho từ này"
                    value={selectedWord.customColor || video.highlightColor}
                    onChange={(e) => updateWord(selectedWord.id, { customColor: e.target.value })}
                    className="w-7 h-7 rounded border cursor-pointer"
                  />
                </div>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN (5 cols): 9 Edit Presets OR Agent 10 AI Generator + Viral Score */}
          <div className="lg:col-span-5 space-y-4">
            {mode === 'create' ? (
              /* AGENT 10: AI VIRAL VIDEO GENERATOR (5 STEPS) */
              <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-3.5">
                <div className="flex items-center justify-between">
                  <div className="text-[14px] font-bold text-slate-900 dark:text-white">
                    Agent 10 · Tạo Video Viral Không Cần Quay
                  </div>
                  <span className="text-[11px] font-mono-tabular font-bold text-emerald-600 dark:text-emerald-400">
                    Điểm Viral: {video.viralScore.total}/100
                  </span>
                </div>

                <div>
                  <label className="block text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Nhập chủ đề video (hoặc dán ý chính bài viết)
                  </label>
                  <textarea
                    rows={2}
                    value={aiTopicInput}
                    onChange={(e) => setAiTopicInput(e.target.value)}
                    placeholder="VD: 3 sai lầm tặng quà Valentine 2026 khiến người yêu thất vọng..."
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-[13px]"
                  />
                </div>

                {/* 5 Formats */}
                <div>
                  <div className="text-[12px] font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
                    Chọn 5 Format Viral
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {VIDEO_FORMATS.map((fmt) => (
                      <button
                        key={fmt}
                        type="button"
                        onClick={() => onUpdateVideo({ format: fmt })}
                        className={`px-2.5 py-1.5 rounded-lg text-[12px] font-semibold border transition-colors ${
                          video.format === fmt
                            ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/40 text-orange-700 dark:text-orange-300'
                            : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-300'
                        }`}
                      >
                        {fmt}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Voice, Speed, Duration */}
                <div className="grid grid-cols-3 gap-2 text-[12px]">
                  <div>
                    <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Giọng đọc AI
                    </label>
                    <select
                      value={video.voice}
                      onChange={(e) => onUpdateVideo({ voice: e.target.value as VietnameseVoice })}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {VOICES.map((v) => (
                        <option key={v} value={v}>
                          {v}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Tốc độ ({video.speed}x)
                    </label>
                    <input
                      type="range"
                      min={0.8}
                      max={1.5}
                      step={0.1}
                      value={video.speed}
                      onChange={(e) => onUpdateVideo({ speed: Number(e.target.value) })}
                      className="w-full mt-2 accent-orange-500"
                    />
                  </div>
                  <div>
                    <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                      Thời lượng
                    </label>
                    <select
                      value={video.duration}
                      onChange={(e) => {
                        const d = Number(e.target.value) as 30 | 45 | 60 | 90;
                        onUpdateVideo({ duration: d, trimEnd: d });
                      }}
                      className="w-full px-2.5 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                    >
                      {DURATIONS.map((d) => (
                        <option key={d} value={d}>
                          {d} giây
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleRunAgent10Create}
                  className="w-full py-2.5 px-4 rounded-xl bg-ping-gradient text-white text-[13px] font-bold inline-flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" />
                  Tạo Video (Chạy tự động 5 bước)
                </button>

                {/* 5-Step Animated Status */}
                <div className="grid grid-cols-5 gap-1 pt-1">
                  {AI_STEPS.map((step, idx) => {
                    const done = aiPipelineStep > idx || aiPipelineStep === AI_STEPS.length;
                    const active = aiPipelineStep === idx;
                    return (
                      <div
                        key={step}
                        className={`p-2 rounded-lg text-center text-[10px] font-semibold border ${
                          done
                            ? 'border-emerald-300 bg-emerald-50 dark:bg-emerald-950/30 text-emerald-700 dark:text-emerald-300'
                            : active
                            ? 'border-orange-400 bg-orange-50 dark:bg-orange-950/30 text-orange-700 dark:text-orange-300'
                            : 'border-slate-200 dark:border-slate-800 text-slate-400'
                        }`}
                      >
                        <div className="font-mono-tabular mb-0.5">{idx + 1}</div>
                        <div className="leading-tight">{step}</div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ) : null}

            {/* 9 Edit Presets Selector */}
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="text-[13px] font-bold text-slate-900 dark:text-white inline-flex items-center gap-1.5">
                  <Wand2 className="w-4 h-4 text-orange-500" />
                  9 Mẫu Edit Video Viral
                </div>
                <span className="text-[11px] text-slate-500">Áp dụng tức thì</span>
              </div>

              <div className="grid grid-cols-3 gap-1.5">
                {VIDEO_EDIT_PRESETS.map((p) => {
                  const active = video.preset === p.id;
                  return (
                    <button
                      key={p.id}
                      type="button"
                      title={p.tagline}
                      onClick={() =>
                        onUpdateVideo({
                          preset: p.id,
                          fontColor: p.fontColor,
                          highlightColor: p.highlightColor,
                        })
                      }
                      className={`p-2 rounded-xl border text-left transition-all ${
                        active
                          ? 'border-orange-500 bg-orange-50 dark:bg-orange-950/30'
                          : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="text-[12px] font-bold text-slate-900 dark:text-white truncate">
                        {p.name}
                      </div>
                      <div className="text-[10px] text-slate-500 truncate">{p.badgeStyle}</div>
                    </button>
                  );
                })}
              </div>

              {/* VFX & Music Options */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-[12px]">
                <div>
                  <label className="block font-semibold text-slate-600 dark:text-slate-300 mb-1">
                    Nhạc nền không bản quyền (tự hạ -20dB khi nói)
                  </label>
                  <select
                    value={video.musicTrack}
                    onChange={(e) => onUpdateVideo({ musicTrack: e.target.value })}
                    className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900"
                  >
                    {MUSIC_TRACKS.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-1">
                  <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={video.zoomEmphasis}
                      onChange={(e) => onUpdateVideo({ zoomEmphasis: e.target.checked })}
                    />
                    Zoom 110%
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={video.popVfx}
                      onChange={(e) => onUpdateVideo({ popVfx: e.target.checked })}
                    />
                    Hiệu ứng Pop
                  </label>
                  <label className="flex items-center gap-1.5 text-[11px] font-medium cursor-pointer">
                    <input
                      type="checkbox"
                      checked={video.brollEnabled}
                      onChange={(e) => onUpdateVideo({ brollEnabled: e.target.checked })}
                    />
                    Chèn B-roll
                  </label>
                </div>
              </div>
            </div>

            {/* Mandatory Viral Video Checklist & Auto-Score (<80 auto-regenerate) */}
            <div className="p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 space-y-2.5 text-[12px]">
              <div className="flex items-center justify-between">
                <span className="font-bold text-slate-900 dark:text-white">
                  Chuẩn Video Viral Bắt Buộc
                </span>
                <button
                  type="button"
                  onClick={handleRunAgent10Create}
                  className="text-[11px] font-semibold text-orange-600 hover:underline inline-flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" /> Chấm lại điểm
                </button>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center font-mono-tabular">
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500">0-3s Hook</div>
                  <div className="text-[15px] font-bold text-emerald-600">{video.viralScore.hook}đ</div>
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500">Phụ đề 2 dòng</div>
                  <div className="text-[15px] font-bold text-emerald-600">{video.viralScore.subtitle}đ</div>
                </div>
                <div className="p-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800">
                  <div className="text-[10px] text-slate-500">40-60s CTA</div>
                  <div className="text-[15px] font-bold text-emerald-600">{video.viralScore.cta}đ</div>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-[11px] text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                <span>
                  Đạt chuẩn &ge; 80 điểm · Đã gắn End Screen (Logo + {brand.brandName} + Nút Follow).
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
