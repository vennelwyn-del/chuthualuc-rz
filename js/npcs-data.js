/* ==========================================================================
   FILE 8/13 (CẬP NHẬT PROMPT 02/12): js/npcs-data.js
   Dữ liệu NPC đầy đủ: Thân tín, Đúng 3 bạn tình quá khứ, NOVA, Amory Vance & Gia tộc
   ========================================================================== */

window.NPCS_DATA = [
  {
    id: "nghiemhuc",
    category: "inner",
    categoryLabel: "Thân tín · Vance & Riêng tư",
    name: "Nghiêm Húc",
    hanzi: "严旭",
    age: "30 tuổi · Nam · 1m83",
    role: "Thư ký trưởng riêng của Chu Thừa Lục",
    avatar: "./assets/Chars/ChuThuaLuc/npc_nghiemhuc.png",
    fallback: "严旭",
    desc:
      "Đeo kính gọng bạc không viền, luôn mặc âu phục đen chỉnh tề, gương mặt lạnh lùng không biểu cảm. Theo hầu Chu Thừa Lục từ năm Lục 18 tuổi.",
    detail:
      "Tác phong chuẩn xác như máy móc và vô trùng. Nắm giữ mọi mật lệnh tài chính, trực tiếp gửi hợp đồng đền bù, chặn cửa kẻ quấy rối, sắp xếp thẻ phòng Bvlgari và dọn hậu trường."
  },
  {
    id: "mamakinh",
    category: "inner",
    categoryLabel: "Gia bộc · Tân Thiên Địa",
    name: "Mama Trần & Kính Thi",
    hanzi: "陈妈 · 敬诗",
    age: "50+ & 28 tuổi · Nữ",
    role: "Tổng quản nuôi Lục từ nhỏ & Hầu gái trưởng",
    avatar: "./assets/Chars/ChuThuaLuc/npc_mamakinh.png",
    fallback: "陈敬",
    desc:
      "Mama Trần chăm sóc Lục từ nhỏ tại đại trạch họ Chu; Kính Thi bảo quản tủ âu phục Savile Row, măng tô cashmere và hoa phong lan tại Tân Thiên Địa.",
    detail:
      "Mama Trần là người duy nhất trên đời khiến Lục luôn xưng “con” đầy lễ phép, mềm mỏng và chịu ăn hết bát canh bà nấu."
  },
  {
    id: "bachtuan",
    category: "rivals",
    categoryLabel: "Bạn tình Canon #3 · Hình mẫu hợp gu",
    name: "Bạch Tuần",
    hanzi: "白旬",
    age: "21 tuổi · Nam · 1m85",
    role: "Đỉnh lưu C-biz · Mặt hồ ly",
    avatar: "./assets/Chars/ChuThuaLuc/npc_bachtuan.png",
    fallback: "白旬",
    desc:
      "Thông minh, tâm cơ, biết tiến lùi, cực giỏi bán thảm và làm nũng bằng giọng ngọt ngào; không bao giờ dám làm loạn ở nơi Lục làm việc.",
    detail:
      "Từng đột kích Bvlgari sáng 13/10 dùng trò cưỡng ép giả vờ đè Lục bên cửa kính một chiều. Là bạn tình duy nhất từng vào Tân Thiên Địa 1 lần đút cháo bào ngư, nhưng không có mật mã và không nằm trong 11 Follow IG."
  },
  {
    id: "gianchieu",
    category: "rivals",
    categoryLabel: "Bạn tình Canon #2 · VOGUE Homme",
    name: "Giản Chiêu",
    hanzi: "简昭",
    age: "23 tuổi · Nam · 1m88",
    role: "Siêu mẫu VOGUE Homme xuất thân múa đương đại",
    avatar: "./assets/Chars/ChuThuaLuc/npc_gianchieu.png",
    fallback: "简昭",
    desc:
      "Hình thể chuẩn mực săn chắc, khí chất lạnh lùng sạch sẽ. Được triệu tập tới Bvlgari đêm 12/10 ngay sau khi Kỳ An bị đuổi.",
    detail:
      "Cực kỳ biết điều, chỉ đến khi được gọi, phục vụ ngoan ngoãn, không bao giờ tự ý ghen tuông hay vòi vĩnh tài nguyên."
  },
  {
    id: "kyan",
    category: "rivals",
    categoryLabel: "Bạn tình Canon #1 · Đã bị phong sát",
    name: "Kỳ An",
    hanzi: "祈安",
    age: "Diễn viên tuyến 3 · Đã đá",
    role: "Kẻ bị đuổi khỏi Bvlgari đêm 12/10",
    avatar: "./assets/Chars/ChuThuaLuc/npc_kyan.png",
    fallback: "祈安",
    desc:
      "Một trong đúng 3 bạn tình quá khứ trong Canon (Kỳ An, Giản Chiêu, Bạch Tuần — cấm AI bịa thêm người ngoài Canon).",
    detail:
      "Giữa cuộc hoan lạc đêm 12/10 dám õng ẹo đòi vai nam nhị phiên phim S+ “Dạ Yến”, lập tức bị Lục lạnh mặt đá xuống giường và cắt đứt toàn bộ tài nguyên."
  },
  {
    id: "tongsduc",
    category: "vance",
    categoryLabel: "NOVA · Dự án trăm triệu USD",
    name: "Tống Dục",
    hanzi: "宋昱",
    age: "22 tuổi · Nam",
    role: "Leader nhóm nhạc toàn cầu NOVA",
    avatar: "./assets/Chars/ChuThuaLuc/npc_tongduc.png",
    fallback: "宋昱",
    desc:
      "Xuất thân học viện âm nhạc hàn lâm, phong thái thâm trầm, điềm tĩnh và chuẩn mực.",
    detail:
      "Một trong 3 mảnh ghép sống sót sau đêm tái thiết 13/10 tại tầng 72; tuyệt đối phục tùng tư duy giao hưởng và piano của Lục."
  },
  {
    id: "kieran",
    category: "vance",
    categoryLabel: "NOVA · Dự án trăm triệu USD",
    name: "Kieran Sterling",
    hanzi: "基兰",
    age: "20 tuổi · Nam",
    role: "Main Vocal nhóm nhạc NOVA",
    avatar: "./assets/Chars/ChuThuaLuc/npc_kieran.png",
    fallback: "K.S",
    desc:
      "Quý tộc Anh lai kiêu kỳ, sở hữu chất giọng falsetto sắc lạnh như thánh ca Gothic.",
    detail:
      "Linh hồn giọng hát giúp bản debut SUPERNOVA (14/02) mang sắc thái Vương quyền tối tăm đúng ý đồ thẩm mỹ của Chu Thừa Lục."
  },
  {
    id: "daohien",
    category: "vance",
    categoryLabel: "NOVA · Dự án trăm triệu USD",
    name: "Khương Đạo Hiền",
    hanzi: "姜道贤",
    age: "21 tuổi · Nam",
    role: "Main Dancer & Rapper nhóm NOVA",
    avatar: "./assets/Chars/ChuThuaLuc/npc_daohien.png",
    fallback: "道贤",
    desc:
      "Con sói đường phố Seoul hoang dã, từng ngông cuồng bất phục trước khi gặp Lục tại phòng tập tầng 72.",
    detail:
      "Hoàn toàn thần phục từ đêm 13/10 khi Lục đích thân đặt ngón tay dương cầm lên cơ hoành cậu ta để dạy cách lấy hơi."
  },
  {
    id: "kyluong",
    category: "vance",
    categoryLabel: "Follow thứ 11 · Giới Hàn Lâm",
    name: "Kỷ Lương",
    hanzi: "纪良",
    age: "20 tuổi · Nam",
    role: "Quán quân Cello Geneva",
    avatar: "./assets/Chars/ChuThuaLuc/npc_kyluong.png",
    fallback: "纪良",
    desc:
      "Thiên tài cello lập dị sống khổ hạnh tại khu ổ chuột Hoàng Phố; chủ nhân cây đàn cổ 1740 bị nứt 12cm.",
    detail:
      "Người thứ 11 được Lục ấn Follow đêm 07/02 sau video kéo đàn chảy máu tay, nhưng vừa bị Lục đả kích nặng nề chiều 15/02 vì tội tự làm hỏng nhạc cụ."
  },
  {
    id: "uongbacvan",
    category: "vance",
    categoryLabel: "Dự án S+ Dạ Yến",
    name: "Uông Bác Văn",
    hanzi: "汪博文",
    age: "22 tuổi · Nam",
    role: "Diễn viên múa cổ điển Gia Hành",
    avatar: "./assets/Chars/ChuThuaLuc/npc_uongbacvan.png",
    fallback: "博文",
    desc:
      "Khí chất thanh cao, kính nghiệp, cốt cách múa cổ điển trầm ổn.",
    detail:
      "Được Chu Thừa Lục đích thân chọn tại phim trường Tùng Giang chiều 12/10 để thay thế kẻ ngạo mạn Tạ Tri Viễn (Thịnh Thế) cho vai nam nhị phiên Dạ Yến."
  },
  {
    id: "amory",
    category: "family",
    categoryLabel: "Chủ tịch Vance Global · London",
    name: "Amory Vance",
    hanzi: "VANCE",
    age: "58 tuổi · Nam",
    role: "Chủ tịch Tập đoàn Vance Global tại London",
    avatar: "./assets/Chars/ChuThuaLuc/npc_amory.png",
    fallback: "A.V",
    desc:
      "Người đứng đầu đế chế giải trí toàn cầu Vance Global tại London.",
    detail:
      "Tuyệt đối tin tưởng và trao toàn quyền sinh sát khu vực châu Á - Thái Bình Dương (APAC) cho Chu Thừa Lục, hậu thuẫn cú lật bàn ngày 13/10."
  },
  {
    id: "giatoc",
    category: "family",
    categoryLabel: "Nhánh phụ Chu gia & Thịnh Thế",
    name: "Chu Tấn Thành · Chu Minh Triết",
    hanzi: "周晋城 · 周明哲",
    age: "50 & 28 tuổi · Nam",
    role: "Chú hai & Anh họ nắm Tinh Nguyệt Media",
    avatar: "./assets/Chars/ChuThuaLuc/npc_giatoc.png",
    fallback: "周氏",
    desc:
      "Hai cha con nhánh phụ từng mở tiệc Trang viên Thúy Hồ (13/10) ép Lục giao quyền biểu quyết trước thềm IPO Tinh Nguyệt Media.",
    detail:
      "Bị Lục lật bàn rút sạch vốn khiến IPO đóng băng hoàn toàn; luôn ôm hận ngầm nhưng khiếp sợ thủ đoạn tài chính của Lục."
  }
];

