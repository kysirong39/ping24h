import 'dotenv/config';
import express from 'express';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ALLOWED_MODELS = new Set(['gemini-4-hydrogen', 'gemini-3.5-flash-lite']);

function resolveModel(requested?: string): string {
  if (requested && ALLOWED_MODELS.has(requested)) {
    return requested;
  }
  return 'gemini-4-hydrogen';
}

function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function extractJsonBlock(rawText: string): unknown {
  const trimmed = rawText.trim();
  try {
    return JSON.parse(trimmed);
  } catch {
    const match = trimmed.match(/```(?:json)?\s*([\s\S]*?)```/i);
    if (match && match[1]) {
      return JSON.parse(match[1].trim());
    }
    const firstBrace = trimmed.indexOf('{');
    const lastBrace = trimmed.lastIndexOf('}');
    if (firstBrace !== -1 && lastBrace > firstBrace) {
      return JSON.parse(trimmed.slice(firstBrace, lastBrace + 1));
    }
    throw new Error('Không thể phân tích JSON trả về từ AI.');
  }
}

function parseCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

function buildAgentPrompt(
  agentId: string,
  payload: Record<string, unknown>
): { system: string; user: string } {
  const brand = (payload.brand ?? {}) as Record<string, string>;
  const topic = String(payload.topic || 'Chiến dịch nội dung tháng này');
  const context = payload.context ? JSON.stringify(payload.context).slice(0, 6000) : '';

  const brandHeader = `Thương hiệu: ${brand.brandName || 'Ping24h Media'}
Ngách/Lĩnh vực: ${brand.niche || 'Kinh doanh Online'}
Khách hàng mục tiêu: ${brand.targetAudience || 'Chủ shop và người làm solo'}
Mục tiêu tháng: ${brand.monthlyGoal || '30 bài, 10K follow'}
Giọng văn thương hiệu: ${brand.tone || 'Gần gũi'}
Chủ đề trọng tâm: ${topic}`;

  switch (agentId) {
    case 'nghiencuu':
      return {
        system:
          'Bạn là Agent 1 @nghiencuu - Chuyên gia nghiên cứu đối thủ & xu hướng Social Media Việt Nam. Luôn trả về duy nhất JSON hợp lệ, tiếng Việt tự nhiên, sắc bén.',
        user: `${brandHeader}
Hãy phân tích đối thủ và xu hướng đang viral cho chủ đề trên. Trả về JSON đúng cấu trúc:
{
  "angles": [
    {
      "id": "a1",
      "angle": "Tên góc tiếp cận viral (10 mục từ a1 đến a10)",
      "hook": "Câu hook mở đầu gây tò mò mạnh",
      "sourceUrl": "https://facebook.com/viral-case-study-1",
      "viralScore": 94,
      "platform": "Facebook"
    }
  ],
  "hooks": ["20 câu hook viral mạnh mẽ, ngắn gọn, có số liệu hoặc đánh trúng nỗi đau"]
}
Đảm bảo có đúng 10 angles và 20 hooks thực chiến bằng tiếng Việt.`,
      };

    case 'plan':
      return {
        system:
          'Bạn là Agent 2 @plan - Giám đốc chiến lược nội dung đa kênh. Luôn trả về duy nhất JSON hợp lệ bằng tiếng Việt.',
        user: `${brandHeader}
Dữ liệu nghiên cứu: ${context}
Hãy chọn các angle tốt nhất và xếp lịch đăng 7 ngày (T2, T3, T4, T5, T6, T7, CN) cho 3 kênh Facebook, Threads, Instagram. Trả về JSON:
{
  "selectedAngle": "Angle chủ đạo tốt nhất được chọn",
  "rationale": "Lý do chọn angle này trong 1-2 câu",
  "schedule": [
    {
      "id": "p1",
      "day": "T2",
      "time": "08:30",
      "channel": "Facebook",
      "title": "Tiêu đề bài viết cụ thể",
      "angle": "Angle áp dụng",
      "format": "Bài dài kể chuyện",
      "status": "scheduled"
    }
  ]
}
Phải có đúng 7 ngày (T2, T3, T4, T5, T6, T7, CN), phân bổ hợp lý giữa Facebook, Threads và Instagram.`,
      };

    case 'dany':
      return {
        system:
          'Bạn là Agent 3 @dany - Kiến trúc sư dàn ý Social Media chuẩn công thức Hook - Body - CTA. Trả về duy nhất JSON hợp lệ.',
        user: `${brandHeader}
Bối cảnh kế hoạch: ${context}
Lập dàn ý chi tiết chuẩn Hook - Body - CTA đúng giọng văn thương hiệu. Trả về JSON:
{
  "hook": "Câu mở đầu 1-2 dòng dừng lướt cực mạnh",
  "bodyPoints": [
    "Ý 1: Nêu thực trạng & chạm nỗi đau khách hàng",
    "Ý 2: Phân tích nguyên nhân 99% người làm sai",
    "Ý 3: Giải pháp từng bước + ví dụ con số cụ thể",
    "Ý 4: Kết quả thực tế sau khi áp dụng"
  ],
  "cta": "Lời kêu gọi hành động rõ ràng tăng comment/inbox/follow",
  "toneNote": "Ghi chú giữ đúng nhịp điệu và từ ngữ đặc trưng của thương hiệu"
}`,
      };

    case 'viet':
      return {
        system:
          'Bạn là Agent 4 @viet - Copywriter Social Media hàng đầu Việt Nam. Viết tự nhiên như người thật, giàu cảm xúc, không sáo rỗng. Trả về duy nhất JSON hợp lệ.',
        user: `${brandHeader}
Dàn ý & yêu cầu chỉnh sửa (nếu có): ${context}
Viết hoàn chỉnh 3 phiên bản từ dàn ý trên:
1. Facebook: bài dài sâu sắc (250-380 chữ), chia đoạn thoáng, có câu dẫn và CTA rõ.
2. Threads: ngắn gọn sắc bén dưới 450 ký tự, dễ kích thích tranh luận/reply.
3. Instagram: súc tích, gợi hình, có dòng kêu gọi lưu bài + bộ hashtag đúng ngách.
Trả về JSON:
{
  "facebook": "Nội dung đầy đủ bài Facebook...",
  "threads": "Nội dung bài Threads...",
  "instagram": "Nội dung bài Instagram...",
  "hashtags": ["#Ping24hMedia", "#ContentAI", "...6 đến 8 hashtag phù hợp"]
}`,
      };

    case 'duyetbai':
      return {
        system:
          'Bạn là Agent 5 @duyetbai - Tổng biên tập khó tính kiểm duyệt chính tả, cấu trúc Hook-Body-CTA và độ phù hợp thương hiệu. Trả về duy nhất JSON hợp lệ.',
        user: `${brandHeader}
Bài viết cần duyệt: ${context}
Hãy chấm điểm công tâm 0-100 dựa trên: Hook 3 giây đầu, chính tả tiếng Việt, giá trị thực tế, và CTA rõ ràng.
Trả về JSON:
{
  "score": 88,
  "spellingOk": true,
  "ctaOk": true,
  "toneMatch": true,
  "strengths": ["Điểm mạnh 1", "Điểm mạnh 2"],
  "issues": ["Góp ý cải thiện cụ thể nếu có"],
  "summary": "Nhận xét tổng quan ngắn gọn 1-2 câu"
}`,
      };

    case 'taoanh':
      return {
        system:
          'Bạn là Agent 6 @taoanh - Creative Director chuyên thiết kế tiêu đề Banner Social Media tỉ lệ chuyển đổi cao. Trả về duy nhất JSON hợp lệ.',
        user: `${brandHeader}
Nội dung bài viết: ${context}
Tạo copy ngắn cực bắt mắt để đặt lên Banner thương hiệu (headline tối đa 9 từ, subheadline tối đa 16 từ, CTA tối đa 5 từ). Trả về JSON:
{
  "headline": "Tiêu đề banner nổi bật ngắn gọn",
  "subheadline": "Dòng mô tả phụ làm rõ lợi ích",
  "ctaText": "Lưu Ngay / Xem Chi Tiết",
  "recommendedStyle": "luxury"
}
recommendedStyle chỉ nhận 1 trong 3 giá trị: "luxury", "vibrant", "minimal".`,
      };

    case 'duyetanh':
      return {
        system:
          'Bạn là Agent 7 @duyetanh - Chuyên gia kiểm định chất lượng thị giác (Vision QC). Kiểm tra ảnh banner xem chữ có rõ ràng không, có bị mờ hay cắt chữ không, bố cục có đúng thương hiệu không. Trả về duy nhất JSON hợp lệ.',
        user: `${brandHeader}
Hãy kiểm tra ảnh banner đính kèm (hoặc thông số thiết kế) và chấm điểm 0-100. Trả về JSON:
{
  "score": 91,
  "textLegible": true,
  "sharpnessOk": true,
  "brandConsistent": true,
  "notes": "Nhận xét chi tiết về độ tương phản chữ, độ sắc nét và nhận diện thương hiệu."
}`,
      };

    case 'taoVideo':
      return {
        system:
          'Bạn là Agent 10 @taoVideo - Đạo diễn kịch bản Video Viral TikTok/Reels/Shorts chuẩn 4 giai đoạn (0-3s Hook, 3-10s Nỗi đau, 10-40s Giải pháp, 40-60s CTA). Luôn trả về duy nhất JSON hợp lệ bằng tiếng Việt.',
        user: `${brandHeader}
Thông số video: ${context}
Tạo kịch bản video viral hoàn chỉnh kèm phụ đề từng cụm từ ngắn (tối đa 2 dòng trên điện thoại) và tự chấm điểm Video (Hook, Phụ đề, CTA). Trả về JSON:
{
  "title": "Tiêu đề video viral",
  "segments": [
    { "range": "0-3s", "phase": "Hook Mạnh", "visual": "Chữ to nổi bật + Zoom 110%", "voiceover": "Lời thoại 0-3s gây tò mò cực mạnh" },
    { "range": "3-10s", "phase": "Chạm Nỗi Đau", "visual": "Cảnh thực tế vấn đề", "voiceover": "Lời thoại 3-10s đánh trúng nỗi đau" },
    { "range": "10-40s", "phase": "Giải Pháp & Bằng Chứng", "visual": "Minh họa B-roll từng bước", "voiceover": "Lời thoại 10-40s đưa giải pháp cụ thể + ví dụ" },
    { "range": "40-60s", "phase": "CTA & End Screen", "visual": "Logo + Tên thương hiệu + Nút Follow", "voiceover": "Lời thoại 40-60s kêu gọi Follow / Comment / Lưu lại" }
  ],
  "keywords": ["từ khóa 1", "từ khóa 2", "từ khóa 3", "từ khóa 4", "từ khóa 5"],
  "viralScore": {
    "hook": 92,
    "subtitle": 90,
    "cta": 89,
    "total": 90
  }
}`,
      };

    default:
      return {
        system:
          'Bạn là trợ lý Agent AI của hệ thống Ping24h Media. Luôn trả về JSON hợp lệ bằng tiếng Việt.',
        user: `${brandHeader}\nYêu cầu xử lý cho agent ${agentId}: ${context}\nTrả về JSON {"summary": "Kết quả xử lý chi tiết", "score": 90}.`,
      };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '15mb' }));

  app.get('/api/health', (_req, res) => {
    const key = process.env.GEMINI_API_KEY?.trim();
    res.json({
      status: 'ok',
      hasServerKey: Boolean(key && key !== 'MY_GEMINI_API_KEY'),
      defaultModel: 'gemini-4-hydrogen',
    });
  });

  app.post('/api/gemini/agent', async (req, res) => {
    const { agentId, model, payload, imageBase64 } = req.body ?? {};

    if (!agentId || typeof agentId !== 'string') {
      res.status(400).json({ error: 'Thiếu mã Agent cần chạy.' });
      return;
    }

    const ai = getGenAIClient();
    if (!ai) {
      res.status(401).json({
        error: 'API Key không đúng hoặc chưa được thiết lập trong Settings > Secrets.',
        code: 'INVALID_KEY',
      });
      return;
    }

    const targetModel = resolveModel(typeof model === 'string' ? model : undefined);
    const { system, user } = buildAgentPrompt(agentId, payload ?? {});

    try {
      const contents =
        imageBase64 && typeof imageBase64 === 'string'
          ? {
              parts: [
                {
                  inlineData: {
                    mimeType: 'image/png',
                    data: imageBase64.replace(/^data:image\/\w+;base64,/, ''),
                  },
                },
                { text: user },
              ],
            }
          : user;

      const response = await ai.models.generateContent({
        model: targetModel,
        contents,
        config: {
          systemInstruction: system,
          responseMimeType: 'application/json',
        },
      });

      const rawText = response.text ?? '{}';
      const data = extractJsonBlock(rawText);
      const tokensUsed = response.usageMetadata?.totalTokenCount ?? 650;

      res.json({
        ok: true,
        model: targetModel,
        tokensUsed,
        data,
      });
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : String(err);
      const isAuthErr =
        message.includes('API_KEY_INVALID') ||
        message.includes('PERMISSION_DENIED') ||
        message.includes('401') ||
        message.includes('403') ||
        message.includes('API key');

      if (isAuthErr) {
        res.status(401).json({
          error: 'API Key không đúng. Vui lòng kiểm tra lại trong Settings > Secrets.',
          code: 'INVALID_KEY',
        });
        return;
      }

      res.status(500).json({
        error: `Lỗi gọi Gemini AI: ${message}`,
        code: 'GEMINI_ERROR',
      });
    }
  });

  app.post('/api/sheets/import', async (req, res) => {
    const { sheetUrl } = req.body ?? {};
    if (!sheetUrl || typeof sheetUrl !== 'string') {
      res.status(400).json({ error: 'Vui lòng nhập đường dẫn Google Sheet hợp lệ.' });
      return;
    }

    let parsedUrl: URL;
    try {
      parsedUrl = new URL(sheetUrl.trim());
    } catch {
      res.status(400).json({ error: 'Đường dẫn không đúng định dạng URL.' });
      return;
    }

    if (parsedUrl.protocol !== 'https:' || parsedUrl.hostname !== 'docs.google.com') {
      res.status(400).json({
        error: 'Chỉ hỗ trợ đường dẫn Google Sheets chính thức (https://docs.google.com/spreadsheets/...).',
      });
      return;
    }

    const idMatch = parsedUrl.pathname.match(/\/spreadsheets\/d\/([a-zA-Z0-9-_]+)/);
    let exportUrl = sheetUrl.trim();
    if (idMatch && !exportUrl.includes('output=csv') && !exportUrl.includes('format=csv')) {
      exportUrl = `https://docs.google.com/spreadsheets/d/${idMatch[1]}/export?format=csv`;
    }

    try {
      const response = await fetch(exportUrl, {
        headers: { 'User-Agent': 'Ping24hMedia-SheetImporter/1.0' },
      });
      if (!response.ok) {
        res.status(400).json({
          error:
            'Không thể đọc Google Sheet. Hãy bật chế độ chia sẻ "Bất kỳ ai có đường liên kết đều có thể xem".',
        });
        return;
      }

      const csvText = await response.text();
      if (csvText.trim().startsWith('<!DOCTYPE') || csvText.trim().startsWith('<html')) {
        res.status(400).json({
          error:
            'Sheet chưa ở chế độ công khai. Vui lòng mở quyền xem công khai hoặc dán nội dung CSV trực tiếp.',
        });
        return;
      }

      const lines = csvText
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);

      const extracted: Record<string, string> = {};
      for (const line of lines) {
        const cols = parseCsvLine(line);
        if (cols.length >= 2) {
          const key = cols[0].toLowerCase();
          const val = cols[1];
          if (!val) continue;
          if (key.includes('thương hiệu') || key.includes('brand')) extracted.brandName = val;
          else if (key.includes('ngách') || key.includes('lĩnh vực') || key.includes('niche')) extracted.niche = val;
          else if (key.includes('khách hàng') || key.includes('audience')) extracted.targetAudience = val;
          else if (key.includes('mục tiêu') || key.includes('goal')) extracted.monthlyGoal = val;
          else if (key.includes('giọng') || key.includes('tone')) extracted.tone = val;
          else if (key.includes('facebook')) extracted.facebookUrl = val;
          else if (key.includes('threads')) extracted.threadsUrl = val;
          else if (key.includes('instagram')) extracted.instagramUrl = val;
          else if (key.includes('telegram')) extracted.telegramId = val;
          else if (key.includes('email')) extracted.email = val;
        }
      }

      res.json({ ok: true, rowCount: lines.length, data: extracted });
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Lỗi kết nối';
      res.status(500).json({ error: `Không thể tải dữ liệu Google Sheet: ${msg}` });
    }
  });

  const isProd = process.env.NODE_ENV === 'production';
  const distDir = path.resolve(__dirname, 'dist');

  if (!isProd || !fs.existsSync(distDir)) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(distDir));
    app.get('/{*splat}', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, '0.0.0.0', () => {
    console.log(`Ping24h Media server running at http://0.0.0.0:${port}`);
  });
}

startServer();
