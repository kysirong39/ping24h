import {
  AgentDefinition,
  ArticleOutline,
  ArticlePack,
  BannerPack,
  BrandConfig,
  ContentPackRecord,
  ResearchAngle,
  SchedulePost,
  SubtitleWord,
  VideoEditPresetId,
  VideoProject,
} from '../types';

import luxuryValentineImg from '../assets/images/banner_luxury_valentine_1796916798706.jpg';
import vibrantEcommerceImg from '../assets/images/banner_vibrant_ecommerce_1796916816265.jpg';
import minimalCoachImg from '../assets/images/banner_minimal_coach_1796916815185.jpg';
import videoBrollStudioImg from '../assets/images/video_broll_studio_1796916854529.jpg';

export const GENERATED_ASSETS = {
  luxuryValentine: luxuryValentineImg,
  vibrantEcommerce: vibrantEcommerceImg,
  minimalCoach: minimalCoachImg,
  videoBrollStudio: videoBrollStudioImg,
};

export interface BrandPreset {
  id: string;
  label: string;
  summary: string;
  config: Partial<BrandConfig>;
  defaultTopic: string;
}

export const BRAND_PRESETS: BrandPreset[] = [
  {
    id: 'ecommerce',
    label: 'Bán Hàng Online',
    summary: 'Chủ shop thời trang, quà tặng, mỹ phẩm tối ưu đơn hàng đa kênh',
    defaultTopic: 'Chiến dịch Quà Tặng Valentine 2026 - Bí kíp chốt đơn tự động',
    config: {
      brandName: 'Lumina Gift Studio',
      niche: 'Quà tặng & Phụ kiện cao cấp bán Online',
      targetAudience: 'Nam/Nữ 22-35 tuổi tìm quà tinh tế, chủ shop kinh doanh online',
      monthlyGoal: '30 bài viết, 15 video viral, 10K follow mới',
      tone: 'Gần gũi',
      facebookUrl: 'https://facebook.com/luminagift.vn',
      threadsUrl: 'https://threads.net/@luminagift.vn',
      instagramUrl: 'https://instagram.com/luminagift.vn',
      telegramId: '@lumina_founder',
      email: 'founder@luminagift.vn',
    },
  },
  {
    id: 'coach',
    label: 'Chuyên Gia / Coach',
    summary: 'Xây dựng thương hiệu cá nhân, bán khóa học & dịch vụ tư vấn 1-1',
    defaultTopic: 'Hệ thống xây thương hiệu cá nhân 1 người kiếm 100 triệu/tháng',
    config: {
      brandName: 'Minh Khôi Mentor',
      niche: 'Coaching Kinh Doanh & Thương Hiệu Cá Nhân Solopreneur',
      targetAudience: 'Chuyên gia, freelancer, người làm solo muốn biến kiến thức thành thu nhập',
      monthlyGoal: '30 bài chuyên sâu, 20 video ngắn, 500 khách đăng ký tư vấn',
      tone: 'Chuyên gia',
      facebookUrl: 'https://facebook.com/minhkhoimentor',
      threadsUrl: 'https://threads.net/@minhkhoimentor',
      instagramUrl: 'https://instagram.com/minhkhoimentor',
      telegramId: '@minhkhoi_coach',
      email: 'hello@minhkhoimentor.vn',
    },
  },
  {
    id: 'realestate',
    label: 'BĐS / Tài Chính',
    summary: 'Môi giới bất động sản, cố vấn tài chính cá nhân & đầu tư dòng tiền',
    defaultTopic: '3 sai lầm khi vay mua nhà lần đầu năm 2026 khiến bạn mất trắng tiền lãi',
    config: {
      brandName: 'An Gia Capital',
      niche: 'Bất Động Sản Dòng Tiền & Tài Chính Cá Nhân',
      targetAudience: 'Gia đình trẻ và nhà đầu tư vốn từ 1-5 tỷ tại TP.HCM & Hà Nội',
      monthlyGoal: '28 bài phân tích thị trường, 12 video giải mã, 80 khách hẹn xem dự án',
      tone: 'Chuyên gia',
      facebookUrl: 'https://facebook.com/angiacapital.vn',
      threadsUrl: 'https://threads.net/@angiacapital',
      instagramUrl: 'https://instagram.com/angiacapital.vn',
      telegramId: '@angia_invest',
      email: 'invest@angiacapital.vn',
    },
  },
];

export const DEFAULT_BRAND_CONFIG: BrandConfig = {
  brandName: 'Lumina Gift Studio',
  niche: 'Quà tặng & Phụ kiện cao cấp bán Online',
  targetAudience: 'Nam/Nữ 22-35 tuổi tìm quà tinh tế dịp Valentine 2026',
  monthlyGoal: '30 bài viết, 15 video viral, 10K follow',
  tone: 'Gần gũi',
  facebookUrl: 'https://facebook.com/luminagift.vn',
  threadsUrl: 'https://threads.net/@luminagift.vn',
  instagramUrl: 'https://instagram.com/luminagift.vn',
  telegramId: '@lumina_founder',
  email: 'founder@luminagift.vn',
  sheetUrl: '',
  model: 'gemini-4-hydrogen',
  runMode: 'demo',
  autoMode: 'auto_100',
};

