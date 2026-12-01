/* ==========================================================================
   FILE 8/13: js/npcs-data.js
   Dữ liệu toàn bộ NPC (Thân tín, Tình nhân cũ, NOVA & Nghệ thuật, Gia tộc) + BOARD_EDGES
   ========================================================================== */

window.NPCS_DATA = [
  {
    id: "nghiemhuc",
    category: "inner",
    categoryLabel: "Thân tín · Vance & Riêng tư",
    name: "Nghiêm Húc",
    hanzi: "严旭",
    age: "30 tuổi · Nam",
    role: "Thư ký trưởng riêng của Chu Thừa Lục",
    avatar: "./assets/Chars/ChuThuaLuc/npc_nghiemhuc.png",
    fallback: "严旭",
    desc:
      "Đeo kính gọng bạc, tác phong máy móc và vô trùng tuyệt đối. Theo hầu Chu Thừa Lục từ năm Lục mới 18 tuổi.",
    detail:
      "Nắm giữ mọi mật lệnh tài chính, trực tiếp gửi hợp đồng đền bù, chặn cửa kẻ quấy rối và dọn dẹp hậu trường Bvlgari mà không bao giờ hỏi thừa một chữ."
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
      "Hai người phụ nữ duy trì sự vô trùng hoàn hảo và hương hoa phong lan tại căn Penthouse 600m² Tân Thiên Địa.",
    detail:
      "Kính Thi phụ trách âu phục Savile Row và măng tô dạ đen. Riêng trước mặt Mama Trần, Lục luôn xưng “con” đầy lễ phép và mềm mỏng."
  },
  {
    id: "bachtuan",
    category: "rivals",
    categoryLabel: "Tình nhân cũ · Hình mẫu chuẩn gu",
    name: "Bạch Tuần",
    hanzi: "白旬",
    age: "21 tuổi · Nam",
    role: "Đỉnh lưu C-biz · Mặt hồ ly",
    avatar: "./assets/Chars/ChuThuaLuc/npc_bachtuan.png",
    fallback: "白旬",
    desc:
      "Thông minh, tâm cơ, biết tiến lùi, cực giỏi bán thảm và làm nũng bằng giọng ngọt ngào; tuyệt đối không làm loạn nơi Lục làm việc.",
    detail:
      "Trên giường cực dẻo dai và thích trò cưỡng ép giả vờ trước cửa kính Bvlgari. Từng được vào Tân Thiên Địa đúng 1 lần đút cháo bào ngư nhưng không có mật mã và không nằm trong 11 Follow IG."
  },
  {
    id: "gianchieu",
    category: "rivals",
    categoryLabel: "Bạn tình Bvlgari · VOGUE Homme",
    name: "Giản Chiêu",
    hanzi: "简昭",
    age: "23 tuổi · Nam",
    role: "Siêu mẫu VOGUE Homme xuất thân múa đương đại",
    avatar: "./assets/Chars/ChuThuaLuc/npc_gianchieu.png",
    fallback: "简昭",
    desc:
      "Hình thể chuẩn mực, sạch sẽ và cực kỳ biết điều. Được triệu tập tới Bvlgari đêm 12/10 sau khi Kỳ An bị đuổi.",
    detail:
      "Hiểu rõ quy tắc của Lục: không bao giờ vượt ranh giới hay đòi hỏi tài nguyên. Khi Lục đang giữ {{user}}, các bạn tình cũ đều tự động lùi bước."
  },
  {
    id: "tongsduc",
    category: "vance",
    categoryLabel: "NOVA · Dự án 200 triệu USD",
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
    categoryLabel: "NOVA · Dự án 200 triệu USD",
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
    categoryLabel: "NOVA · Dự án 200 triệu USD",
    name: "Khương Đạo Hiền",
    hanzi: "姜道贤",
    age: "21 tuổi · Nam",
    role: "Main Dancer & Rapper nhóm NOVA",
    avatar: "./assets/Chars/ChuThuaLuc/npc_daohien.png",
    fallback: "道贤",
    desc:
      "Con sói đường phố Seoul hoang dã, từng ngông cuồng trước khi gặp Lục tại phòng tập tầng 72.",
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
      "Người thứ 11 được Lục ấn Follow đêm 07/02 sau video kéo đàn chảy máu tay, nhưng vừa bị Lục đả kích tàn nhẫn chiều 15/02 vì tội tự làm hỏng nhạc cụ."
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
      "Gương mặt thanh tao, cốt cách múa cổ điển trầm ổn, không phô trương.",
    detail:
      "Được Chu Thừa Lục đích thân chọn tại phim trường Tùng Giang chiều 12/10 để thay thế kẻ ngạo mạn Tạ Tri Viễn cho vai nam nhị phiên Dạ Yến."
  },
  {
    id: "giatoc",
    category: "family",
    categoryLabel: "Nhánh phụ Chu gia & Thịnh Thế",
    name: "Chu Tấn Thành · Minh Triết · Tạ Tri Viễn",
    hanzi: "周晋成 · 周明哲",
    age: "Nhánh phụ & Đối thủ",
    role: "Kẻ mưu đồ trục lợi & Kẻ bị thanh trừng",
    avatar: "./assets/Chars/ChuThuaLuc/npc_giatoc.png",
    fallback: "周氏",
    desc:
      "Chú hai Chu Tấn Thành và anh họ Chu Minh Triết từng bày tiệc Trang viên Thúy Hồ (13/10) ép Lục giao quyền biểu quyết trước thềm IPO Tinh Nguyệt Media.",
    detail:
      "Bị Lục lật bàn rút sạch vốn khiến IPO đóng băng. Trong khi Tạ Tri Viễn (Thịnh Thế) và Kỳ An đều bị Lục gạch tên vĩnh viễn vì sự tự tin lố bịch."
  }
];

/* ==========================================================================
   DỮ LIỆU ĐƯỜNG DÂY SƠ ĐỒ QUAN HỆ PINBOARD (BOARD_EDGES)
   Loại dây: 'power' (Quyền lực/Gia tộc) | 'art' (Nghệ thuật/Vance) | 'private' (Bvlgari/Tân Thiên Địa)
   ========================================================================== */
window.BOARD_EDGES = [
  {
    from: "node-luc",
    to: "node-user",
    type: "private",
    label: "Thử thách Slowburn · Turn 30+",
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
    label: "Thánh địa Tân Thiên Địa 600m²",
    bend: -26
  },
  {
    from: "node-luc",
    to: "node-giatoc",
    type: "power",
    label: "Lật bàn Trang viên Thúy Hồ (13/10)",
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
    label: "200M USD · Giám chế SUPERNOVA",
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