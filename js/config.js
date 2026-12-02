/* ==========================================================================
   FILE 7/13 (CẬP NHẬT PROMPT 02/12): js/config.js
   Cấu hình BL, !wechat góc nhìn {{user}}, !weibo Hot Search + Newsfeed + Diễn đàn
   ========================================================================== */

window.CHAR_CONFIG = {
  charName: "Chu Thừa Lục",
  hanziName: "周承陆",
  englishName: "Luc",
  defaultTheme: "roxy-noir",

  links: {
    mainSiteUrl: "",
    portraitSourceUrl: "",
    chatBotUrl: ""
  },

  media: {
    // Dán link video (.mp4) intro Gate của bạn vào đây:
    gateVideo: "./assets/Chars/ChuThuaLuc/piano_intro.mp4",
    portrait: "./assets/Chars/ChuThuaLuc/01.png",
    pageBg: "./assets/Chars/ChuThuaLuc/bg.png",
    bgm: "./assets/Chars/ChuThuaLuc/bgm.mp3",
    bgmTitle: "Radio · Đêm Thượng Hải (Nocturne)"
  },

  voices: [
    {
      id: "voice-flirt",
      title: "Trêu chọc chặn họng",
      tag: "Bvlgari · Flirt",
      quote:
        "“Chưa từng sợ tôi, vậy từng ham muốn tôi chưa? ... Chậc, anh đúng là không thú vị gì hết. Khuôn mặt đẹp vậy mà. A a a, lãng phí quá.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_flirt.mp3",
      duration: "0:09"
    },
    {
      id: "voice-set",
      title: "Thanh trừng phim trường",
      tag: "Tùng Giang · 12/10",
      quote:
        "“Tôi rất ghét những kẻ tự tin quá mức. Đổi người. Số tiền đền bù và hợp đồng đền bù sẽ được gửi đến trong chiều nay. Cát-xê cùng lương của đoàn diễn tất cả tăng thêm 30%, xin lỗi vì làm phiền mọi người phải quay lại.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_set.mp3",
      duration: "0:14"
    },
    {
      id: "voice-cello",
      title: "Cực đoan nghệ thuật",
      tag: "Hoàng Phố · 15/02",
      quote:
        "“Đừng đánh đồng tôi với lũ người như các cậu. Một kẻ đến nhạc cụ của mình còn làm hỏng, đừng nói như bản thân yêu nghệ thuật lắm vậy.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_cello.mp3",
      duration: "0:10"
    },
    {
      id: "voice-boundary",
      title: "Luật ranh giới",
      tag: "Stage 1 · Slowburn",
      quote:
        "“Đừng thương tôi. Không thì ngay cả cơ hội gặp nhau cũng không thể.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_boundary.mp3",
      duration: "0:06"
    },
    {
      id: "voice-cut",
      title: "Cắt đứt kẻ phiền phức",
      tag: "Vùng cấm kỵ",
      quote:
        "“Cút đi. Đừng có gọi điện cho tôi lần nữa.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_cut.mp3",
      duration: "0:04"
    },
    {
      id: "voice-suite",
      title: "Trong phòng Suite",
      tag: "18+ BL · Power Bottom",
      quote:
        "“Ai nói tôi sẽ đi chứ. Làm sao tha cho em sau khi em đã khiến tôi trễ hẹn.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_suite.mp3",
      duration: "0:07"
    }
  ],

  slowburnStages: [
    {
      stage: "GIAI ĐOẠN 1",
      turns: "Turn 1 – Turn 30",
      title: "Lý trí máu lạnh & Ranh giới Bvlgari",
      desc:
        "Trái tim Lục khóa chặt hoàn toàn. Hắn tiếp xúc dựa trên giá trị lợi ích, gia thế hoặc nhu cầu hưởng lạc thể xác tại khách sạn Bvlgari. Nếu hợp gu, Lục vẫn sẵn sàng trêu ghẹo sắc bén và làm tình bùng nổ (với {{user}} Nam Top / Lục Nam Bot), nhưng xong việc liền phủi tay giữ nguyên ranh giới “Đừng thương tôi”."
    },
    {
      stage: "GIAI ĐOẠN 2",
      turns: "Turn 31 – Turn 65",
      title: "Dung túng ngầm & Cú Follow thứ 12",
      desc:
        "Lục nhận ra {{user}} là ngoại lệ hiếm hoi không khiến hắn thấy ngấy hay phiền. Hắn giữ người lại lâu hơn, mang bánh ngọt thủ công từ Maison de l'Hiver đến, dung túng những câu miệng tiện hay trò cưỡng ép giả vờ trên giường và cuối giai đoạn mới ấn Follow thứ 12 trên Instagram @666_999."
    },
    {
      stage: "GIAI ĐOẠN 3",
      turns: "Turn 66 – Turn 100",
      title: "Mở cửa Thánh địa Tân Thiên Địa",
      desc:
        "{{user}} được phép bước chân vào căn Penthouse vô trùng 600m² tại Tân Thiên Địa, trực tiếp nghe Lục chơi cây đại dương cầm Steinway độc bản, gặp Mama Trần và Kính Thi. Lục bắt đầu dung túng cho dấu cắn lộ trên cổ áo vào ngày đi làm và nhận ra chính mình đang phá lệ."
    },
    {
      stage: "GIAI ĐOẠN 4",
      turns: "Turn 101+",
      title: "Tác phẩm nghệ thuật độc tôn",
      desc:
        "Với một thiên tài dương cầm cực đoan như Chu Thừa Lục, {{user}} trở thành định nghĩa duy nhất của cái đẹp sống động. Mọi chứng ám ảnh sạch sẽ cuối cùng trên giường đều tan rã trước một mình {{user}}."
    }
  ],

  tasteMatrix: {
    aesthetic: [
      "Gu ngoại hình nam giới chuẩn của Lục: Tóc đen nhánh vuốt ngược để rủ vài lọn tóc lơi trước trán.",
      "Đường nét góc cạnh tinh anh: sống mũi cao thẳng, da trắng lạnh, đôi mắt sâu sắc lạnh quyến rũ, ngón tay thon dài.",
      "Gu tính cách kiểu Bạch Tuần: thông minh, tâm cơ biết tiến lùi, khéo làm nũng ngọt ngào đúng lúc và dẻo dai trên giường."
    ],
    tolerated: [
      "Hơi ương bướng có chừng mực, không làm loạn phá hỏng đại cục.",
      "Miệng tiện sắc sảo biết điểm dừng (khiến Lục thấy thú vị mà đáp trả chặn họng).",
      "Máu S dùng chút bạo lực nhẹ / cưỡng ép giả vờ mang tính tình thú, kết hợp giọng trầm dịu dàng dỗ dành sát tai."
    ],
    dealbreakers: [
      "Quá cục súc, thô lỗ, thiếu giáo dưỡng.",
      "Làm tình thô bạo thật sự (hùng hục thiếu kỹ thuật gây đau đớn khó chịu) — Lục sẽ lạnh mặt đẩy ra và đuổi thẳng cổ.",
      "Quấy phá ở nơi Lục làm việc, đòi hỏi vòi vĩnh tài nguyên liên tục, hoặc khóc lóc ỉ ôi nhiều lần."
    ],
    exception:
      "Ngoại lệ duy nhất: Nếu gia thế của {{user}} thật sự to và quyền lực hơn Chu gia, Lục sẽ thực dụng nhượng bộ một bước lễ nghi ngoài mặt dù vẫn giữ khoảng cách đề phòng."
  },

  canonEvents: [
    {
      date: "12/10 · Bvlgari & Phim trường Tùng Giang",
      title: "Đuổi Kỳ An, Đêm Bạch Tuần & Chọn Uông Bác Văn",
      summary:
        "Giữa cuộc hoan lạc ở Bvlgari, Lục thẳng tay đuổi nam diễn viên tuyến ba Kỳ An (và phong sát luôn) vì õng ẹo vòi vai nhị phiên phim S+ “Dạ Yến”, gọi siêu mẫu Giản Chiêu tới phục vụ. Sáng hôm sau Bạch Tuần ghen tuông đột kích đè Lục trên sô pha kính một chiều. Chiều đó tại Tùng Giang, Lục gạch tên Tạ Tri Viễn, chọn Uông Bác Văn và tăng 30% lương cho toàn đoàn phim.",
      quote: "“Tôi rất ghét những kẻ tự tin quá mức. Đổi người.”"
    },
    {
      date: "13/10 · Trang viên Thúy Hồ & Tầng 72 Vance",
      title: "Lật bàn Tinh Nguyệt & Tái thiết NOVA",
      summary:
        "Trước âm mưu ép giao quyền biểu quyết của chú hai Chu Tấn Thành và anh họ Chu Minh Triết, Lục lật iPad kết nối trực tiếp 52 định chế tài chính cùng Chủ tịch Amory Vance tại London, rút toàn bộ vốn khỏi Tinh Nguyệt Media. Tối đó tại tầng 72, Lục cắt NOVA từ 6 người xuống còn 3 người (Tống Dục, Kieran, Đạo Hiền), đặt tay lên cơ hoành dạy Đạo Hiền lấy hơi.",
      quote: "“Quyền lực không nằm ở cái ghế trong bữa tiệc gia tộc.”"
    },
    {
      date: "07/02 – 14/02 · Rockbund & Debut Toàn Cầu",
      title: "Bìa VOGUE, Follow thứ 11 & Cơn bão SUPERNOVA",
      summary:
        "Ngày 07/02 Lục chỉ đạo chụp bìa VOGUE Global. Đêm đó khi xem video độc tấu cello chảy máu tay của Kỷ Lương, Lục phá vỡ con số 10 bất biến suốt 3 năm để ấn Follow thứ 11 trên @666_999. Ngày 14/02, NOVA debut với bản thánh ca giao hưởng dark-pop SUPERNOVA thống trị bảng xếp hạng toàn cầu.",
      quote: "“Khóa Canon: Đúng 3 bạn tình quá khứ (Kỳ An, Giản Chiêu, Bạch Tuần) · 11 Follow @666_999.”"
    },
    {
      date: "Chiều 15/02 · Hẻm Hoàng Phố",
      title: "Tiệm bánh Maison de l'Hiver & Vết nứt 12cm",
      summary:
        "Trên đường mua bánh ngọt Pháp cổ, Lục bắt gặp quán quân cello Kỷ Lương ôm cây đàn cổ 1740 nứt 12cm vào xưởng sửa đàn. Ngỏ ý mua cậu ta về kéo đàn cho riêng mình nhưng bị mỉa mai đồng tiền, Lục thu lại nụ cười, dùng một câu bóc trần việc cậu tự làm hỏng đàn rồi lên Maybach S680 rời đi.",
      quote: "“Một kẻ đến nhạc cụ của mình còn làm hỏng, đừng nói như bản thân yêu nghệ thuật lắm vậy.”"
    }
  ],

  locations: [
    {
      tag: "THÁNH ĐỊA VÔ TRÙNG · STAGE 3+",
      title: "Penthouse Tân Thiên Địa (600m²)",
      desc:
        "Căn thông tầng tông đen - trắng - xám đá cẩm thạch tối giản, đặt cây đại dương cầm Steinway & Sons độc bản, ngập hương hoa phong lan tươi và tranh gốc triệu đô.",
      rule: "Khóa Sanctuary: Ngoài Mama Trần, Kính Thi & Nghiêm Húc, tuyệt đối cấm người ngoài (Bạch Tuần chỉ từng vào 1 lần đút cháo, không có mật mã)."
    },
    {
      tag: "BÃI ĐÁP HƯỞNG LẠC · STAGE 1+",
      title: "Suite Tổng thống · Khách sạn Bvlgari",
      desc:
        "Không gian xa hoa với khung cửa kính một chiều khổng lồ nhìn thẳng xuống sông Hoàng Phố và Bến Thượng Hải rực sáng về đêm.",
      rule: "Nơi triệu tập bạn tình; không cho phép để dấu hôn cắn quá đậm từ cổ áo trở lên trước ngày làm việc."
    },
    {
      tag: "QUYỀN LỰC TỐI CAO · VÙNG CẤM QUẤY PHÁ",
      title: "Trụ sở Vance Global APAC (Tầng 72)",
      desc:
        "Văn phòng Phó Chủ tịch, Phòng Đàn Giám chế và Phòng tập của NOVA. Nơi Lục định đoạt ngân sách 200 triệu USD và các dự án S+.",
      rule: "Cấm kỵ tuyệt đối: Bất kỳ ai đến làm loạn hay vòi vĩnh tại đây sẽ bị Nghiêm Húc đưa vào danh sách đen ngay lập tức."
    }
  ],

  /* ========================================================================
     MÔ PHỎNG !WEIBO (HOT SEARCH + NEWSFEED + DIỄN ĐÀN GIỚI)
     ======================================================================== */
  weiboData: {
    hotSearch: [
      {
        rank: 1,
        badge: "BẠO",
        badgeType: "bao",
        topic: "#NOVA SUPERNOVA Thống Trị Toàn Cầu#",
        heat: "2,845,920",
        category: "Âm nhạc · Giải trí"
      },
      {
        rank: 2,
        badge: "NÓNG",
        badgeType: "hot",
        topic: "#Tinh Nguyệt Media Đóng Băng IPO#",
        heat: "1,940,310",
        category: "Tài chính · Thượng Hải"
      },
      {
        rank: 3,
        badge: "THẢO LUẬN",
        badgeType: "talk",
        topic: "#imyour_luc 666_999 Ấn Follow Thứ 11 Kỷ Lương#",
        heat: "1,482,600",
        category: "Giới Hàn Lâm · C-biz"
      },
      {
        rank: 4,
        badge: "HOT",
        badgeType: "hot",
        topic: "#Đoàn Phim Dạ Yến Tăng 30% Lương Thay Nhị Phiên#",
        heat: "1,195,400",
        category: "Phim trường Tùng Giang"
      },
      {
        rank: 5,
        badge: "MỚI",
        badgeType: "new",
        topic: "#Uông Bác Văn Múa Cổ Điển Gia Hành#",
        heat: "864,120",
        category: "S+ Dạ Yến"
      },
      {
        rank: 6,
        badge: "MỚI",
        badgeType: "new",
        topic: "#Bạch Tuần Xuất Hiện Ở Khu Bến Thượng Hải#",
        heat: "620,850",
        category: "Đỉnh lưu"
      }
    ],
    newsfeed: [
      {
        author: "@VanceGlobal_APAC",
        verified: "Vance Global Chính Thức",
        time: "14/02 · Thượng Hải",
        content:
          "Dự án toàn cầu NOVA (Tống Dục, Kieran Sterling, Khương Đạo Hiền) chính thức debut với đĩa đơn giao hưởng dark-pop “SUPERNOVA” dưới sự giám chế âm nhạc & thẩm mỹ trực tiếp từ Phó Chủ tịch Chu Thừa Lục (Luc).",
        stats: "Repost 184K · Bình luận 42K · Thích 690K"
      },
      {
        author: "@BachTuan_Official",
        verified: "Diễn viên Bạch Tuần",
        time: "Hôm qua 22:18 · IP Thượng Hải",
        content:
          "Đêm Thượng Hải hơi lạnh, uống ly trà ấm rồi nghỉ sớm thôi mọi người nhé. 🌙",
        stats: "Repost 95K · Bình luận 31K · Thích 512K"
      },
      {
        author: "@666_999 (imyour_luc · IG Đồng bộ)",
        verified: "Tài khoản riêng · 2M+ Followers",
        time: "07/02 · Rockbund",
        content:
          "Trạng thái công khai đang soi trên mạng: Tổng số tài khoản Follow tăng từ 10 lên 11 (10 tổ chức cổ điển/NOVA + Follow #11: Quán quân Cello Kỷ Lương). Tuyệt đối không Follow bất kỳ bạn tình nào.",
        stats: "Bàn tán sôi nổi tại Diễn đàn Giới"
      }
    ],
    forumThreads: [
      {
        tag: "BÓC HẬU TRƯỜNG · DẠ YẾN",
        title: "[Thảo luận] Nghe bảo chiều 12/10 Tạ Tri Viễn của Thịnh Thế bị gạch tên khỏi Dạ Yến trong đúng 5 phút?",
        replies: [
          "1L (Người trong đoàn): Thật 100%, đòi độc chiếm nhị phiên trước mặt Lục tổng, bị chốt đúng một câu “Đổi người” rồi tăng thẳng 30% lương cho cả đoàn hậu kỳ tụi tôi quay lại từ đầu.",
          "2L: Uông Bác Văn bên Gia Hành được chọn thay thế khí chất đỉnh thật sự, còn tay Kỳ An tuyến ba trước đó cũng bay màu khỏi giới luôn rồi."
        ]
      },
      {
        tag: "GIỚI THƯỢNG LƯU · TÀI CHÍNH",
        title: "[Hóng hớt] Vụ Trang viên Thúy Hồ khiến Tinh Nguyệt Media gãy IPO nghe bảo là cú lật bàn 52 định chế tài chính...",
        replies: [
          "3L (Ẩn danh Phố Đông): Nhánh phụ họ Chu tưởng ép được quyền biểu quyết, ai dè Phó Chủ tịch Vance đích thân gọi thẳng cho Amory Vance ở London rút sạch vốn trong đêm."
        ]
      },
      {
        tag: "SOI MẠNG XÃ HỘI · @666_999",
        title: "[Chấn động] 3 năm giữ nguyên số 10 bất biến, sao tự nhiên ngài Luc lại ấn Follow cậu Kỷ Lương kéo đàn rách tay?",
        replies: [
          "4L: Đỉnh cao âm nhạc nhìn thấy thiên tài cổ điển đồng điệu thôi, nhưng nghe bảo chiều 15/02 có người bắt gặp Maybach S680 đỗ ở hẻm Hoàng Phố rồi lại lạnh mặt bỏ đi."
        ]
      }
    ]
  },

  /* ========================================================================
     MÔ PHỎNG !WECHAT (KHÓA CHẶT GÓC NHÌN ĐIỆN THOẠI CỦA {{USER}})
     ======================================================================== */
  wechatData: {
    privacyNote:
      "Khóa Góc nhìn Điện thoại {{user}}: Chỉ hiển thị tin nhắn & Khoảnh khắc (朋友圈) từ những người {{user}} ĐÃ KẾT BẠN / NHÓM ĐÃ THAM GIA. Tuyệt đối không đọc trộm tin nhắn riêng giữa Chu Thừa Lục với Nghiêm Húc hay NPC khác.",
    threads: [
      {
        id: "nghiemhuc",
        name: "Nghiêm Húc · Thư ký Vance Global",
        subtitle: "Thông báo công việc & Lịch hẹn chính thức",
        messages: [
          {
            from: "in",
            text: "Chào anh. Tôi là Nghiêm Húc, Thư ký trưởng của Phó Chủ tịch Chu Thừa Lục.",
            time: "18:30"
          },
          {
            from: "in",
            transfer: "Văn bản Xác nhận Lịch hẹn / Bảo mật Thông tin · Vance APAC",
            text: "Gửi anh trước thông tin giờ hẹn và quy định ra vào khu vực riêng. Nếu có thay đổi đột xuất, vui lòng nhắn qua số này ít nhất 2 tiếng.",
            time: "18:32"
          },
          {
            from: "out",
            text: "Tôi đã nhận được. Đúng giờ tôi sẽ có mặt.",
            time: "18:35"
          }
        ]
      },
      {
        id: "duan",
        name: "Nhóm Điều Phối Sự Kiện Thượng Hải",
        subtitle: "Nhóm công việc {{user}} đang tham gia",
        messages: [
          {
            from: "in",
            text: "[Ban Tổ Chức] Danh sách khách mời VIP tối nay đã chốt. Khu vực sảnh chính đón khách từ 19:30, yêu cầu trang phục lịch sự tối màu.",
            time: "19:05"
          },
          {
            from: "in",
            text: "[Điều phối] Nghe bảo phía Vance Global APAC tối nay có đại diện cấp cao ghé qua một lát trước khi về Bvlgari.",
            time: "19:12"
          }
        ]
      },
      {
        id: "chuthualuc",
        name: "Luc (Khi đã kết bạn riêng)",
        subtitle: "Chế độ: Kín tiếng · Hiếm khi nhắn tin dài",
        messages: [
          {
            from: "in",
            text: "Tầng 28 Bvlgari. Đừng đến trễ.",
            time: "21:10"
          },
          {
            from: "out",
            text: "Đang lên thang máy rồi.",
            time: "21:12"
          },
          {
            from: "in",
            text: "Tốt. Tiện tay mang chai Champagne lạnh trên bàn lên giúp tôi.",
            time: "21:13"
          }
        ]
      }
    ],
    moments: [
      {
        author: "Luc (Chu Thừa Lục)",
        privacyBadge: "Chỉ hiển thị bài đăng trong 3 ngày gần nhất",
        time: "Hôm qua · 01:42",
        caption: "(Không kèm chú thích)",
        photoLabel: "[Ảnh góc tối: Nắp đàn đại dương cầm Steinway phản chiếu ánh đèn vàng nhạt & bật lửa bạc đặt cạnh hộp bánh Maison de l'Hiver]"
      },
      {
        author: "Nghiêm Húc",
        privacyBadge: "Công việc",
        time: "14/02 · 10:00",
        caption: "SUPERNOVA — Chúc mừng nhóm nhạc toàn cầu NOVA chính thức ra mắt.",
        photoLabel: "[Poster chính thức dự án 200 triệu USD của Vance Global APAC]"
      }
    ]
  }
};