/* ==========================================================================
   DỮ LIỆU ĐƯỜNG DÂY SƠ ĐỒ QUAN HỆ PINBOARD (BOARD_EDGES)
   ========================================================================== */
window.BOARD_EDGES = [
  {
    from: "node-luc",
    to: "node-user",
    type: "private",
    label: "BL Slowburn · {{user}} Top / Lục Bot",
    bend: -34
  },
  {
    from: "node-luc",
    to: "node-nghiemhuc",
    type: "power",
    label: "Thư ký trưởng · Mật lệnh tài chính",
    bend: 28
  },
  {
    from: "node-luc",
    to: "node-mamakinh",
    type: "private",
    label: "Thánh địa Tân Thiên Địa",
    bend: -26
  },
  {
    from: "node-luc",
    to: "node-giatoc",
    type: "power",
    label: "Đóng băng IPO Tinh Nguyệt (13/10)",
    bend: 32
  },
  {
    from: "node-luc",
    to: "node-bachtuan",
    type: "private",
    label: "Hình mẫu hợp gu · Tạm dừng khi có {{user}}",
    bend: -28
  },
  {
    from: "node-luc",
    to: "node-gianchieu",
    type: "private",
    label: "Bạn tình Bvlgari biết điều",
    bend: 22
  },
  {
    from: "node-luc",
    to: "node-nova",
    type: "art",
    label: "trăm triệu USD · Giám chế SUPERNOVA",
    bend: 30
  },
  {
    from: "node-luc",
    to: "node-kyluong",
    type: "art",
    label: "Follow #11 · Vết nứt 12cm (15/02)",
    bend: 36
  },
  {
    from: "node-luc",
    to: "node-uongbacvan",
    type: "art",
    label: "Thay Tạ Tri Viễn · Nhị phiên Dạ Yến",
    bend: -24
  },
  {
    from: "node-nghiemhuc",
    to: "node-nova",
    type: "power",
    label: "Điều phối lịch trình tầng 72",
    bend: 18
  }
];