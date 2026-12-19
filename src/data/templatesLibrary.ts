import { BannerStyle } from '../types';
import { GENERATED_ASSETS } from './demoData';

export type TemplateIndustry = 'Bán hàng' | 'BĐS' | 'Làm đẹp' | 'Giáo dục' | 'Tài chính';

export interface HookTemplate {
  id: string;
  industry: TemplateIndustry;
  text: string;
  type: string;
}

export interface CaptionTemplate {
  id: string;
  industry: TemplateIndustry;
  title: string;
  body: string;
  channel: 'Facebook' | 'Threads' | 'Instagram';
}

export interface BannerTemplate {
  id: string;
  industry: TemplateIndustry;
  name: string;
  style: BannerStyle;
  headline: string;
  subheadline: string;
  ctaText: string;
  bgImage: string;
  accentColor: string;
}

export const TEMPLATE_INDUSTRIES: TemplateIndustry[] = [
  'Bán hàng',
  'BĐS',
  'Làm đẹp',
  'Giáo dục',
  'Tài chính',
];

// 50 Mẫu Hook (10 mẫu mỗi ngành x 5 ngành)
export const HOOK_TEMPLATES: HookTemplate[] = [
  // Bán hàng (10)
  { id: 'h-bh-1', industry: 'Bán hàng', type: 'Cảnh báo', text: 'Đừng mua [Sản phẩm] nếu bạn chưa kiểm tra 3 chi tiết nhỏ này!' },
  { id: 'h-bh-2', industry: 'Bán hàng', type: 'Số liệu sốc', text: '99% khách mua online mắc sai lầm này khiến tiền mất tật mang.' },
  { id: 'h-bh-3', industry: 'Bán hàng', type: 'So sánh', text: 'Cùng giá 399K, tại sao sản phẩm bên phải lại cháy hàng 5 lần trong tháng?' },
  { id: 'h-bh-4', industry: 'Bán hàng', type: 'Hậu trường', text: '2 giờ sáng đóng 120 đơn hàng mà không tốn 1 đồng chạy quảng cáo nhờ bí mật này.' },
  { id: 'h-bh-5', industry: 'Bán hàng', type: 'Tò mò', text: 'Món đồ dưới 300K nhưng ai bước vào nhà bạn cũng hỏi mua ở đâu!' },
  { id: 'h-bh-6', industry: 'Bán hàng', type: 'Đánh nỗi đau', text: 'Đừng để đến sát lễ mới đặt quà nếu không muốn trả phí ship đắt hơn cả quà.' },
  { id: 'h-bh-7', industry: 'Bán hàng', type: 'Chứng thực', text: 'Chúng tôi đã hỏi 200 khách mua lại lần 3 — câu trả lời số 2 sẽ khiến bạn bất ngờ.' },
  { id: 'h-bh-8', industry: 'Bán hàng', type: 'Tiết kiệm', text: 'Bỏ ngay thói quen mua rời rạc, combo này giúp bạn tiết kiệm 420K mỗi tháng.' },
  { id: 'h-bh-9', industry: 'Bán hàng', type: 'Trải nghiệm', text: 'Test thực tế sau 30 ngày dùng liên tục: Đáng tiền hay chỉ là lời quảng cáo?' },
  { id: 'h-bh-10', industry: 'Bán hàng', type: 'Khan hiếm', text: 'Chỉ còn đúng 25 suất khắc tên miễn phí hôm nay — lưu ngay kẻo lỡ!' },

  // BĐS (10)
  { id: 'h-bds-1', industry: 'BĐS', type: 'Cảnh báo', text: 'Đừng đặt cọc mua nhà năm 2026 nếu chưa kiểm tra 4 dòng chữ nhỏ trên sổ đỏ này!' },
  { id: 'h-bds-2', industry: 'BĐS', type: 'Số liệu', text: '90% người mua nhà lần đầu lỗ ngay khi ký hợp đồng vì bỏ qua phép tính lãi suất này.' },
  { id: 'h-bds-3', industry: 'BĐS', type: 'Bí mật', text: 'Khu vực cách trung tâm 20 phút nhưng giá vẫn đang thấp hơn mặt bằng chung 28%.' },
  { id: 'h-bds-4', industry: 'BĐS', type: 'So sánh', text: 'Có 1,5 tỷ trong tay: Mua chung cư cho thuê hay đất nền vùng ven sẽ thắng trong 3 năm tới?' },
  { id: 'h-bds-5', industry: 'BĐS', type: 'Đàm phán', text: '3 câu hỏi giúp bạn thương lượng giảm ngay 150-300 triệu khi đi xem nhà thực tế.' },
  { id: 'h-bds-6', industry: 'BĐS', type: 'Pháp lý', text: 'Cảnh báo: 5 dấu hiệu dự án dễ dính quy hoạch treo mà môi giới ít khi nói thẳng.' },
  { id: 'h-bds-7', industry: 'BĐS', type: 'Dòng tiền', text: 'Cách biến căn hộ 2 phòng ngủ thành cỗ máy tạo dòng tiền đều 14 triệu/tháng.' },
  { id: 'h-bds-8', industry: 'BĐS', type: 'Checklist', text: 'Lưu ngay 7 tiêu chí chọn căn hộ không bị mất giá sau 5 năm sử dụng.' },
  { id: 'h-bds-9', industry: 'BĐS', type: 'Thực tế', text: 'Đừng nghe phối cảnh 3D — hãy nhìn hiện trạng hạ tầng thực tế quanh khu này lúc 7h sáng!' },
  { id: 'h-bds-10', industry: 'BĐS', type: 'Đầu tư', text: 'Lương 25 triệu/tháng vẫn mua được nhà Sài Gòn mà không áp lực trả nợ nhờ công thức 30-40-30.' },

  // Làm đẹp (10)
  { id: 'h-ld-1', industry: 'Làm đẹp', type: 'Cảnh báo', text: 'Đừng bôi serum đắt tiền nữa nếu bạn vẫn rửa mặt sai cách ở bước số 2!' },
  { id: 'h-ld-2', industry: 'Làm đẹp', type: 'Lật tẩy', text: '99% chị em dùng kem chống nắng nhưng da vẫn sạm nám vì thiếu đúng 1 thao tác này.' },
  { id: 'h-ld-3', industry: 'Làm đẹp', type: 'Biến đổi', text: '14 ngày tối giản chu trình skincare từ 7 bước xuống 3 bước — kết quả da căng bóng bất ngờ!' },
  { id: 'h-ld-4', industry: 'Làm đẹp', type: 'Tiết kiệm', text: 'Bỏ ngay 3 món mỹ phẩm tốn tiền vô ích này để da hết mụn ẩn sau 2 tuần.' },
  { id: 'h-ld-5', industry: 'Làm đẹp', type: 'Chuyên gia', text: 'Nhìn bảng thành phần này là biết ngay lọ kem bạn đang dùng có hợp da dầu mụn không.' },
  { id: 'h-ld-6', industry: 'Làm đẹp', type: 'Mẹo nhanh', text: 'Mẹo trang điểm 5 phút cho người bận rộn: Da mịn tự nhiên như không đánh nền.' },
  { id: 'h-ld-7', industry: 'Làm đẹp', type: 'Độ tuổi', text: 'Bước qua tuổi 28, đừng đợi có nếp nhăn mới bắt đầu dưỡng vùng này!' },
  { id: 'h-ld-8', industry: 'Làm đẹp', type: 'So sánh', text: 'Soi dưới đèn UV: Sự khác biệt giữa bôi 1 đốt ngón tay và 2 đốt ngón tay kem chống nắng.' },
  { id: 'h-ld-9', industry: 'Làm đẹp', type: 'Thói quen', text: 'Chỉ cần đổi 1 thói quen trước khi ngủ lúc 22h, sáng dậy da sáng bật 1 tông.' },
  { id: 'h-ld-10', industry: 'Làm đẹp', type: 'Checklist', text: 'Lưu ngay bảng kết hợp hoạt chất Retinol + B5 chuẩn spa không lo bong tróc.' },

  // Giáo dục (10)
  { id: 'h-gd-1', industry: 'Giáo dục', type: 'Cảnh báo', text: 'Đừng học tiếng Anh kiểu chép từ vựng 10 lần nữa nếu bạn không muốn học 5 năm vẫn không nói được!' },
  { id: 'h-gd-2', industry: 'Giáo dục', type: 'Phương pháp', text: '95% học viên tăng gấp đôi tốc độ nhớ bài nhờ áp dụng kỹ thuật 20 phút mỗi tối này.' },
  { id: 'h-gd-3', industry: 'Giáo dục', type: 'Bí kíp', text: 'Cách người bận rộn đi làm 8 tiếng vẫn tự học AI thành thạo chỉ sau 30 ngày.' },
  { id: 'h-gd-4', industry: 'Giáo dục', type: 'Sai lầm', text: '3 cái bẫy khiến bạn mua 10 khóa học online nhưng chưa bao giờ xem hết quá 2 bài.' },
  { id: 'h-gd-5', industry: 'Giáo dục', type: 'Lộ trình', text: 'Nếu được bắt đầu học kỹ năng Content từ con số 0 năm 2026, tôi sẽ làm đúng 4 bước này.' },
  { id: 'h-gd-6', industry: 'Giáo dục', type: 'Tò mò', text: 'Tại sao học sinh top 1% không thức khuya ôn bài nhưng điểm thi lúc nào cũng cao?' },
  { id: 'h-gd-7', industry: 'Giáo dục', type: 'Công cụ', text: '5 câu lệnh AI giúp bạn tóm tắt cuốn sách 300 trang thành sơ đồ tư duy trong 60 giây.' },
  { id: 'h-gd-8', industry: 'Giáo dục', type: 'Thực chiến', text: 'Đừng học lý thuyết suông — làm ngay bài tập 15 phút này để thấy trình độ bật vọt.' },
  { id: 'h-gd-9', industry: 'Giáo dục', type: 'Phụ huynh', text: '3 câu nói của bố mẹ vô tình làm mất động lực tự giác học tập của con.' },
  { id: 'h-gd-10', industry: 'Giáo dục', type: 'Tặng quà', text: 'Comment "LOTRINH" để nhận miễn phí file PDF 30 ngày tự học hiệu quả nhất năm 2026!' },

  // Tài chính (10)
  { id: 'h-tc-1', industry: 'Tài chính', type: 'Cảnh báo', text: 'Đừng để tiền nhàn rỗi nằm im trong tài khoản thanh toán nếu không muốn mất giá mỗi ngày!' },
  { id: 'h-tc-2', industry: 'Tài chính', type: 'Số liệu', text: '99% người trẻ kiếm 20 triệu vẫn hết tiền ngày 25 vì 3 khoản chi "vô hình" này.' },
  { id: 'h-tc-3', industry: 'Tài chính', type: 'Công thức', text: 'Quy tắc chia 4 tài khoản tự động giúp tôi tiết kiệm được 100 triệu đầu tiên trong 14 tháng.' },
  { id: 'h-tc-4', industry: 'Tài chính', type: 'Lãi kép', text: 'Chỉ cần trích 2 triệu/tháng đều đặn, sức mạnh lãi kép sau 10 năm sẽ khiến bạn bất ngờ.' },
  { id: 'h-tc-5', industry: 'Tài chính', type: 'Cạm bẫy', text: 'Sự thật về thẻ tín dụng: Công cụ kiếm tiền cho người kỷ luật hay cái bẫy nợ cho người bốc đồng?' },
  { id: 'h-tc-6', industry: 'Tài chính', type: 'Đầu tư', text: '3 nguyên tắc sống còn cho người mới bước chân vào thị trường đầu tư với vốn dưới 50 triệu.' },
  { id: 'h-tc-7', industry: 'Tài chính', type: 'So sánh', text: 'Gửi tiết kiệm ngân hàng vs Mua vàng tích lũy vs Quỹ mở: Kênh nào an toàn nhất 2026?' },
  { id: 'h-tc-8', industry: 'Tài chính', type: 'Quỹ dự phòng', text: 'Trước khi nghĩ đến làm giàu, hãy kiểm tra xem bạn đã có quỹ khẩn cấp 6 tháng chưa!' },
  { id: 'h-tc-9', industry: 'Tài chính', type: 'Tư duy', text: 'Sự khác biệt lớn nhất giữa người có thu nhập cao và người thực sự tự do tài chính.' },
  { id: 'h-tc-10', industry: 'Tài chính', type: 'Template', text: 'Comment "SHEET" để nhận ngay bảng quản lý thu chi cá nhân tự động tính toán miễn phí!' },
];