// Pipeline order: Agent 1 -> 2 -> 3 -> 4 -> 5 -> 6 -> 7 -> 9 -> 10 -> 8
export const DEFAULT_AGENTS: AgentDefinition[] = [
  {
    id: 'nghiencuu',
    number: 1,
    handle: '@nghiencuu',
    name: 'Nghiên Cứu',
    role: 'Soi đối thủ & Trend',
    description: 'Quét đối thủ cùng ngách, tổng hợp 10 Angle hot đang viral và 20 câu Hook giữ chân 3 giây đầu.',
    status: 'done',
    progress: 100,
    tasksDone: 142,
    score: 95,
    revisionRound: 1,
    accentColor: '#EF4444',
  },
  {
    id: 'plan',
    number: 2,
    handle: '@plan',
    name: 'Lên Kế Hoạch',
    role: 'Lịch Content 7 ngày',
    description: 'Chọn Angle tỷ lệ chuyển đổi cao nhất, phân bổ lịch đăng 7 ngày theo giờ vàng Facebook, Threads, Instagram.',
    status: 'done',
    progress: 100,
    tasksDone: 98,
    score: 93,
    revisionRound: 1,
    accentColor: '#F97316',
  },
  {
    id: 'dany',
    number: 3,
    handle: '@dany',
    name: 'Dàn Ý',
    role: 'Cấu trúc Hook-Body-CTA',
    description: 'Lên dàn ý chặt chẽ theo công thức Hook - Body - CTA, giữ trọn vẹn giọng văn thương hiệu.',
    status: 'done',
    progress: 100,
    tasksDone: 186,
    score: 91,
    revisionRound: 1,
    accentColor: '#F59E0B',
  },
  {
    id: 'viet',
    number: 4,
    handle: '@viet',
    name: 'Viết Bài',
    role: 'Đa kênh FB/Threads/IG',
    description: 'Viết hoàn chỉnh 3 phiên bản: Facebook chuyên sâu, Threads sắc bén, Instagram kèm hashtag ngách.',
    status: 'done',
    progress: 100,
    tasksDone: 215,
    score: 92,
    revisionRound: 1,
    accentColor: '#10B981',
  },
  {
    id: 'duyetbai',
    number: 5,
    handle: '@duyetbai',
    name: 'Duyệt Bài',
    role: 'QC Chính tả & Điểm 0-100',
    description: 'Chấm điểm 0-100, kiểm tra chính tả & CTA. Dưới 80 điểm tự động trả Agent 4 viết lại (tối đa 2 vòng).',
    status: 'done',
    progress: 100,
    tasksDone: 215,
    score: 92,
    revisionRound: 1,
    accentColor: '#14B8A6',
  },
  {
    id: 'taoanh',
    number: 6,
    handle: '@taoanh',
    name: 'Tạo Ảnh',
    role: 'Banner Brand Template',
    description: 'Thiết kế banner theo 3 phong cách Sang trọng, Bắt mắt, Tối giản. Tự động chèn logo & tên thương hiệu.',
    status: 'done',
    progress: 100,
    tasksDone: 164,
    score: 94,
    revisionRound: 1,
    accentColor: '#0EA5E9',
  },
  {
    id: 'duyetanh',
    number: 7,
    handle: '@duyetanh',
    name: 'Duyệt Ảnh',
    role: 'Vision QC Độ nét & Brand',
    description: 'Kiểm định ảnh bằng Gemini Vision: soát lỗi chữ, độ mờ, độ tương phản và nhận diện thương hiệu.',
    status: 'done',
    progress: 100,
    tasksDone: 164,
    score: 94,
    revisionRound: 1,
    accentColor: '#3B82F6',
  },
  {
    id: 'suaVideo',
    number: 9,
    handle: '@suaVideo',
    name: 'Sửa Video AI',
    role: 'Auto-Cut, Sub & 9 Mẫu Edit',
    description: 'Cắt im lặng >0.8s, cắt "ừ/à", phụ đề Word-by-Word tô vàng từ khóa, Zoom 110%, nhạc -20dB, xuất 3 tỷ lệ.',
    status: 'done',
    progress: 100,
    tasksDone: 76,
    score: 91,
    revisionRound: 1,
    accentColor: '#6366F1',
  },
  {
    id: 'taoVideo',
    number: 10,
    handle: '@taoVideo',
    name: 'Tạo Video Viral',
    role: 'Tự dựng Video 45-60s',
    description: 'Từ 1 chủ đề tự viết kịch bản 0-3s/3-10s/10-40s/40-60s, ghép B-roll, giọng đọc tiếng Việt, phụ đề & End Screen.',
    status: 'done',
    progress: 100,
    tasksDone: 89,
    score: 93,
    revisionRound: 1,
    accentColor: '#EC4899',
  },
  {
    id: 'dangbai',
    number: 8,
    handle: '@dangbai',
    name: 'Nhân Bản & Đăng',
    role: 'Auto-Post & Ping Telegram',
    description: 'Nhân bản Content Pack ra Facebook, Threads, Instagram theo lịch, lưu link bài & gửi Ping Telegram tức thì.',
    status: 'done',
    progress: 100,
    tasksDone: 128,
    score: 98,
    revisionRound: 1,
    accentColor: '#22C55E',
  },
];

