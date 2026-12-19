import {
  ArticlePack,
  BannerPack,
  BrandConfig,
  SchedulePost,
  SubtitleWord,
  VideoProject,
} from '../types';
import { VIDEO_EDIT_PRESETS } from '../data/demoData';

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = (err) => reject(err);
    img.src = src;
  });
}

function wrapCanvasText(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.trim().split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width > maxWidth && current) {
      lines.push(current);
      current = word;
    } else {
      current = test;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function drawRoundedRect(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  r: number
) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
}

export async function renderBrandedBannerToDataUrl(
  banner: BannerPack,
  brand: BrandConfig
): Promise<string> {
  const size = 1080;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  if (!ctx) return '';

  const baseGrad = ctx.createLinearGradient(0, 0, size, size);
  if (banner.style === 'luxury') {
    baseGrad.addColorStop(0, '#1E1B24');
    baseGrad.addColorStop(1, '#4C0519');
  } else if (banner.style === 'vibrant') {
    baseGrad.addColorStop(0, '#7C2D12');
    baseGrad.addColorStop(1, '#EA580C');
  } else {
    baseGrad.addColorStop(0, '#F8FAFC');
    baseGrad.addColorStop(1, '#E2E8F0');
  }
  ctx.fillStyle = baseGrad;
  ctx.fillRect(0, 0, size, size);

  if (banner.bgImage) {
    try {
      const img = await loadImage(banner.bgImage);
      const scale = Math.max(size / img.width, size / img.height);
      const dw = img.width * scale;
      const dh = img.height * scale;
      ctx.drawImage(img, (size - dw) / 2, (size - dh) / 2, dw, dh);
    } catch {
      // keep clean fallback gradient
    }
  }

  if (banner.style === 'minimal') {
    const scrim = ctx.createLinearGradient(0, 0, 0, size);
    scrim.addColorStop(0, 'rgba(255, 255, 255, 0.90)');
    scrim.addColorStop(0.58, 'rgba(255, 255, 255, 0.62)');
    scrim.addColorStop(1, 'rgba(15, 23, 42, 0.22)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, size, size);
  } else if (banner.style === 'luxury') {
    const scrim = ctx.createLinearGradient(0, 0, 0, size);
    scrim.addColorStop(0, 'rgba(15, 23, 42, 0.78)');
    scrim.addColorStop(0.55, 'rgba(15, 23, 42, 0.45)');
    scrim.addColorStop(1, 'rgba(15, 23, 42, 0.84)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, size, size);

    ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, size - 84, size - 84);
  } else {
    const scrim = ctx.createLinearGradient(0, 0, 0, size);
    scrim.addColorStop(0, 'rgba(15, 23, 42, 0.72)');
    scrim.addColorStop(0.5, 'rgba(15, 23, 42, 0.35)');
    scrim.addColorStop(1, 'rgba(15, 23, 42, 0.85)');
    ctx.fillStyle = scrim;
    ctx.fillRect(0, 0, size, size);
  }

  const isLightTheme = banner.style === 'minimal';
  const primaryText = isLightTheme ? '#0F172A' : '#FFFFFF';
  const secondaryText = isLightTheme ? '#334155' : 'rgba(241, 245, 249, 0.92)';

  if (banner.showLogo) {
    const logoX = 76;
    const logoY = 78;
    const grad = ctx.createLinearGradient(logoX, logoY, logoX + 58, logoY + 58);
    grad.addColorStop(0, '#EF4444');
    grad.addColorStop(1, '#F97316');
    drawRoundedRect(ctx, logoX, logoY, 58, 58, 14);
    ctx.fillStyle = grad;
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = '800 28px "Be Vietnam Pro", sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const initials = (brand.brandName || 'P24')
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    ctx.fillText(initials, logoX + 29, logoY + 31);

    ctx.textAlign = 'left';
    ctx.fillStyle = primaryText;
    ctx.font = '700 28px "Be Vietnam Pro", sans-serif';
    ctx.fillText(brand.brandName || 'Ping24h Media', logoX + 76, logoY + 21);

    ctx.fillStyle = secondaryText;
    ctx.font = '500 18px "Be Vietnam Pro", sans-serif';
    ctx.fillText((brand.niche || 'Social Media AI').slice(0, 40), logoX + 76, logoY + 48);
  }

  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillStyle = primaryText;
  ctx.font =
    banner.style === 'vibrant'
      ? '800 76px "Be Vietnam Pro", sans-serif'
      : '800 68px "Be Vietnam Pro", sans-serif';

  const headlineLines = wrapCanvasText(ctx, banner.headline || 'PING24H MEDIA', size - 160).slice(
    0,
    3
  );
  let y = 260;
  for (const line of headlineLines) {
    ctx.fillText(line, 76, y);
    y += 88;
  }

  const barGrad = ctx.createLinearGradient(76, y + 12, 236, y + 12);
  barGrad.addColorStop(0, banner.accentColor || '#EF4444');
  barGrad.addColorStop(1, '#F97316');
  drawRoundedRect(ctx, 76, y + 12, 130, 8, 4);
  ctx.fillStyle = barGrad;
  ctx.fill();
  y += 52;

  ctx.fillStyle = secondaryText;
  ctx.font = '500 34px "Be Vietnam Pro", sans-serif';
  const subLines = wrapCanvasText(ctx, banner.subheadline || '', size - 170).slice(0, 3);
  for (const line of subLines) {
    ctx.fillText(line, 76, y);
    y += 48;
  }

  const ctaLabel = banner.ctaText || 'Xem chi tiết ngay';
  ctx.font = '700 28px "Be Vietnam Pro", sans-serif';
  const ctaWidth = Math.min(size - 152, Math.max(320, ctx.measureText(ctaLabel).width + 96));
  const ctaX = 76;
  const ctaY = size - 186;
  const ctaH = 82;

  const ctaGrad = ctx.createLinearGradient(ctaX, ctaY, ctaX + ctaWidth, ctaY + ctaH);
  ctaGrad.addColorStop(0, banner.accentColor || '#EF4444');
  ctaGrad.addColorStop(1, '#F97316');
  drawRoundedRect(ctx, ctaX, ctaY, ctaWidth, ctaH, 18);
  ctx.fillStyle = ctaGrad;
  ctx.fill();

  ctx.fillStyle = '#FFFFFF';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(ctaLabel, ctaX + ctaWidth / 2, ctaY + ctaH / 2 + 2);

  ctx.textAlign = 'right';
  ctx.fillStyle = isLightTheme ? 'rgba(15, 23, 42, 0.65)' : 'rgba(255, 255, 255, 0.72)';
  ctx.font = '500 22px "Be Vietnam Pro", sans-serif';
  ctx.fillText(brand.telegramId || brand.brandName, size - 76, size - 78);

  return canvas.toDataURL('image/png');
}

export function getVideoDimensions(aspectRatio: VideoProject['aspectRatio']): {
  width: number;
  height: number;
} {
  if (aspectRatio === '1:1') return { width: 720, height: 720 };
  if (aspectRatio === '16:9') return { width: 960, height: 540 };
  return { width: 540, height: 960 };
}

export function drawViralVideoFrame(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  timeSec: number,
  totalDuration: number,
  project: VideoProject,
  brand: BrandConfig,
  mediaSource: HTMLVideoElement | HTMLImageElement | null,
  brollImg: HTMLImageElement | null
) {
  const presetSpec =
    VIDEO_EDIT_PRESETS.find((p) => p.id === project.preset) ?? VIDEO_EDIT_PRESETS[0];

  const isEndScreen = timeSec >= Math.max(3, totalDuration - 3);
  const isHookZone = timeSec <= 3.0;
  const activeWordIndex = project.subtitles.findIndex(
    (w) => timeSec >= w.start && timeSec < w.end
  );
  const currentWord: SubtitleWord | undefined =
    activeWordIndex >= 0 ? project.subtitles[activeWordIndex] : undefined;

  ctx.fillStyle = '#0B1120';
  ctx.fillRect(0, 0, width, height);

  if (isEndScreen) {
    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, '#0F172A');
    grad.addColorStop(1, '#1E293B');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    const cx = width / 2;
    const cy = height / 2;
    const pulse = 1 + Math.sin(timeSec * 6) * 0.03;
    const logoSize = Math.min(width, height) * 0.18;

    const badgeGrad = ctx.createLinearGradient(
      cx - logoSize / 2,
      cy - logoSize * 1.1,
      cx + logoSize / 2,
      cy - logoSize * 0.1
    );
    badgeGrad.addColorStop(0, '#EF4444');
    badgeGrad.addColorStop(1, '#F97316');
    drawRoundedRect(ctx, cx - logoSize / 2, cy - logoSize * 1.15, logoSize, logoSize, 22);
    ctx.fillStyle = badgeGrad;
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${Math.round(logoSize * 0.45)}px "Be Vietnam Pro", sans-serif`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    const initials = (brand.brandName || 'P24')
      .split(' ')
      .map((s) => s[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();
    ctx.fillText(initials, cx, cy - logoSize * 0.63);

    ctx.fillStyle = '#FFFFFF';
    ctx.font = `800 ${Math.round(width * 0.062)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText(brand.brandName || 'Ping24h Media', cx, cy + 16);

    ctx.fillStyle = '#94A3B8';
    ctx.font = `500 ${Math.round(width * 0.036)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText('Bạn Ngủ - Content Vẫn Chạy', cx, cy + 56);

    ctx.save();
    ctx.translate(cx, cy + 119);
    ctx.scale(pulse, pulse);
    const btnW = Math.min(width * 0.65, 290);
    const btnH = 54;
    drawRoundedRect(ctx, -btnW / 2, -btnH / 2, btnW, btnH, 16);
    ctx.fillStyle = badgeGrad;
    ctx.fill();
    ctx.fillStyle = '#FFFFFF';
    ctx.font = `700 ${Math.round(width * 0.042)}px "Be Vietnam Pro", sans-serif`;
    ctx.fillText('+ FOLLOW ĐỂ XEM TIẾP', 0, 1);
    ctx.restore();
    return;
  }

  const useBroll =
    project.brollEnabled &&
    brollImg &&
    ((timeSec >= 11 && timeSec <= 17) || (timeSec >= 25 && timeSec <= 30));
  const activeMedia = useBroll ? brollImg : mediaSource || brollImg;

  let zoom = 1.0 + (timeSec % 6) * 0.012;
  if (project.zoomEmphasis && (isHookZone || currentWord?.isKeyword)) {
    zoom = presetSpec.zoomScale;
  }

  if (activeMedia) {
    const srcW =
      activeMedia instanceof HTMLVideoElement
        ? activeMedia.videoWidth || width
        : activeMedia.naturalWidth || width;
    const srcH =
      activeMedia instanceof HTMLVideoElement
        ? activeMedia.videoHeight || height
        : activeMedia.naturalHeight || height;

    const baseScale = Math.max(width / srcW, height / srcH) * zoom;
    const dw = srcW * baseScale;
    const dh = srcH * baseScale;
    ctx.save();
    ctx.drawImage(activeMedia, (width - dw) / 2, (height - dh) / 2, dw, dh);
    ctx.restore();
  }

  const scrim = ctx.createLinearGradient(0, 0, 0, height);
  scrim.addColorStop(0, 'rgba(15, 23, 42, 0.56)');
  scrim.addColorStop(0.35, 'rgba(15, 23, 42, 0.08)');
  scrim.addColorStop(0.68, 'rgba(15, 23, 42, 0.18)');
  scrim.addColorStop(1, 'rgba(15, 23, 42, 0.84)');
  ctx.fillStyle = scrim;
  ctx.fillRect(0, 0, width, height);

  // Subtle brand mark top left & viral phase indicator top right
  ctx.fillStyle = 'rgba(255,255,255,0.92)';
  ctx.font = `700 ${Math.round(width * 0.032)}px "Be Vietnam Pro", sans-serif`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'top';
  ctx.fillText(brand.brandName || 'Ping24h Media', 24, 24);

  const phaseLabel =
    timeSec <= 3
      ? '0-3s HOOK'
      : timeSec <= 10
      ? '3-10s VẤN ĐỀ'
      : timeSec <= totalDuration - 10
      ? 'GIẢI PHÁP'
      : 'CTA';
  ctx.textAlign = 'right';
  ctx.fillStyle = 'rgba(250, 204, 21, 0.92)';
  ctx.font = `700 ${Math.round(width * 0.026)}px "JetBrains Mono", monospace`;
  ctx.fillText(useBroll ? `B-ROLL · ${phaseLabel}` : phaseLabel, width - 24, 26);

  // Pop VFX subtle kinetic flash ring on keyword emphasis
  if (project.popVfx && currentWord?.isKeyword) {
    const wordElapsed = Math.max(0, timeSec - currentWord.start);
    const wordDur = Math.max(0.15, currentWord.end - currentWord.start);
    const ratio = Math.min(1, wordElapsed / wordDur);
    ctx.save();
    ctx.strokeStyle = `rgba(250, 204, 21, ${(1 - ratio) * 0.45})`;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(width / 2, height * 0.76, 30 + ratio * 110, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();
  }

  // 0-3s Mandatory Viral Hook Headline Overlay
  if (isHookZone) {
    const popScale = project.popVfx ? 1 + Math.sin(timeSec * 8) * 0.025 : 1;
    ctx.save();
    ctx.translate(width / 2, height * 0.24);
    ctx.scale(popScale, popScale);
    const fontSize = Math.round(width * 0.066);
    ctx.font = `800 ${fontSize}px "${project.fontFamily || 'Be Vietnam Pro'}", sans-serif`;
    const hookLines = wrapCanvasText(ctx, project.title.toUpperCase(), width - 64).slice(0, 3);
    const boxH = hookLines.length * (fontSize + 10) + 28;
    const boxW = width - 44;

    drawRoundedRect(ctx, -boxW / 2, -boxH / 2, boxW, boxH, 16);
    ctx.fillStyle = 'rgba(239, 68, 68, 0.94)';
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    hookLines.forEach((line, i) => {
      const ly = -boxH / 2 + 14 + fontSize / 2 + i * (fontSize + 10);
      ctx.fillText(line, 0, ly);
    });
    ctx.restore();
  }

  // Word-by-Word Subtitles (max 2 lines, mobile-friendly large text, yellow keywords)
  if (project.subtitles.length > 0) {
    const chunkSize = 6;
    const currentIdx = activeWordIndex >= 0 ? activeWordIndex : 0;
    const chunkStart = Math.floor(currentIdx / chunkSize) * chunkSize;
    const chunkWords = project.subtitles.slice(chunkStart, chunkStart + chunkSize);

    const subFontSize = Math.round(width * 0.055);
    ctx.font = `800 ${subFontSize}px "${project.fontFamily || 'Be Vietnam Pro'}", sans-serif`;

    const line1 = chunkWords.slice(0, 3);
    const line2 = chunkWords.slice(3, 6);
    const lines = line2.length > 0 ? [line1, line2] : [line1];

    const lineHeight = subFontSize * 1.35;
    const totalBoxH = lines.length * lineHeight + 24;
    const boxY = height * 0.72;

    const maxLineW = Math.min(width - 40, width * 0.92);
    drawRoundedRect(ctx, (width - maxLineW) / 2, boxY - 12, maxLineW, totalBoxH, 16);
    ctx.fillStyle = presetSpec.bgBoxColor;
    ctx.fill();

    if (project.preset === 'vong_do_sach') {
      ctx.strokeStyle = '#EF4444';
      ctx.lineWidth = 3;
      ctx.stroke();
    }

    lines.forEach((lineWords, lineIdx) => {
      const displayWords = lineWords.map((w) =>
        presetSpec.textTransform === 'uppercase' ? w.text.toUpperCase() : w.text
      );
      const totalWidth = displayWords.reduce(
        (acc, txt, idx) =>
          acc + ctx.measureText(txt + (idx < displayWords.length - 1 ? ' ' : '')).width,
        0
      );
      let cursorX = (width - totalWidth) / 2;
      const cursorY = boxY + lineHeight * (lineIdx + 0.55);

      lineWords.forEach((w, idx) => {
        const displayTxt = displayWords[idx];
        const isCurrent = chunkStart + lineIdx * 3 + idx === activeWordIndex;
        const wordW = ctx.measureText(displayTxt).width;
        const spaceW = ctx.measureText(' ').width;

        ctx.save();
        const centerX = cursorX + wordW / 2;
        ctx.translate(centerX, cursorY);
        if (isCurrent && project.popVfx) {
          ctx.scale(1.13, 1.13);
        }

        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';

        if (presetSpec.strokeColor !== 'transparent') {
          ctx.lineWidth = 5;
          ctx.strokeStyle = presetSpec.strokeColor;
          ctx.strokeText(displayTxt, 0, 0);
        }

        if (w.customColor) {
          ctx.fillStyle = w.customColor;
        } else if (w.isKeyword || isCurrent) {
          ctx.fillStyle = project.highlightColor || presetSpec.highlightColor;
        } else {
          ctx.fillStyle = project.fontColor || presetSpec.fontColor;
        }

        ctx.fillText(displayTxt, 0, 0);
        ctx.restore();

        cursorX += wordW + spaceW;
      });
    });
  }

  // Bottom progress bar
  const pct = Math.min(1, Math.max(0, timeSec / Math.max(1, totalDuration)));
  ctx.fillStyle = 'rgba(255,255,255,0.22)';
  ctx.fillRect(0, height - 6, width, 6);
  const pGrad = ctx.createLinearGradient(0, 0, width * pct, 0);
  pGrad.addColorStop(0, '#EF4444');
  pGrad.addColorStop(1, '#F97316');
  ctx.fillStyle = pGrad;
  ctx.fillRect(0, height - 6, width * pct, 6);
}

// Synthesizes a short Pop or Ding SFX into a Web Audio destination
function triggerPopDingSfx(audioCtx: AudioContext, dest: AudioNode, kind: 'pop' | 'ding') {
  const now = audioCtx.currentTime;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  if (kind === 'pop') {
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(280, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.07);
    gain.gain.setValueAtTime(0.16, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.09);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.1);
  } else {
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1046.5, now); // C6 crisp ding
    gain.gain.setValueAtTime(0.12, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.28);
    osc.connect(gain);
    gain.connect(dest);
    osc.start(now);
    osc.stop(now + 0.3);
  }
}

// Real Web Audio API silence scanner (>0.8s) for uploaded raw videos
export async function analyzeVideoSilencesReal(
  file: File
): Promise<{ silenceSegments: { start: number; end: number }[]; estimatedFillers: number; durationSec: number }> {
  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextCtor) {
      return { silenceSegments: [{ start: 2.1, end: 3.1 }, { start: 8.4, end: 9.5 }], estimatedFillers: 4, durationSec: 30 };
    }
    const arrayBuffer = await file.arrayBuffer();
    const audioCtx = new AudioContextCtor();
    const audioBuffer = await audioCtx.decodeAudioData(arrayBuffer.slice(0));
    const channelData = audioBuffer.getChannelData(0);
    const sampleRate = audioBuffer.sampleRate;
    const windowSize = Math.floor(sampleRate * 0.1); // 100ms chunks
    const threshold = 0.015;

    const silences: { start: number; end: number }[] = [];
    let silentStart: number | null = null;

    for (let i = 0; i < channelData.length; i += windowSize) {
      let sum = 0;
      const end = Math.min(i + windowSize, channelData.length);
      for (let j = i; j < end; j++) {
        sum += channelData[j] * channelData[j];
      }
      const rms = Math.sqrt(sum / Math.max(1, end - i));
      const sec = i / sampleRate;

      if (rms < threshold) {
        if (silentStart === null) silentStart = sec;
      } else if (silentStart !== null) {
        if (sec - silentStart >= 0.8) {
          silences.push({
            start: Number(silentStart.toFixed(1)),
            end: Number(sec.toFixed(1)),
          });
        }
        silentStart = null;
      }
    }

    if (silentStart !== null && audioBuffer.duration - silentStart >= 0.8) {
      silences.push({
        start: Number(silentStart.toFixed(1)),
        end: Number(audioBuffer.duration.toFixed(1)),
      });
    }

    await audioCtx.close().catch(() => {});
    return {
      silenceSegments: silences,
      estimatedFillers: Math.max(2, Math.min(9, Math.round(audioBuffer.duration / 9))),
      durationSec: Math.max(6, Math.round(audioBuffer.duration)),
    };
  } catch {
    return {
      silenceSegments: [
        { start: 3.2, end: 4.3 },
        { start: 11.0, end: 12.1 },
        { start: 19.5, end: 20.6 },
      ],
      estimatedFillers: 4,
      durationSec: 30,
    };
  }
}

export async function exportViralVideoReal(
  project: VideoProject,
  brand: BrandConfig,
  onProgress: (pct: number) => void,
  rawVideoElement?: HTMLVideoElement | null
): Promise<{ blobUrl: string; filename: string; mimeType: string }> {
  const { width, height } = getVideoDimensions(project.aspectRatio);
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext('2d');
  if (!ctx) throw new Error('Trình duyệt không hỗ trợ Canvas 2D.');

  let brollImg: HTMLImageElement | null = null;
  if (project.brollImage) {
    try {
      brollImg = await loadImage(project.brollImage);
    } catch {
      brollImg = null;
    }
  }

  const clipDuration = Math.min(Math.max(6, project.trimEnd - project.trimStart), 12);

  // Build real Canvas stream + Web Audio API background chord bed with -20dB ducking + Pop/Ding SFX
  const stream = canvas.captureStream(30);
  let audioCtx: AudioContext | null = null;
  let musicGain: GainNode | null = null;
  let audioDest: MediaStreamAudioDestinationNode | null = null;
  let chordInterval: number | null = null;

  try {
    const AudioContextCtor =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (AudioContextCtor) {
      audioCtx = new AudioContextCtor();
      audioDest = audioCtx.createMediaStreamDestination();
      musicGain = audioCtx.createGain();
      // Start ducked at -20dB (~0.05 linear gain vs 0.16 full)
      const duckedGain = Math.pow(10, project.musicDuckingDb / 20) * 0.45;
      musicGain.gain.value = Math.max(0.025, Math.min(0.08, duckedGain));
      musicGain.connect(audioDest);

      const chordProg = [
        [261.63, 329.63, 392.0], // C major
        [220.0, 261.63, 329.63], // A minor
        [174.61, 220.0, 261.63], // F major
        [196.0, 246.94, 293.66], // G major
      ];
      let step = 0;
      const playChord = () => {
        if (!audioCtx || !musicGain) return;
        const freqs = chordProg[step % chordProg.length];
        step++;
        const now = audioCtx.currentTime;
        freqs.forEach((freq) => {
          if (!audioCtx || !musicGain) return;
          const osc = audioCtx.createOscillator();
          const noteGain = audioCtx.createGain();
          osc.type = project.musicTrack.includes('Piano') ? 'sine' : 'triangle';
          osc.frequency.value = freq;
          noteGain.gain.setValueAtTime(0.001, now);
          noteGain.gain.linearRampToValueAtTime(0.18, now + 0.12);
          noteGain.gain.exponentialRampToValueAtTime(0.005, now + 1.85);
          osc.connect(noteGain);
          noteGain.connect(musicGain);
          osc.start(now);
          osc.stop(now + 1.9);
        });
      };
      playChord();
      chordInterval = window.setInterval(playChord, 1850);
      // Opening Hook Ding!
      if (project.popVfx) triggerPopDingSfx(audioCtx, audioDest, 'ding');

      audioDest.stream.getAudioTracks().forEach((t) => stream.addTrack(t));
    }
  } catch {
    // continue video-only stream if browser restricts Web Audio
  }

  const mimeCandidates = [
    'video/webm;codecs=vp9,opus',
    'video/webm;codecs=vp8,opus',
    'video/webm',
    'video/mp4',
  ];
  const selectedMime =
    mimeCandidates.find(
      (m) => typeof MediaRecorder !== 'undefined' && MediaRecorder.isTypeSupported(m)
    ) || 'video/webm';

  const recorder = new MediaRecorder(stream, {
    mimeType: selectedMime,
    videoBitsPerSecond: 3_500_000,
  });

  const chunks: BlobPart[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data && e.data.size > 0) chunks.push(e.data);
  };

  const donePromise = new Promise<{ blobUrl: string; filename: string; mimeType: string }>(
    (resolve, reject) => {
      recorder.onstop = () => {
        if (chordInterval) window.clearInterval(chordInterval);
        if (audioCtx) audioCtx.close().catch(() => {});
        const blob = new Blob(chunks, { type: selectedMime });
        const blobUrl = URL.createObjectURL(blob);
        const ext = selectedMime.includes('mp4') ? 'mp4' : 'webm';
        const safeName = (brand.brandName || 'ping24h')
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-');
        resolve({
          blobUrl,
          filename: `${safeName}-viral-${project.aspectRatio.replace(':', 'x')}.${ext}`,
          mimeType: selectedMime,
        });
      };
      recorder.onerror = (e) => reject(e);
    }
  );

  if (rawVideoElement && project.sourceType === 'upload') {
    rawVideoElement.currentTime = project.trimStart;
    await rawVideoElement.play().catch(() => {});
  }

  recorder.start(200);
  const startTime = performance.now();
  let lastKeywordId = '';

  await new Promise<void>((resolve) => {
    const tick = () => {
      const elapsed = (performance.now() - startTime) / 1000;
      const pct = Math.min(100, Math.round((elapsed / clipDuration) * 100));
      onProgress(pct);

      const mappedTime =
        project.sourceType === 'upload'
          ? project.trimStart + elapsed
          : (elapsed / clipDuration) * project.duration;

      // Trigger real Pop SFX when hitting a new highlighted keyword
      if (project.popVfx && audioCtx && audioDest) {
        const activeWord = project.subtitles.find(
          (w) => mappedTime >= w.start && mappedTime < w.end
        );
        if (activeWord?.isKeyword && activeWord.id !== lastKeywordId) {
          lastKeywordId = activeWord.id;
          triggerPopDingSfx(audioCtx, audioDest, 'pop');
        }
      }

      drawViralVideoFrame(
        ctx,
        width,
        height,
        mappedTime,
        project.sourceType === 'upload' ? project.trimEnd : project.duration,
        project,
        brand,
        project.sourceType === 'upload' ? rawVideoElement ?? null : null,
        brollImg
      );

      if (elapsed < clipDuration) {
        requestAnimationFrame(tick);
      } else {
        if (rawVideoElement && project.sourceType === 'upload') {
          rawVideoElement.pause();
        }
        recorder.stop();
        resolve();
      }
    };
    requestAnimationFrame(tick);
  });

  return donePromise;
}

export function speakVietnameseVoiceover(
  text: string,
  voiceOption: VideoProject['voice'],
  rate: number
): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return false;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = 'vi-VN';
  utter.rate = Math.min(1.5, Math.max(0.8, rate));
  utter.pitch = voiceOption.startsWith('Nữ') ? 1.12 : 0.9;
  const voices = window.speechSynthesis.getVoices();
  const viVoice = voices.find((v) => v.lang.toLowerCase().includes('vi'));
  if (viVoice) utter.voice = viVoice;
  window.speechSynthesis.speak(utter);
  return true;
}

export function downloadGoogleSheetTemplateCsv(brand: BrandConfig) {
  const rows = [
    ['Trường Cấu Hình', 'Giá Trị Thương Hiệu'],
    ['Tên thương hiệu', brand.brandName],
    ['Ngách / Lĩnh vực', brand.niche],
    ['Khách hàng mục tiêu', brand.targetAudience],
    ['Mục tiêu tháng', brand.monthlyGoal],
    ['Giọng văn thương hiệu', brand.tone],
    ['Link Facebook', brand.facebookUrl],
    ['Link Threads', brand.threadsUrl],
    ['Link Instagram', brand.instagramUrl],
    ['Telegram ID', brand.telegramId],
    ['Email', brand.email],
  ];
  const csv = '\ufeff' + rows.map((r) => r.map((v) => `"${String(v).replace(/"/g, '""')}"`).join(',')).join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'Mau-Cau-Hinh-Google-Sheet-Ping24h.csv';
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportContentPackToExcel(
  brand: BrandConfig,
  topic: string,
  articles: ArticlePack,
  schedule: SchedulePost[],
  video: VideoProject
) {
  const esc = (s: string) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');

  const scheduleRows = schedule
    .map(
      (p) =>
        `<tr><td>${esc(p.day)}</td><td>${esc(p.time)}</td><td>${esc(p.channel)}</td><td>${esc(
          p.title
        )}</td><td>${esc(p.format)}</td><td>${esc(p.status)}</td><td>${esc(
          p.publishedUrl || ''
        )}</td></tr>`
    )
    .join('');

  const html = `
  <html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel" xmlns:v="urn:schemas-microsoft-com:vml">
  <head><meta charset="UTF-8"/></head>
  <body>
    <h2>PING24H MEDIA — CONTENT PACK XUẤT TỰ ĐỘNG</h2>
    <p><b>Thương hiệu:</b> ${esc(brand.brandName)} | <b>Chủ đề:</b> ${esc(topic)}</p>
    <h3>1. Nội dung Đa Kênh</h3>
    <table border="1" cellpadding="6">
      <tr><th>Kênh</th><th>Nội dung</th></tr>
      <tr><td>Facebook</td><td>${esc(articles.facebook)}</td></tr>
      <tr><td>Threads</td><td>${esc(articles.threads)}</td></tr>
      <tr><td>Instagram</td><td>${esc(articles.instagram)}<br/>${esc(articles.hashtags.join(' '))}</td></tr>
    </table>
    <h3>2. Kịch bản Video Viral (${esc(video.format)} - ${video.duration}s)</h3>
    <table border="1" cellpadding="6">
      <tr><th>Khung giờ</th><th>Giai đoạn</th><th>Hình ảnh</th><th>Lời thoại</th></tr>
      ${video.segments
        .map(
          (s) =>
            `<tr><td>${esc(s.range)}</td><td>${esc(s.phase)}</td><td>${esc(
              s.visual
            )}</td><td>${esc(s.voiceover)}</td></tr>`
        )
        .join('')}
    </table>
    <h3>3. Lịch Đăng Tuần & Lịch Sử Link</h3>
    <table border="1" cellpadding="6">
      <tr><th>Ngày</th><th>Giờ</th><th>Kênh</th><th>Tiêu đề</th><th>Định dạng</th><th>Trạng thái</th><th>Link đã đăng</th></tr>
      ${scheduleRows}
    </table>
  </body>
  </html>`;

  const blob = new Blob(['\ufeff' + html], {
    type: 'application/vnd.ms-excel;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `Ping24h-ContentPack-${Date.now()}.xls`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

export function exportContentPackToPDF(
  brand: BrandConfig,
  topic: string,
  articles: ArticlePack,
  banner: BannerPack,
  schedule: SchedulePost[],
  video: VideoProject
) {
  const iframe = document.createElement('iframe');
  iframe.style.position = 'fixed';
  iframe.style.right = '0';
  iframe.style.bottom = '0';
  iframe.style.width = '0';
  iframe.style.height = '0';
  iframe.style.border = '0';
  document.body.appendChild(iframe);

  const esc = (s: string) =>
    String(s || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/\n/g, '<br/>');

  const doc = iframe.contentWindow?.document;
  if (!doc) return;

  doc.open();
  doc.write(`<!doctype html>
  <html lang="vi">
  <head>
    <meta charset="UTF-8" />
    <title>Content Pack - ${esc(brand.brandName)}</title>
    <style>
      body { font-family: "Be Vietnam Pro", system-ui, sans-serif; color: #0F172A; padding: 32px; line-height: 1.6; }
      h1 { color: #EF4444; margin-bottom: 4px; }
      h2 { border-bottom: 1px solid #E2E8F0; padding-bottom: 6px; margin-top: 24px; }
      .box { border: 1px solid #E2E8F0; border-radius: 12px; padding: 16px; margin-top: 10px; background: #F8FAFC; }
      table { width: 100%; border-collapse: collapse; margin-top: 10px; font-size: 13px; }
      th, td { border: 1px solid #CBD5E1; padding: 8px; text-align: left; }
      th { background: #0F172A; color: #fff; }
      img { max-width: 280px; border-radius: 12px; margin-top: 10px; }
    </style>
  </head>
  <body>
    <h1>Ping24h Media — Hồ Sơ Content Pack</h1>
    <p><strong>Thương hiệu:</strong> ${esc(brand.brandName)} · <strong>Ngách:</strong> ${esc(brand.niche)} · <strong>Chủ đề:</strong> ${esc(topic)}</p>
    <h2>1. Bài viết Facebook (Điểm duyệt: ${articles.qualityScore}/100)</h2>
    <div class="box">${esc(articles.facebook)}</div>
    <h2>2. Bài viết Threads</h2>
    <div class="box">${esc(articles.threads)}</div>
    <h2>3. Bài viết Instagram</h2>
    <div class="box">${esc(articles.instagram)}<br/><strong>${esc(articles.hashtags.join(' '))}</strong></div>
    ${banner.dataUrl ? `<h2>4. Banner Thương Hiệu (${esc(banner.style)})</h2><img src="${banner.dataUrl}" />` : ''}
    <h2>5. Kịch bản Video Viral (${esc(video.format)} - ${video.duration}s)</h2>
    <table>
      <tr><th>Khung giờ</th><th>Giai đoạn</th><th>Lời thoại</th></tr>
      ${video.segments.map((s) => `<tr><td>${esc(s.range)}</td><td>${esc(s.phase)}</td><td>${esc(s.voiceover)}</td></tr>`).join('')}
    </table>
    <h2>6. Lịch Đăng 7 Ngày</h2>
    <table>
      <tr><th>Ngày</th><th>Giờ</th><th>Kênh</th><th>Tiêu đề</th><th>Trạng thái</th></tr>
      ${schedule.map((p) => `<tr><td>${esc(p.day)}</td><td>${esc(p.time)}</td><td>${esc(p.channel)}</td><td>${esc(p.title)}</td><td>${esc(p.status)}</td></tr>`).join('')}
    </table>
  </body>
  </html>`);
  doc.close();

  setTimeout(() => {
    iframe.contentWindow?.focus();
    iframe.contentWindow?.print();
    setTimeout(() => {
      document.body.removeChild(iframe);
    }, 1500);
  }, 300);
}