// 50 Mẫu Caption (10 mỗi ngành x 5 ngành)
const CAPTION_SEEDS: Record<TemplateIndustry, { title: string; channel: 'Facebook' | 'Threads' | 'Instagram'; body: string }[]> = {
  'Bán hàng': [
    { title: 'Kể chuyện khách hàng chốt đơn', channel: 'Facebook', body: 'Hôm qua có một vị khách nhắn cho shop lúc 11h đêm: "Em ơi gấp quá, mai kỷ niệm mà anh chưa biết tặng gì". Chỉ mất 5 phút tư vấn đúng gu, sáng nay hộp quà khắc tên đã giao tận tay. Đôi khi thứ khách cần không phải món đồ rẻ nhất, mà là người giải quyết nỗi lo kịp lúc. Comment "TUVAN" để shop hỗ trợ ngay nhé!' },
    { title: 'So sánh trực diện trước - sau', channel: 'Instagram', body: 'Cùng một ngân sách nhưng cảm xúc khác hoàn toàn ✨ Chọn sự tinh tế được cá nhân hóa thay vì món quà đại trà. Lưu lại ngay cho dịp sắp tới của bạn! #QuaTangTinhTe #BanHangOnline' },
    { title: 'Thread ngắn gây tranh luận', channel: 'Threads', body: 'Thật lòng nhé: Bạn thích nhận một bó hoa to chụp ảnh 5 phút hay một hộp quà thiết thực dùng được cả năm? Để lại lựa chọn bên dưới xem phe nào đông hơn 👇' },
    { title: 'Bí mật hậu trường đóng gói', channel: 'Facebook', body: 'Mỗi hộp quà rời khỏi xưởng đều đi qua 3 bước kiểm tra kỹ lưỡng: chống sốc, thơm dịu và thiệp viết tay không lem mực. Nhìn đơn giản nhưng đó là lý do 85% khách quay lại mua lần 2.' },
    { title: 'Ưu đãi đặt sớm có giới hạn', channel: 'Instagram', body: 'Chỉ còn 48 giờ cho suất khắc tên miễn phí + freeship hỏa tốc nội thành 🚀 Đừng đợi nước đến chân mới nhảy nhé. Nhắn tin "UUDai" để giữ suất ngay hôm nay!' },
    { title: 'Giải đáp 3 câu hỏi thường gặp', channel: 'Facebook', body: '3 câu khách hay hỏi nhất trước khi đặt hàng:\n1. Có được kiểm tra hàng trước khi thanh toán không? -> 100% ĐƯỢC.\n2. Đặt hôm nay bao lâu nhận được? -> Nội thành 2-4h, tỉnh 2-3 ngày.\n3. Có đổi trả nếu lỗi vận chuyển không? -> Đổi mới trong 24h không tốn phí.' },
    { title: 'Feedback thực tế từ khách', channel: 'Threads', body: 'Sáng mở máy đọc tin nhắn khách khen "Mở hộp ra thơm xỉu, người yêu khoe khắp công ty" mà tỉnh cả ngủ. Cảm ơn mọi người luôn tin tưởng những sản phẩm làm bằng tâm!' },
    { title: 'Checklist chọn quà 30 giây', channel: 'Instagram', body: 'Lưu ngay công thức chọn quà không bao giờ trượt:\n• Thích tối giản -> Tông trắng/kem + nến gỗ\n• Thích lãng mạn -> Lụa đỏ + tinh dầu hoa hồng\n• Thích thực tế -> Phụ kiện khắc tên dùng mỗi ngày.' },
    { title: 'Tâm sự chủ shop 1 mình', channel: 'Facebook', body: 'Làm shop một mình vừa lo nhập hàng, vừa chăm khách, vừa nghĩ content mỗi ngày từng khiến mình kiệt sức. Từ ngày chuẩn hóa quy trình lên lịch content tự động trước cả tuần, doanh thu tăng đều mà tối vẫn được ngủ ngon.' },
    { title: 'Kêu gọi gom đơn cuối tuần', channel: 'Threads', body: 'Cuối tuần này shop mở 30 suất combo tiết kiệm 25% cho các bạn đặt trước lịch giao tuần sau. Ai cần chốt nhanh nhắn mình gửi bảng màu liền nhé!' },
  ],
  'BĐS': [
    { title: 'Phân tích hạ tầng thực tế', channel: 'Facebook', body: 'Đừng chỉ nhìn giá bán hiện tại — hãy nhìn tuyến đường đang thi công cách dự án 800m. Trong bất động sản, giá trị tăng bền vững nhất luôn đến từ hạ tầng thật và nhu cầu ở thật. Comment "BANDOGIA" để nhận báo cáo khu vực này.' },
    { title: '3 sai lầm vay mua nhà', channel: 'Threads', body: '3 lỗi kinh điển khi vay mua nhà lần đầu:\n1. Vay quá 50% tổng thu nhập hàng tháng\n2. Quên tính biên độ lãi suất thả nổi sau ưu đãi\n3. Không giữ lại quỹ dự phòng tối thiểu 6 tháng trả góp.' },
    { title: 'Checklist pháp lý sổ đỏ', channel: 'Instagram', body: 'Lưu lại 5 điểm cần soi kỹ trên sổ hồng trước khi xuống tiền cọc 📌 Đừng để cảm xúc lấn át lý trí khi giao dịch tài sản tiền tỷ. #BatDongSan2026 #KinhNghiemMuaNha' },
    { title: 'Bài toán dòng tiền cho thuê', channel: 'Facebook', body: 'Căn hộ 2PN giá 2,8 tỷ cho thuê full nội thất 14 triệu/tháng = tỷ suất 6%/năm chưa tính tăng giá tài sản. Quan trọng nhất là tỷ lệ lấp đầy quanh năm đạt 95% nhờ gần cụm văn phòng.' },
    { title: 'So sánh chung cư vs nhà phố', channel: 'Threads', body: 'Gia đình trẻ có 1,2 tỷ vốn tự có nên mua chung cư mới tiện ích đầy đủ hay nhà hẻm nhỏ? Quan điểm của mình: Ưu tiên chất lượng sống và thanh khoản trước, hẻm cụt khó tăng giá lắm.' },
    { title: 'Kỹ thuật đàm phán giảm giá', channel: 'Facebook', body: 'Muốn đàm phán giảm 100-200 triệu mà chủ nhà vẫn vui vẻ? Đừng chê nhà họ xấu — hãy đưa ra phương án thanh toán nhanh, gọn và chứng minh năng lực tài chính sẵn sàng công chứng ngay.' },
    { title: 'Cảnh báo quy hoạch', channel: 'Instagram', body: 'Kiểm tra quy hoạch 1/500 chỉ mất 15 phút nhưng cứu bạn khỏi mất trắng hàng tỷ đồng. Nhắn "QUYHOACH" để mình gửi hướng dẫn tra cứu chính xác.' },
    { title: 'Nhật ký dẫn khách đi xem nhà', channel: 'Facebook', body: 'Hôm nay dẫn hai vợ chồng trẻ đi xem căn thứ 6 mới chốt được căn có ban công đón gió Đông Nam mát rượi. Mua nhà là chuyện cả đời, chậm một tuần mà ngủ ngon mười năm vẫn đáng!' },
    { title: 'Bẫy lãi suất 0%', channel: 'Threads', body: 'Nghe "ân hạn gốc lãi 24 tháng" thấy sướng tai, nhưng bạn đã cộng thử giá bán xem chủ đầu tư đã tính sẵn chi phí lãi vào giá gốc chưa? Luôn so sánh giá thanh toán chuẩn nhé!' },
    { title: 'Cơ hội đầu tư quý mới', channel: 'Facebook', body: 'Tổng hợp 3 phân khúc bất động sản có thanh khoản tốt nhất quý này cho tầm tài chính 2-4 tỷ. Ai cần file so sánh chi tiết diện tích - đơn giá - tỷ suất thuê bình luận "DATA" bên dưới.' },
  ],
  'Làm đẹp': [
    { title: 'Tối giản chu trình skincare', channel: 'Facebook', body: 'Trước đây mình từng bôi 8 lớp mỗi tối nhưng da vẫn bí tắc và lên mụn ẩn. Khi cắt gọn còn đúng 3 bước: Làm sạch dịu nhẹ - Phục hồi B5 - Chống nắng đủ lượng, da khỏe lên rõ rệt sau 21 ngày!' },
    { title: 'Bôi kem chống nắng đủ lượng', channel: 'Instagram', body: 'Nhớ quy tắc 2 đốt ngón tay cho toàn mặt nhé các nàng ☀️ Bôi mỏng quá chỉ số SPF giảm đi một nửa đó! Lưu bài để nhắc bản thân mỗi sáng #SkincareChuanKhoaHoc' },
    { title: 'Thói quen giúp da sáng tự nhiên', channel: 'Threads', body: 'Mỹ phẩm chiếm 60%, còn 40% độ căng bóng của da nằm ở việc thay vỏ gối mỗi tuần và ngủ trước 23h. Thử đúng 14 ngày xem da có khác hẳn không nhé!' },
    { title: 'Giải mã bảng thành phần', channel: 'Facebook', body: 'Da dầu mụn nhìn thấy 3 hoạt chất này trên bao bì thì yên tâm cho vào giỏ: Niacinamide 5%, BHA 2% và Panthenol (B5). Vừa kiềm dầu êm ái, vừa không làm mỏng hàng rào bảo vệ da.' },
    { title: 'Makeup 5 phút đi làm', channel: 'Instagram', body: 'Lịch trình buổi sáng bận rộn? Chỉ cần kem chống nắng nâng tông + chút má hồng kem + son dưỡng có màu là đủ tươi tắn cả ngày dài ✨' },
    { title: 'Chăm sóc vùng cổ & mắt', channel: 'Threads', body: 'Sai lầm phổ biến nhất của tuổi 25+: Chăm mặt cực kỹ nhưng bỏ quên vùng cổ và khóe mắt — hai nơi tố cáo tuổi tác nhanh nhất!' },
    { title: 'Phục hồi da sau treatment', channel: 'Facebook', body: 'Da đang rát đỏ vì dùng Retinol quá liều? Ngưng toàn bộ acid trong 5 ngày, chỉ rửa mặt bằng nước mát và khóa ẩm bằng Ceramide + B5. Da sẽ dịu lại chỉ sau 48 giờ.' },
    { title: 'Checklist đi du lịch không lên mụn', channel: 'Instagram', body: 'Đi chơi đổi nguồn nước rất dễ kích ứng. Nhớ mang theo bông tẩy trang sạch, xịt khoáng dịu da và tuýp chấm mụn mini nhé!' },
    { title: 'Review thực tế sau 30 ngày', channel: 'Facebook', body: 'Không filter, không cà da — đây là kết quả thực tế sau 1 tháng kiên trì dưỡng ẩm và chống nắng đều đặn. Làm đẹp bền vững luôn cần sự kiên nhẫn hơn là thần tốc.' },
    { title: 'Hỏi đáp routine theo loại da', channel: 'Threads', body: 'Bạn đang thuộc tuýp da dầu, da khô hay da hỗn hợp thiên dầu? Comment loại da + 1 vấn đề lớn nhất, mình gợi ý routine tối giản miễn phí bên dưới 👇' },
  ],
  'Giáo dục': [
    { title: 'Phương pháp học 20 phút mỗi tối', channel: 'Facebook', body: 'Đừng cố ép bản thân học 3 tiếng vào cuối tuần rồi bỏ cuộc cả tháng. Chỉ cần 20 phút tập trung sâu mỗi tối bằng kỹ thuật Active Recall, sau 90 ngày bạn sẽ đi xa hơn 90% người khác.' },
    { title: 'Sai lầm mua khóa học không xem', channel: 'Threads', body: 'Mua khóa học mới tạo cảm giác "mình đang tiến bộ" nhưng thực ra chưa có gì thay đổi cho tới khi bạn làm bài tập đầu tiên. Hôm nay mở lại 1 bài học cũ và thực hành ngay 15 phút nhé!' },
    { title: '5 Prompt AI hỗ trợ học tập', channel: 'Instagram', body: 'Biến AI thành gia sư 1-1 miễn phí 24/7 📚 Lưu ngay 5 mẫu câu lệnh giúp tóm tắt tài liệu, tạo flashcard và đặt câu hỏi phản biện cực sắc! #TuHocThongMinh #HocCungAI' },
    { title: 'Lộ trình từ số 0 cho người bận rộn', channel: 'Facebook', body: 'Nếu chỉ có 45 phút mỗi ngày sau giờ làm để học kỹ năng mới: 15 phút học khái niệm cốt lõi, 25 phút làm mini-project thật, 5 phút viết lại điều vừa hiểu bằng ngôn ngữ của mình.' },
    { title: 'Kỹ thuật ghi chú thông minh', channel: 'Threads', body: 'Ghi chép lại nguyên văn slide là cách nhanh nhất để quên sạch sau 3 ngày. Hãy chia trang giấy làm 2 cột: Cột trái ghi câu hỏi, cột phải tự trả lời sau khi gấp sách lại.' },
    { title: 'Tư duy học để làm ra kết quả', channel: 'Facebook', body: 'Thước đo của việc học không phải bạn đã đọc bao nhiêu cuốn sách, mà là bạn đã áp dụng được bao nhiêu ý tưởng vào công việc thực tế tuần này.' },
    { title: 'Đồng hành cùng con học vui', channel: 'Facebook', body: 'Thay vì hỏi "Hôm nay con được mấy điểm?", hãy thử hỏi "Hôm nay ở lớp có điều gì mới làm con tò mò nhất?". Cách đặt câu hỏi thay đổi hoàn toàn hứng thú học tập của trẻ.' },
    { title: 'Checklist chuẩn bị trước kỳ thi', channel: 'Instagram', body: '7 ngày nước rút trước kỳ thi: Ôn lại lỗi sai cũ quan trọng gấp 3 lần việc học thêm kiến thức mới lạ. Ngủ đủ 7 tiếng để não bộ củng cố trí nhớ dài hạn!' },
    { title: 'Học tiếng Anh qua thực chiến', channel: 'Threads', body: 'Muốn giao tiếp tiếng Anh tự nhiên? Chọn 1 chủ đề bạn thích, nghe podcast 10 phút rồi tự thu âm kể lại trong 2 phút. Kiên trì 30 ngày bạn sẽ bất ngờ với giọng nói của chính mình.' },
    { title: 'Tặng lộ trình PDF 30 ngày', channel: 'Facebook', body: 'Mình vừa đóng gói xong bộ lộ trình tự học kỹ năng số trong 30 ngày kèm checklist theo dõi hàng ngày. Comment "HOCNGAY" bên dưới mình gửi tặng miễn phí nhé!' },
  ],
  'Tài chính': [
    { title: 'Công thức chia 4 tài khoản tự động', channel: 'Facebook', body: 'Ngày nhận lương, đừng đợi cuối tháng dư bao nhiêu mới tiết kiệm — vì chắc chắn sẽ không dư! Hãy thiết lập chuyển tự động ngay ngày mùng 1: 50% Thiết yếu, 20% Đầu tư tích lũy, 15% Quỹ dự phòng, 15% Tận hưởng.' },
    { title: '3 khoản chi vô hình ngốn lương', channel: 'Threads', body: 'Kiểm tra sao kê tháng rồi bạn sẽ giật mình vì 3 kẻ trộm thầm lặng: gói đăng ký app quên hủy, phí ship đồ ăn vặt và mua đồ sale "phòng khi cần". Cắt gọn 3 khoản này là dư ngay 2-3 triệu/tháng!' },
    { title: 'Sức mạnh của quỹ khẩn cấp', channel: 'Instagram', body: 'Quỹ dự phòng 6 tháng chi phí sinh hoạt không giúp bạn giàu lên ngay, nhưng nó mua cho bạn sự bình an và quyền nói "Không" với những cơ hội rủi ro 🛡️ #TaiChinhCaNhan' },
    { title: 'Hiểu đúng về lãi kép', channel: 'Facebook', body: 'Nhiều bạn đợi có 100 triệu mới bắt đầu tích lũy đầu tư. Nhưng thực tế, bắt đầu sớm từ 2 triệu/tháng ở tuổi 24 sẽ đánh bại người bắt đầu 5 triệu/tháng ở tuổi 34 nhờ thời gian của lãi kép.' },
    { title: 'Dùng thẻ tín dụng thông minh', channel: 'Threads', body: 'Nguyên tắc vàng với thẻ tín dụng: Chỉ quẹt số tiền bạn ĐANG CÓ sẵn trong tài khoản ngân hàng và luôn bật thanh toán tự động 100% dư nợ trước hạn.' },
    { title: 'Phân bổ tài sản năm 2026', channel: 'Facebook', body: 'Không bỏ tất cả trứng vào một giỏ: Chia danh mục thành lớp phòng thủ (tiền gửi, vàng) và lớp tăng trưởng (quỹ mở, cổ phiếu đầu ngành) giúp bạn ngủ ngon bất kể thị trường biến động.' },
    { title: 'Tư duy tài sản vs tiêu sản', channel: 'Instagram', body: 'Trước khi bấm "Thanh toán" món đồ trên 2 triệu, hãy tự hỏi: Món này mang thêm tiền/giá trị vào túi mình hay lấy tiền ra khỏi túi mình mỗi tháng?' },
    { title: 'Tài chính cho người làm Solo', channel: 'Facebook', body: 'Làm freelancer hay kinh doanh tự do tuyệt đối không trộn chung tài khoản cá nhân và tài khoản công việc. Tự trả "lương cố định" cho mình hàng tháng là chìa khóa kiểm soát dòng tiền.' },
    { title: 'Mục tiêu 100 triệu đầu tiên', channel: 'Threads', body: '100 triệu đầu tiên luôn khó nhất vì bạn vừa phải rèn kỷ luật chi tiêu vừa phải tăng thu nhập chính. Nhưng qua được mốc này rồi, mọi thứ phía sau tăng tốc cực nhanh!' },
    { title: 'Tặng file Google Sheet quản lý chi tiêu', channel: 'Facebook', body: 'Mình đã tạo sẵn mẫu Google Sheet theo dõi dòng tiền & mục tiêu tiết kiệm cực dễ dùng cho người bận rộn. Comment "TAICHINH" mình gửi link copy về dùng miễn phí ngay nhé!' },
  ],
};