export const DEMO_VALENTINE_ANGLES: ResearchAngle[] = [
  {
    id: 'a1',
    angle: 'Valentine 2026: 3 món quà khiến người nhận "đứng hình" vì quá tinh tế',
    hook: 'Đừng mua gấu bông hay hoa hồng công nghiệp nữa nếu không muốn mất điểm Valentine 2026!',
    sourceUrl: 'https://facebook.com/case-study/valentine-2026-gift-guide',
    viralScore: 96,
    platform: 'Facebook',
  },
  {
    id: 'a2',
    angle: 'Bí mật tâm lý: Tại sao quà dưới 500K lại dễ chạm cảm xúc hơn quà 5 triệu?',
    hook: '99% đàn ông tặng quà Valentine sai ở bước này — chi nhiều tiền nhưng vẫn bị chê hời hợt.',
    sourceUrl: 'https://threads.net/@marketing.vn/post/valentine-psychology',
    viralScore: 94,
    platform: 'Threads',
  },
  {
    id: 'a3',
    angle: 'Checklist 5 phút chọn quà Valentine theo tính cách người yêu',
    hook: 'Lưu ngay bảng chọn quà Valentine 2026 trong 30 giây, không cần vắt óc suy nghĩ!',
    sourceUrl: 'https://instagram.com/p/valentine-checklist-2026',
    viralScore: 92,
    platform: 'Instagram',
  },
  {
    id: 'a4',
    angle: 'Hậu trường gói 100 hộp quà Valentine lúc 2 giờ sáng của chủ shop 1 người',
    hook: 'Bạn đang ngủ nhưng đơn hàng Valentine vẫn nhảy ting ting nhờ hệ thống content tự động này...',
    sourceUrl: 'https://tiktok.com/@soloshop.vn/video/valentine-packing',
    viralScore: 95,
    platform: 'TikTok',
  },
  {
    id: 'a5',
    angle: 'So sánh quà Valentine truyền thống vs Quà cá nhân hóa khắc tên 2026',
    hook: 'Cùng ngân sách 490K, chọn hộp quà bên trái hay bên phải để người ấy khoe story cả tuần?',
    sourceUrl: 'https://facebook.com/case-study/personalized-gift-2026',
    viralScore: 90,
    platform: 'Facebook',
  },
  {
    id: 'a6',
    angle: 'Thiệp viết tay AI + Mùi hương độc bản: Combo giữ lửa yêu xa',
    hook: 'Yêu xa mùa Valentine? Đây là cách để người ấy cảm nhận bạn đang ở ngay cạnh chỉ qua 1 hộp quà.',
    sourceUrl: 'https://instagram.com/p/long-distance-valentine',
    viralScore: 89,
    platform: 'Instagram',
  },
  {
    id: 'a7',
    angle: 'Cảnh báo cháy hàng sát ngày 14/2 — Mẹo đặt sớm tiết kiệm 35%',
    hook: 'Đừng đợi đến tối 13/2 mới cuống cuồng tìm quà nếu không muốn trả giá gấp đôi!',
    sourceUrl: 'https://threads.net/@shopowner/post/early-bird-valentine',
    viralScore: 91,
    platform: 'Threads',
  },
  {
    id: 'a8',
    angle: 'Góc nhìn thực tế: Phụ nữ thực sự muốn nhận gì ngày Valentine 2026?',
    hook: 'Chúng tôi đã hỏi 200 cô gái từ 22-32 tuổi về món quà Valentine trong mơ — câu trả lời số 3 bất ngờ nhất!',
    sourceUrl: 'https://tiktok.com/@streetinterview.vn/valentine-2026',
    viralScore: 93,
    platform: 'TikTok',
  },
  {
    id: 'a9',
    angle: 'Tự tặng quà Valentine cho chính mình — Xu hướng Self-Love bùng nổ 2026',
    hook: 'Độc thân ngày 14/2 thì sao? Xu hướng tự thưởng hộp quà tinh dầu đang chiếm sóng khắp Threads!',
    sourceUrl: 'https://threads.net/@selflove.vn/post/valentine-solo',
    viralScore: 88,
    platform: 'Threads',
  },
  {
    id: 'a10',
    angle: 'Kịch bản mở hộp (Unboxing) ASMR tạo hiệu ứng muốn mua ngay lập tức',
    hook: 'Nghe tiếng kéo ruy-băng lụa này xong, đảm bảo bạn sẽ muốn đặt ngay 1 hộp cho ngày 14/2.',
    sourceUrl: 'https://instagram.com/reel/unboxing-valentine-asmr',
    viralScore: 90,
    platform: 'Instagram',
  },
];

export const DEMO_VALENTINE_HOOKS: string[] = [
  'Đừng mua hoa hồng công nghiệp Valentine 2026 nếu không muốn mất điểm!',
  '99% người tặng quà Valentine mắc sai lầm tốn tiền này mà không hề biết.',
  'Ngân sách 490K: Cách chọn quà khiến người ấy khoe Story suốt 3 ngày liền.',
  'Bạn đang ngủ nhưng đơn Valentine vẫn nổ đều — bí mật nằm ở 3 dòng đầu tiên.',
  'Hỏi 200 cô gái về món quà 14/2 trong mơ, 82% chọn điều số 3!',
  'Đừng đợi tối 13/2 mới đặt quà nếu không muốn phí ship đắt hơn cả quà.',
  'Tại sao hộp quà 399K lại khiến người yêu xúc động hơn túi hiệu 5 triệu?',
  'Sự thật phũ phàng: 7/10 bó hoa Valentine bị bỏ xó chỉ sau 48 giờ.',
  'Lưu ngay checklist 30 giây chọn đúng gu quà Valentine theo tháng sinh.',
  'Nếu bạn đang yêu xa mùa Valentine 2026, xem hết 45 giây này ngay!',
  'Chủ shop 1 mình vẫn kịp ra 30 bài Valentine nhờ dây chuyền AI 24/24.',
  'Món quà Valentine duy nhất vừa thơm, vừa sang, vừa lưu giữ được 365 ngày.',
  'Độc thân 14/2? Đây là hộp quà tự thưởng bán chạy nhất tuần này.',
  'Cách viết thiệp Valentine 3 câu ngắn nhưng khiến trái tim tan chảy.',
  'Nhìn hộp quà này có ai tin giá chỉ bằng 2 ly trà sữa mỗi tuần không?',
  'Cảnh báo: 3 món quà tối kỵ tuyệt đối không nên tặng người yêu mới quen.',
  'Bí kíp gói quà chuẩn boutique 5 sao chỉ mất 90 giây tại nhà.',
  'Đây là lý do 1.200 cặp đôi đã đặt trước bộ quà Valentine Lumina từ tuần trước.',
  'Chỉ còn 7 ngày nữa tới 14/2 — bạn đã chốt quà hay vẫn đang "để mai tính"?',
  'Comment "1402" để nhận ngay bộ 10 gợi ý quà Valentine theo đúng ngân sách của bạn!',
];

export const DEMO_SCHEDULE: SchedulePost[] = [
  {
    id: 'sch-1',
    day: 'T2',
    time: '08:30',
    channel: 'Facebook',
    title: '99% đàn ông tặng quà Valentine 2026 sai ở bước này',
    angle: 'Bí mật tâm lý chọn quà chạm cảm xúc',
    format: 'Bài dài Storytelling + Banner Sang trọng',
    status: 'published',
    publishedUrl: 'https://facebook.com/luminagift.vn/posts/104291',
    publishedAt: 'Hôm nay, 08:30',
    engagement: { likes: 428, comments: 67, shares: 39 },
  },
  {
    id: 'sch-2',
    day: 'T3',
    time: '12:15',
    channel: 'Threads',
    title: 'Đừng mua gấu bông công nghiệp nữa — 3 gợi ý tinh tế dưới 500K',
    angle: 'Gợi ý quà thực tế',
    format: 'Thread ngắn gây tranh luận',
    status: 'published',
    publishedUrl: 'https://threads.net/@luminagift.vn/post/C9valentine26',
    publishedAt: 'Hôm qua, 12:15',
    engagement: { likes: 312, comments: 84, shares: 22 },
  },
  {
    id: 'sch-3',
    day: 'T4',
    time: '19:30',
    channel: 'Instagram',
    title: 'Checklist 5 phút chọn quà Valentine theo tính cách người yêu',
    angle: 'Carousel & Reels 9:16',
    format: 'Video Viral 45s + Hashtag',
    status: 'scheduled',
  },
  {
    id: 'sch-4',
    day: 'T5',
    time: '20:00',
    channel: 'Facebook',
    title: 'So sánh quà Valentine truyền thống vs Quà khắc tên cá nhân hóa',
    angle: 'So sánh trực diện A/B',
    format: 'Ảnh đôi + Poll tương tác',
    status: 'scheduled',
  },
  {
    id: 'sch-5',
    day: 'T6',
    time: '11:45',
    channel: 'Threads',
    title: 'Độc thân 14/2 thì tự thưởng gì cho sang?',
    angle: 'Xu hướng Self-Love 2026',
    format: 'Thread tương tác nhanh',
    status: 'scheduled',
  },
  {
    id: 'sch-6',
    day: 'T7',
    time: '18:00',
    channel: 'Instagram',
    title: 'Unboxing ASMR hộp quà lụa đỏ Valentine 2026',
    angle: 'Trải nghiệm thị giác & âm thanh',
    format: 'Reels 9:16 Caption Pop',
    status: 'draft',
  },
  {
    id: 'sch-7',
    day: 'CN',
    time: '20:30',
    channel: 'Facebook',
    title: 'Cảnh báo hết suất khắc tên sớm — Ưu đãi đặt trước 35%',
    angle: 'Khan hiếm & Chốt đơn cuối tuần',
    format: 'Bài bán hàng + CTA Inbox',
    status: 'draft',
  },
];

export const DEMO_OUTLINE: ArticleOutline = {
  hook: 'Đừng mua hoa hồng công nghiệp Valentine 2026 nữa nếu bạn không muốn món quà bị lãng quên chỉ sau 48 giờ!',
  bodyPoints: [
    'Nỗi đau thực tế: 7/10 người chi 1-2 triệu mua quà vội ngày 13/2 nhưng người nhận chỉ cười xã giao vì món quà thiếu dấu ấn riêng.',
    'Sự thật tâm lý: Điều khiến nửa kia nhớ mãi không phải bảng giá, mà là cảm giác "anh ấy/cô ấy thực sự hiểu mình".',
    'Giải pháp 3 lớp của Bộ Quà Valentine 2026: (1) Nến thơm tinh dầu Pháp lưu hương 40 giờ, (2) Thiệp khắc tên & thông điệp riêng, (3) Hộp lụa đỏ champagne mở ra là muốn quay story ngay.',
    'Bằng chứng thực tế: Hơn 1.240 cặp đôi đã đặt sớm tuần này với tỷ lệ phản hồi 5 sao đạt 98.6%.',
  ],
  cta: 'Comment "1402" hoặc nhắn tin ngay để Lumina Gift Studio tư vấn set quà đúng gu theo ngân sách từ 390K + tặng khắc tên miễn phí hôm nay!',
  toneNote: 'Giọng gần gũi, chân thành, nhấn nhịp câu ngắn, tránh quảng cáo phô trương.',
};