export const CAPTION_TEMPLATES: CaptionTemplate[] = TEMPLATE_INDUSTRIES.flatMap((industry) =>
  CAPTION_SEEDS[industry].map((item, idx) => ({
    id: `cap-${industry}-${idx + 1}`,
    industry,
    title: item.title,
    channel: item.channel,
    body: item.body,
  }))
);

// 20 Mẫu Banner (4 mỗi ngành x 5 ngành)
export const BANNER_TEMPLATES: BannerTemplate[] = [
  // Bán hàng
  { id: 'bn-1', industry: 'Bán hàng', name: 'Valentine Luxury Lụa Đỏ', style: 'luxury', headline: 'VALENTINE 2026: TẶNG ĐÚNG GU', subheadline: 'Hộp quà khắc tên riêng — Miễn phí thiệp ép kim', ctaText: 'Đặt Sớm Giảm 20%', bgImage: GENERATED_ASSETS.luxuryValentine, accentColor: '#EF4444' },
  { id: 'bn-2', industry: 'Bán hàng', name: 'Flash Sale Bùng Nổ', style: 'vibrant', headline: 'COMBO QUÀ TẶNG CHỈ 399K', subheadline: 'Giao hỏa tốc 2 giờ nội thành — Kiểm hàng trước khi trả', ctaText: 'Chốt Đơn Ngay', bgImage: GENERATED_ASSETS.vibrantEcommerce, accentColor: '#F97316' },
  { id: 'bn-3', industry: 'Bán hàng', name: 'Unboxing Boutique Tối Giản', style: 'minimal', headline: 'TINH TẾ TRONG TỪNG CHI TIẾT', subheadline: 'Nến thơm tinh dầu thiên nhiên lưu hương 40 giờ', ctaText: 'Xem Bộ Sưu Tập', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#0F172A' },
  { id: 'bn-4', industry: 'Bán hàng', name: 'Freeship Cuối Tuần', style: 'vibrant', headline: 'ƯU ĐÃI CUỐI TUẦN GIẢM 35%', subheadline: 'Áp dụng cho 50 đơn hàng đầu tiên đặt trước hôm nay', ctaText: 'Comment "1402"', bgImage: GENERATED_ASSETS.vibrantEcommerce, accentColor: '#EF4444' },

  // BĐS
  { id: 'bn-5', industry: 'BĐS', name: 'Phân Tích Dự Án Cao Cấp', style: 'luxury', headline: 'CĂN HỘ DÒNG TIỀN 6%/NĂM', subheadline: 'Vị trí trung tâm — Pháp lý sổ hồng lâu dài', ctaText: 'Nhận Bảng Giá', bgImage: GENERATED_ASSETS.luxuryValentine, accentColor: '#D97706' },
  { id: 'bn-6', industry: 'BĐS', name: 'Checklist Pháp Lý Sạch', style: 'minimal', headline: '5 ĐIỂM KIỂM TRA SỔ ĐỎ', subheadline: 'Hướng dẫn thực chiến cho người mua nhà lần đầu 2026', ctaText: 'Lưu Ngay', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#0F172A' },
  { id: 'bn-7', industry: 'BĐS', name: 'Cảnh Báo Lãi Suất Vay', style: 'vibrant', headline: 'ĐỪNG VAY MUA NHÀ KHI CHƯA BIẾT', subheadline: 'Công thức tính dòng tiền an toàn 30-40-30', ctaText: 'Xem Phân Tích', bgImage: GENERATED_ASSETS.vibrantEcommerce, accentColor: '#EF4444' },
  { id: 'bn-8', industry: 'BĐS', name: 'Đầu Tư Vùng Ven 2026', style: 'minimal', headline: 'BẢN ĐỒ HẠ TẦNG QUÝ MỚI', subheadline: '3 khu vực có dư địa tăng trưởng thật trong 3 năm tới', ctaText: 'Tải Báo Cáo', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#2563EB' },

  // Làm đẹp
  { id: 'bn-9', industry: 'Làm đẹp', name: 'Skincare Tối Giản 3 Bước', style: 'minimal', headline: '14 NGÀY DA CĂNG BÓNG', subheadline: 'Chu trình phục hồi dịu nhẹ chuẩn da liễu tại nhà', ctaText: 'Xem Routine', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#10B981' },
  { id: 'bn-10', industry: 'Làm đẹp', name: 'Serum Cao Cấp Đêm', style: 'luxury', headline: 'ĐÁNH THỨC LÀN DA RẠNG RỠ', subheadline: 'Tinh chất phục hồi chuyên sâu — Giảm sạm sau 2 tuần', ctaText: 'Tư Vấn Da 1-1', bgImage: GENERATED_ASSETS.luxuryValentine, accentColor: '#EC4899' },
  { id: 'bn-11', industry: 'Làm đẹp', name: 'Cảnh Báo Sai Lầm Chống Nắng', style: 'vibrant', headline: '99% BÔI KEM CHỐNG NẮNG SAI', subheadline: 'Quy tắc 2 đốt ngón tay giúp da không sạm nám', ctaText: 'Lưu Bí Kíp', bgImage: GENERATED_ASSETS.vibrantEcommerce, accentColor: '#F97316' },
  { id: 'bn-12', industry: 'Làm đẹp', name: 'Self-Love Spa Tại Nhà', style: 'luxury', headline: 'CHĂM DA CHUẨN SPA TẠI NHÀ', subheadline: 'Bộ dưỡng ẩm Ceramide + B5 cho làn da nhạy cảm', ctaText: 'Nhận Ưu Đãi', bgImage: GENERATED_ASSETS.luxuryValentine, accentColor: '#D97706' },

  // Giáo dục
  { id: 'bn-13', industry: 'Giáo dục', name: 'Lộ Trình Tự Học 30 Ngày', style: 'minimal', headline: '30 NGÀY LÀM CHỦ AI THỰC CHIẾN', subheadline: 'Dành cho người bận rộn chỉ có 20 phút mỗi tối', ctaText: 'Nhận PDF Miễn Phí', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#2563EB' },
  { id: 'bn-14', industry: 'Giáo dục', name: 'Workshop Thương Hiệu Cá Nhân', style: 'vibrant', headline: 'XÂY KÊNH 10K FOLLOW TỪ SỐ 0', subheadline: 'Hệ thống content tự động 24/24 cho người làm solo', ctaText: 'Đăng Ký Ngay', bgImage: GENERATED_ASSETS.vibrantEcommerce, accentColor: '#EF4444' },
  { id: 'bn-15', industry: 'Giáo dục', name: 'Bí Kíp Ghi Nhớ Nhanh', style: 'minimal', headline: 'NHỚ LÂU GẤP 2 LẦN VỚI ACTIVE RECALL', subheadline: 'Phương pháp học thông minh của top 1% học viên', ctaText: 'Xem Chi Tiết', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#0F172A' },
  { id: 'bn-16', industry: 'Giáo dục', name: 'Coaching 1-1 Chuyên Sâu', style: 'luxury', headline: 'BIẾN KIẾN THỨC THÀNH THU NHẬP', subheadline: 'Đóng gói chuyên môn & xây phễu khách hàng tự động', ctaText: 'Đặt Lịch Tư Vấn', bgImage: GENERATED_ASSETS.luxuryValentine, accentColor: '#F97316' },

  // Tài chính
  { id: 'bn-17', industry: 'Tài chính', name: 'Quy Tắc 4 Tài Khoản', style: 'minimal', headline: '100 TRIỆU ĐẦU TIÊN TRONG 14 THÁNG', subheadline: 'Công thức phân bổ thu nhập tự động ngay ngày nhận lương', ctaText: 'Nhận File Sheet', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#16A34A' },
  { id: 'bn-18', industry: 'Tài chính', name: 'Cảnh Báo Tiền Mất Giá', style: 'vibrant', headline: '3 KHOẢN CHI VÔ HÌNH NGỐN LƯƠNG', subheadline: 'Cắt gọn ngay hôm nay để dư thêm 3 triệu mỗi tháng', ctaText: 'Kiểm Tra Ngay', bgImage: GENERATED_ASSETS.vibrantEcommerce, accentColor: '#EF4444' },
  { id: 'bn-19', industry: 'Tài chính', name: 'Sức Mạnh Lãi Kép 2026', style: 'luxury', headline: 'TÍCH LŨY 2 TRIỆU/THÁNG TỪ HÔM NAY', subheadline: 'Bản đồ phân bổ danh mục an toàn cho người mới', ctaText: 'Tải Cẩm Nang', bgImage: GENERATED_ASSETS.luxuryValentine, accentColor: '#D97706' },
  { id: 'bn-20', industry: 'Tài chính', name: 'Quỹ Dự Phòng An Toàn', style: 'minimal', headline: 'QUỸ KHẨN CẤP 6 THÁNG CHI TIÊU', subheadline: 'Lớp giáp tài chính đầu tiên trước khi bước vào đầu tư', ctaText: 'Lưu Công Thức', bgImage: GENERATED_ASSETS.minimalCoach, accentColor: '#0F172A' },
];