export const DEMO_ARTICLE_PACK: ArticlePack = {
  facebook: `Đừng mua hoa hồng công nghiệp Valentine 2026 nữa nếu bạn không muốn món quà bị bỏ xó chỉ sau 48 giờ!

Có một sự thật ít ai nói thẳng: rất nhiều người sẵn sàng chi 1–2 triệu vào tối 13/2, nhưng cuối cùng lại nhận về cái gật đầu lịch sự. Không phải vì bạn không đủ chân thành, mà vì món quà thiếu một thứ duy nhất: DẤU ẤN CÁ NHÂN.

Phụ nữ (và cả đàn ông) năm 2026 không còn ấn tượng với những hộp quà đại trà mua vội ngoài phố. Thứ khiến người ấy nhớ cả năm là khoảnh khắc mở hộp và thấy tên mình, mùi hương mình thích và một lời nhắn đúng khoảnh khắc hai người từng đi qua.

Đó là lý do Bộ Quà Lụa Đỏ Valentine 2026 của Lumina Gift Studio tập trung vào 3 chi tiết nhỏ nhưng "ăn điểm" tuyệt đối:
• Nến thơm tinh dầu thiên nhiên lưu hương suốt 40 giờ — mỗi lần thắp là nhớ tới bạn.
• Tấm thiệp lụa ép kim in riêng lời chúc của hai người, giữ mãi như kỷ vật.
• Hộp quà bọc ruy-băng champagne cao cấp, mở hộp là chỉ muốn quay Story khoe ngay.

Hơn 1.240 khách hàng đã chốt đơn đặt trước trong tuần này để giữ suất khắc tên miễn phí và tránh kẹt ship sát lễ.

Comment "1402" bên dưới hoặc nhắn tin cho Lumina Gift Studio để nhận ngay bảng gợi ý quà chuẩn gu theo ngân sách từ 390K nhé!`,
  threads: `Sự thật hơi phũ mùa Valentine 2026: 7/10 bó hoa mua vội tối 13/2 sẽ héo sau 48 tiếng, còn hộp quà khắc tên + nến thơm tinh dầu 490K thì người yêu bạn khoe Story cả tuần.

Đừng chỉ mua cho xong — hãy tặng thứ gì đó khiến họ thấy bạn thực sự để tâm.

Ai đang bí ý tưởng quà 14/2 theo ngân sách dưới 500K thả chấm "." mình gửi checklist chọn quà chuẩn gu liền 👇`,
  instagram: `Valentine 2026: Chọn tinh tế thay vì vội vàng ✨

Không cần món quà đắt đỏ nhất — chỉ cần hộp quà mở ra là thấy đúng tên mình, đúng mùi hương mình yêu và một câu chúc không đụng hàng.

Bộ sưu tập Lụa Đỏ Valentine 2026 từ Lumina Gift Studio:
→ Nến thơm tinh dầu lưu hương 40h
→ Thiệp ép kim cá nhân hóa tên 2 bạn
→ Miễn phí gói lụa champagne & giao hẹn giờ

Lưu bài này lại để không cuống vào tối 13/2, hoặc nhắn tin "1402" để nhận ưu đãi đặt sớm 20% hôm nay!`,
  hashtags: [
    '#Valentine2026',
    '#QuaTangValentine',
    '#LuminaGiftStudio',
    '#QuaTangCaNhanHoa',
    '#GoiYQua1402',
    '#Ping24hMedia',
  ],
  qualityScore: 92,
  spellingOk: true,
  ctaOk: true,
  toneMatch: true,
  auditSummary:
    'Hook 3 giây đầu đánh trúng tâm lý rất mạnh, cấu trúc Hook-Body-CTA mạch lạc, không lỗi chính tả tiếng Việt, CTA có từ khóa "1402" kích thích bình luận tốt.',
  auditIssues: [
    'Gợi ý thêm thời hạn cụ thể cho ưu đãi khắc tên miễn phí (VD: trước 22h ngày 11/2) để tăng tốc độ chốt đơn.',
  ],
  revisionCount: 1,
};

export const DEMO_BANNER_PACK: BannerPack = {
  style: 'luxury',
  headline: 'VALENTINE 2026: TẶNG ĐÚNG GU',
  subheadline: 'Hộp quà lụa đỏ khắc tên riêng — Lưu giữ cảm xúc 365 ngày',
  ctaText: 'Comment "1402" nhận ưu đãi',
  bgImage: GENERATED_ASSETS.luxuryValentine,
  accentColor: '#EF4444',
  showLogo: true,
  visionScore: 94,
  visionNotes:
    'Chữ tiếng Việt có dấu hiển thị sắc nét, không lỗi font hay cắt mép. Độ tương phản chữ/nền đạt chuẩn >7:1 nhờ lớp scrim mềm. Logo và tên thương hiệu bố trí hài hòa.',
  textLegible: true,
  sharpnessOk: true,
  brandConsistent: true,
  revisionCount: 1,
  dataUrl: '',
};

export interface VideoEditPresetSpec {
  id: VideoEditPresetId;
  name: string;
  tagline: string;
  industry: string;
  fontColor: string;
  highlightColor: string;
  bgBoxColor: string;
  textTransform: 'uppercase' | 'none';
  strokeColor: string;
  zoomScale: number;
  badgeStyle: string;
}

export const VIDEO_EDIT_PRESETS: VideoEditPresetSpec[] = [
  {
    id: 'caption_pop',
    name: 'Caption Pop',
    tagline: 'Chữ to bật nảy từng từ, từ khóa vàng rực cực hút mắt TikTok',
    industry: 'Bán hàng',
    fontColor: '#FFFFFF',
    highlightColor: '#FACC15',
    bgBoxColor: 'rgba(15, 23, 42, 0.72)',
    textTransform: 'uppercase',
    strokeColor: '#0F172A',
    zoomScale: 1.12,
    badgeStyle: 'Năng động',
  },
  {
    id: 'ant_lon',
    name: 'Ant Lớn',
    tagline: 'Tiêu đề đậm cỡ đại, nhịp cắt nhanh dứt khoát cho video Hook mạnh',
    industry: 'Bán hàng',
    fontColor: '#FFFFFF',
    highlightColor: '#FB923C',
    bgBoxColor: 'rgba(239, 68, 68, 0.85)',
    textTransform: 'uppercase',
    strokeColor: '#000000',
    zoomScale: 1.15,
    badgeStyle: 'Hook mạnh',
  },
  {
    id: 'max_vfx',
    name: 'Max VFX',
    tagline: 'Hiệu ứng Zoom In 110% liên tục, Pop SFX và B-roll xen kẽ mỗi 4s',
    industry: 'Làm đẹp',
    fontColor: '#F8FAFC',
    highlightColor: '#38BDF8',
    bgBoxColor: 'rgba(2, 6, 23, 0.78)',
    textTransform: 'uppercase',
    strokeColor: '#020617',
    zoomScale: 1.14,
    badgeStyle: 'Kỹ xảo',
  },
  {
    id: 'expert_talk',
    name: 'Expert Talk',
    tagline: 'Phụ đề gọn gàng 2 dòng ở 1/3 dưới, font sạch cho chuyên gia chia sẻ',
    industry: 'Giáo dục',
    fontColor: '#F8FAFC',
    highlightColor: '#FDE047',
    bgBoxColor: 'rgba(15, 23, 42, 0.65)',
    textTransform: 'none',
    strokeColor: '#0F172A',
    zoomScale: 1.06,
    badgeStyle: 'Chuyên gia',
  },
  {
    id: 'vong_do_sach',
    name: 'Vòng Đỏ Sạch',
    tagline: 'Khung nhấn viền đỏ Ping24h nổi bật thông số & cảnh báo sai lầm',
    industry: 'Tài chính',
    fontColor: '#FFFFFF',
    highlightColor: '#EF4444',
    bgBoxColor: 'rgba(15, 23, 42, 0.82)',
    textTransform: 'uppercase',
    strokeColor: '#0F172A',
    zoomScale: 1.1,
    badgeStyle: 'Cảnh báo',
  },
  {
    id: 'toi_gian_sang',
    name: 'Tối Giản Sang',
    tagline: 'Chữ trắng mảnh tinh tế, nền mờ thanh lịch chuẩn thương hiệu cao cấp',
    industry: 'Làm đẹp',
    fontColor: '#F8FAFC',
    highlightColor: '#F59E0B',
    bgBoxColor: 'rgba(15, 23, 42, 0.48)',
    textTransform: 'none',
    strokeColor: 'rgba(0,0,0,0.6)',
    zoomScale: 1.04,
    badgeStyle: 'Luxury',
  },
  {
    id: 'walk_and_talk',
    name: 'Walk and Talk',
    tagline: 'Tự nhiên như vlog đi dạo kể chuyện, phụ đề nhịp trò chuyện gần gũi',
    industry: 'Giáo dục',
    fontColor: '#FFFFFF',
    highlightColor: '#4ADE80',
    bgBoxColor: 'rgba(15, 23, 42, 0.58)',
    textTransform: 'none',
    strokeColor: '#0F172A',
    zoomScale: 1.08,
    badgeStyle: 'Đời thường',
  },
  {
    id: 'chuyen_gia_sang',
    name: 'Chuyên Gia Tone Sáng',
    tagline: 'Hộp chữ nền sáng chữ đậm siêu dễ đọc trên màn hình điện thoại ngoài trời',
    industry: 'BĐS',
    fontColor: '#0F172A',
    highlightColor: '#DC2626',
    bgBoxColor: 'rgba(255, 255, 255, 0.92)',
    textTransform: 'none',
    strokeColor: 'transparent',
    zoomScale: 1.06,
    badgeStyle: 'Sáng rõ',
  },
  {
    id: 'vani',
    name: 'Vani',
    tagline: 'Tông kem ấm áp, mềm mại cho storytelling, quà tặng & lifestyle',
    industry: 'Bán hàng',
    fontColor: '#FEF3C7',
    highlightColor: '#FBBF24',
    bgBoxColor: 'rgba(41, 37, 36, 0.7)',
    textTransform: 'none',
    strokeColor: '#1C1917',
    zoomScale: 1.05,
    badgeStyle: 'Ấm áp',
  },
];

export const MUSIC_TRACKS = [
  'Lo-fi Storytelling (Không bản quyền - Nhẹ nhàng)',
  'Upbeat Viral Pop (Không bản quyền - Năng lượng)',
  'Luxury Piano Ambient (Không bản quyền - Sang trọng)',
  'Tech Motivation Beat (Không bản quyền - Chuyên gia)',
  'Acoustic Warm Valentine (Không bản quyền - Cảm xúc)',
];

export function buildSubtitlesFromText(
  text: string,
  durationSec: number,
  keywords: string[] = ['đừng', '99%', 'sai lầm', 'valentine', 'bí mật', 'follow', 'comment', 'lưu lại', 'miễn phí']
): SubtitleWord[] {
  const rawWords = text
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .filter(Boolean);

  if (rawWords.length === 0) return [];
  const step = Math.max(0.22, (durationSec - 3.5) / rawWords.length);
  const lowerKeys = keywords.map((k) => k.toLowerCase());

  return rawWords.map((word, idx) => {
    const clean = word.toLowerCase().replace(/[.,!?:;"'()]/g, '');
    const isKeyword =
      lowerKeys.some((k) => clean.includes(k) || k.includes(clean)) ||
      /\d+%?/.test(word);
    return {
      id: `w-${idx}`,
      text: word,
      start: Number((idx * step).toFixed(2)),
      end: Number(((idx + 1) * step).toFixed(2)),
      isKeyword,
    };
  });
}

const DEMO_VIDEO_FULL_SCRIPT =
  'Đừng mua hoa hồng công nghiệp Valentine 2026 nếu không muốn mất điểm! 99% người tặng quà mắc sai lầm chi tiền triệu nhưng vẫn bị chê hời hợt. Bí mật là người nhận chỉ nhớ mãi món quà mang dấu ấn riêng của hai bạn. Bộ quà lụa đỏ khắc tên cùng nến thơm tinh dầu lưu hương 40 giờ đang được 1.240 cặp đôi chọn trước. Follow để xem tiếp và Comment 1402 để nhận bảng gợi ý quà miễn phí ngay hôm nay!';

export const DEMO_VIDEO_PROJECT: VideoProject = {
  sourceType: 'ai_generated',
  rawVideoUrl: null,
  title: 'Đừng mua hoa hồng Valentine 2026 nếu không muốn mất điểm!',
  topic: 'Chiến dịch Quà Tặng Valentine 2026 - Bí kíp chọn quà tinh tế',
  format: 'Hook Mạnh',
  voice: 'Nữ Nam',
  speed: 1.1,
  duration: 45,
  aspectRatio: '9:16',
  preset: 'caption_pop',
  musicTrack: MUSIC_TRACKS[1],
  musicDuckingDb: -20,
  zoomEmphasis: true,
  popVfx: true,
  brollEnabled: true,
  brollImage: GENERATED_ASSETS.videoBrollStudio,
  silenceCutCount: 7,
  fillerCutCount: 5,
  trimStart: 0,
  trimEnd: 45,
  fontColor: '#FFFFFF',
  highlightColor: '#FACC15',
  fontFamily: 'Be Vietnam Pro',
  subtitles: buildSubtitlesFromText(DEMO_VIDEO_FULL_SCRIPT, 45),
  segments: [
    {
      range: '0-3s',
      phase: 'Hook Mạnh',
      visual: 'Chữ to vàng nổi bật + Zoom In 110% + Pop SFX',
      voiceover: 'Đừng mua hoa hồng công nghiệp Valentine 2026 nếu không muốn mất điểm!',
    },
    {
      range: '3-10s',
      phase: 'Chạm Nỗi Đau',
      visual: 'B-roll đối lập bó hoa héo vs hộp quà tinh tế',
      voiceover: '99% người tặng quà mắc sai lầm chi tiền triệu nhưng vẫn bị chê hời hợt.',
    },
    {
      range: '10-40s',
      phase: 'Giải Pháp & Bằng Chứng',
      visual: 'Cận cảnh mở hộp lụa đỏ, nến thơm & thiệp khắc tên + số liệu 1.240 cặp đôi',
      voiceover:
        'Bí mật là người nhận chỉ nhớ mãi món quà mang dấu ấn riêng của hai bạn. Bộ quà lụa đỏ khắc tên cùng nến thơm tinh dầu lưu hương 40 giờ đang được 1.240 cặp đôi chọn trước.',
    },
    {
      range: '40-60s',
      phase: 'CTA & End Screen',
      visual: 'End Screen: Logo + Lumina Gift Studio + Nút Follow nổi bật',
      voiceover: 'Follow để xem tiếp và Comment 1402 để nhận bảng gợi ý quà miễn phí ngay hôm nay!',
    },
  ],
  viralScore: {
    hook: 94,
    subtitle: 93,
    cta: 91,
    total: 93,
  },
};

export const DEMO_WEEKLY_ANALYTICS = [
  { day: 'T2', baiViet: 4, video: 2, luotXem: 8400, duyetDat: 92 },
  { day: 'T3', baiViet: 5, video: 3, luotXem: 12600, duyetDat: 95 },
  { day: 'T4', baiViet: 6, video: 3, luotXem: 15900, duyetDat: 90 },
  { day: 'T5', baiViet: 5, video: 4, luotXem: 21400, duyetDat: 96 },
  { day: 'T6', baiViet: 7, video: 4, luotXem: 27800, duyetDat: 94 },
  { day: 'T7', baiViet: 6, video: 5, luotXem: 34200, duyetDat: 97 },
  { day: 'CN', baiViet: 8, video: 5, luotXem: 41500, duyetDat: 96 },
];

export const DEMO_LIBRARY_RECORDS: ContentPackRecord[] = [
  {
    id: 'pack-valentine-2026',
    createdAt: '10/12/2026 08:30',
    topic: 'Chiến dịch Quà Tặng Valentine 2026 - Bí kíp chọn quà tinh tế',
    brandName: 'Lumina Gift Studio',
    channel: 'Đa kênh',
    status: 'published',
    articles: DEMO_ARTICLE_PACK,
    banner: DEMO_BANNER_PACK,
    videoTitle: DEMO_VIDEO_PROJECT.title,
    videoFormat: 'Hook Mạnh',
    publishedLinks: [
      { channel: 'Facebook', url: 'https://facebook.com/luminagift.vn/posts/104291', postedAt: '08:30' },
      { channel: 'Threads', url: 'https://threads.net/@luminagift.vn/post/C9valentine26', postedAt: '08:31' },
      { channel: 'Instagram', url: 'https://instagram.com/p/C9valentine26', postedAt: '08:32' },
    ],
  },
  {
    id: 'pack-selflove-1402',
    createdAt: '09/12/2026 19:00',
    topic: 'Xu hướng Self-Love: Tự tặng quà cho bản thân ngày 14/2',
    brandName: 'Lumina Gift Studio',
    channel: 'Threads',
    status: 'published',
    articles: {
      ...DEMO_ARTICLE_PACK,
      threads:
        'Độc thân ngày 14/2 không có nghĩa là không có quà. Năm 2026, 38% đơn hàng hộp nến tinh dầu của tụi mình đến từ những cô gái tự thưởng cho chính mình sau một năm làm việc hết mình. Bạn xứng đáng được chiều chuộng trước tiên!',
      qualityScore: 89,
    },
    banner: {
      ...DEMO_BANNER_PACK,
      style: 'minimal',
      headline: 'TỰ THƯỞNG CHO CHÍNH MÌNH',
      subheadline: 'Hộp nến tinh dầu Self-Love 2026 — Nâng niu cảm xúc mỗi tối',
      bgImage: GENERATED_ASSETS.minimalCoach,
    },
    videoTitle: 'Độc thân 14/2 thì tự thưởng hộp quà gì cho sang?',
    videoFormat: 'Kể Chuyện',
    publishedLinks: [
      { channel: 'Threads', url: 'https://threads.net/@luminagift.vn/post/C8selflove', postedAt: '19:00' },
    ],
  },
  {
    id: 'pack-flashsale-early',
    createdAt: '08/12/2026 11:20',
    topic: 'Mẹo đặt quà sớm trước 7 ngày tiết kiệm 35% chi phí',
    brandName: 'Lumina Gift Studio',
    channel: 'Instagram',
    status: 'needs_review',
    articles: {
      ...DEMO_ARTICLE_PACK,
      qualityScore: 78,
      auditSummary: 'Cần bổ sung mốc giờ kết thúc ưu đãi rõ ràng hơn trước khi đăng tự động.',
    },
    banner: {
      ...DEMO_BANNER_PACK,
      style: 'vibrant',
      headline: 'ĐẶT SỚM GIẢM NGAY 35%',
      subheadline: 'Miễn phí khắc tên riêng & giao hẹn giờ đúng ngày 14/2',
      bgImage: GENERATED_ASSETS.vibrantEcommerce,
    },
    videoTitle: 'Đừng đợi tối 13/2 mới đặt quà nếu không muốn mất thêm 200K!',
    videoFormat: 'Top 5 / List',
    publishedLinks: [],
  },
];

export interface TrendRadarItem {
  id: string;
  season: string;
  title: string;
  channelFocus: string;
  insight: string;
  topicPrompt: string;
}

export const TREND_RADAR_2026_2027: TrendRadarItem[] = [
  {
    id: 'tr-noel-2026',
    season: 'Đỉnh điểm Tháng 12/2026',
    title: 'Quà Noel & Flash Sale Chốt Năm 2026',
    channelFocus: 'TikTok 9:16 + Facebook',
    insight: 'Khách tìm quà gấp trước 24/12 tăng 3.4x — ưu tiên Hook giao hỏa tốc 2h & combo tiết kiệm.',
    topicPrompt: 'Chiến dịch Quà Giáng Sinh & Xả Kho Cuối Năm 2026 - Giao hỏa tốc 2 giờ chốt đơn tự động',
  },
  {
    id: 'tr-tet-2027',
    season: 'Đón sóng Tết 2027',
    title: 'Bộ Quà Tết Tinh Tế & Kế Hoạch Tài Chính Đầu Năm',
    channelFocus: 'Facebook + Instagram Carousel',
    insight: 'Nhu cầu đặt quà biếu doanh nghiệp & gia đình bắt đầu bùng nổ sớm từ cuối tháng 12.',
    topicPrompt: 'Xu hướng Quà Tết 2027 tinh tế dưới 700K — 3 tiêu chí chọn quà biếu ghi điểm tuyệt đối',
  },
  {
    id: 'tr-threads-debate',
    season: 'Trend Định Dạng 2026–2027',
    title: 'Threads Quan Điểm Ngược (Micro-Debate)',
    channelFocus: 'Threads · Tương tác tự nhiên',
    insight: 'Bài ngắn 3-5 dòng nêu góc nhìn thẳng thắn đạt lượng reply cao gấp 4.2x bài giới thiệu sản phẩm thuần.',
    topicPrompt: 'Góc nhìn ngược: Vì sao 90% người làm content 1 mình kiệt sức vì đăng sai khung giờ & thiếu hệ thống',
  },
  {
    id: 'tr-valentine-demo',
    season: 'Dữ Liệu Mẫu Chuẩn',
    title: 'Chiến Dịch Quà Tặng Valentine 2026',
    channelFocus: 'Đa kênh FB · Threads · IG',
    insight: 'Bộ dữ liệu mẫu chuẩn đầy đủ 10 Angle, 20 Hook, Banner lụa đỏ & Video 45s sẵn sàng kiểm thử ngay.',
    topicPrompt: 'Chiến dịch Quà Tặng Valentine 2026 - Bí kíp chọn quà tinh tế',
  },
];

