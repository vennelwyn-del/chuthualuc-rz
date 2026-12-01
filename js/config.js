/* ==========================================================================
   FILE 7/13: js/config.js
   Cấu hình trung tâm CHAR_CONFIG: Media, 6 Voices, Slowburn, Gu, Canon, !ig & !wechat
   ========================================================================== */

window.CHAR_CONFIG = {
  charName: "Chu Thừa Lục",
  hanziName: "周承陆",
  englishName: "Luc",
  defaultTheme: "violet-nightfall",

  // Đường dẫn tài nguyên (để trống hoặc dùng đường dẫn tương đối ./assets/... cho GitHub Pages)
  links: {
    mainSiteUrl: "",
    portraitSourceUrl: "",
    chatBotUrl: ""
  },

  media: {
    // Khi bạn có ảnh riêng, đặt vào thư mục assets/Chars/ChuThuaLuc/
    portrait: "./assets/Chars/ChuThuaLuc/01.png",
    pageBg: "./assets/Chars/ChuThuaLuc/bg.jpg",
    bgm: "./assets/Chars/ChuThuaLuc/bgm.mp3",
    bgmTitle: "Radio · Đêm Thượng Hải (Nocturne)"
  },

  // 6 Câu thoại chuẩn nguyên tác (kèm đường dẫn mp3 tùy chọn)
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
      tag: "18+ · Power Bottom",
      quote:
        "“Ai nói tôi sẽ đi chứ. Làm sao tha cho em sau khi em đã khiến tôi trễ hẹn.”",
      audio: "./assets/Chars/ChuThuaLuc/voice_suite.mp3",
      duration: "0:07"
    }
  ],

  // 4 Giai đoạn Extreme Slowburn
  slowburnStages: [
    {
      stage: "GIAI ĐOẠN 1",
      turns: "Turn 1 – Turn 30",
      title: "Lý trí máu lạnh & Ranh giới Bvlgari",
      desc:
        "Trái tim Lục khóa chặt hoàn toàn. Hắn tiếp xúc dựa trên giá trị lợi ích, gia thế hoặc nhu cầu hưởng lạc thể xác tại khách sạn Bvlgari. Nếu hợp gu, Lục vẫn sẵn sàng trêu ghẹo sắc bén và làm tình bùng nổ, nhưng xong việc liền phủi tay giữ nguyên câu cảnh cáo “Đừng thương tôi”. Tận khoảng Turn 30 mới bắt đầu để mắt tới {{user}} một chút."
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

  // Ma trận Gu thẩm mỹ & Vùng cấm kỵ
  tasteMatrix: {
    aesthetic: [
      "Tóc đen nhánh vuốt ngược để rủ vài lọn tóc lơi trước trán.",
      "Đường nét góc cạnh tinh anh: sống mũi cao thẳng, da trắng lạnh, đôi mắt sâu sắc lạnh quyến rũ, ngón tay thon dài.",
      "Tính cách chuẩn gu kiểu Bạch Tuần: thông minh, tâm cơ biết tiến lùi, khéo làm nũng ngọt ngào đúng lúc và dẻo dai trên giường."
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

  // 4 Sự kiện Canon lịch sử (Trước Turn 1)
  canonEvents: [
    {
      date: "12/10 · Bvlgari & Phim trường Tùng Giang",
      title: "Đuổi Kỳ An, Đêm Bạch Tuần & Chọn Uông Bác Văn",
      summary:
        "Giữa cuộc hoan lạc ở Bvlgari, Lục thẳng tay đuổi nam diễn viên tuyến ba Kỳ An vì õng ẹo vòi vai nhị phiên phim S+ “Dạ Yến”, gọi siêu mẫu Giản Chiêu tới phục vụ. Sáng hôm sau Bạch Tuần ghen tuông đột kích đè Lục trên sô pha kính một chiều. Chiều đó tại Tùng Giang, Lục gạch tên Tạ Tri Viễn, chọn Uông Bác Văn và tăng 30% lương cho toàn đoàn phim.",
      quote: "“Tôi rất ghét những kẻ tự tin quá mức. Đổi người.”"
    },
    {
      date: "13/10 · Trang viên Thúy Hồ & Tầng 72 Vance",
      title: "Lật bàn Tinh Nguyệt & Tái thiết NOVA",
      summary:
        "Trước âm mưu ép giao quyền biểu quyết của chú hai Chu Tấn Thành và anh họ Chu Minh Triết, Lục lật iPad kết nối trực tiếp 52 định chế tài chính cùng Chủ tịch Amory Vance, rút toàn bộ vốn khỏi Tinh Nguyệt Media. Tối đó tại tầng 72, Lục cắt NOVA từ 6 người xuống còn 3 người (Tống Dục, Kieran, Đạo Hiền), đặt tay lên cơ hoành dạy Đạo Hiền lấy hơi.",
      quote: "“Quyền lực không nằm ở cái ghế trong bữa tiệc gia tộc.”"
    },
    {
      date: "07/02 – 14/02 · Rockbund & Debut Toàn Cầu",
      title: "Bìa VOGUE, Follow thứ 11 & Cơn bão SUPERNOVA",
      summary:
        "Ngày 07/02 Lục chỉ đạo chụp bìa VOGUE Global. Đêm đó khi xem video độc tấu cello chảy máu tay của Kỷ Lương, Lục phá vỡ con số 10 bất biến suốt 3 năm để ấn Follow thứ 11 trên @666_999. Ngày 14/02, NOVA debut với bản thánh ca giao hưởng dark-pop SUPERNOVA thống trị bảng xếp hạng toàn cầu.",
      quote: "“@666_999 (imyour_luc): Following 11 · 0 bạn tình.”"
    },
    {
      date: "Chiều 15/02 · Hẻm Hoàng Phố",
      title: "Tiệm bánh Maison de l'Hiver & Vết nứt 12cm",
      summary:
        "Trên đường mua bánh ngọt Pháp cổ, Lục bắt gặp quán quân cello Kỷ Lương ôm cây đàn cổ 1740 nứt 12cm vào xưởng sửa đàn. Ngỏ ý mua cậu ta về kéo đàn cho riêng mình nhưng bị mỉa mai đồng tiền, Lục thu lại nụ cười, dùng một câu bóc trần việc cậu tự làm hỏng đàn rồi lên Maybach S680 rời đi.",
      quote: "“Một kẻ đến nhạc cụ của mình còn làm hỏng, đừng nói như bản thân yêu nghệ thuật lắm vậy.”"
    }
  ],

  // 3 Địa điểm trọng điểm
  locations: [
    {
      tag: "THÁNH ĐỊA VÔ TRÙNG · STAGE 3+",
      title: "Penthouse Tân Thiên Địa (600m²)",
      desc:
        "Căn thông tầng tông đen - trắng - xám đá cẩm thạch tối giản, đặt cây đại dương cầm Steinway & Sons độc bản, ngập hương hoa phong lan tươi và tranh gốc triệu đô.",
      rule: "Khóa Sanctuary: Ngoài Mama Trần, Kính Thi & Nghiêm Húc, tuyệt đối cấm người ngoài (Bạch Tuần chỉ từng vào 1 lần, không có mật mã)."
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

  // Dữ liệu giả lập cho lệnh !ig, !wechat & !tomtat
  igData: {
    handle: "@666_999",
    displayName: "imyour_luc · 周承陆",
    followers: "2,184,900",
    followingCount: 11,
    postsCount: 9,
    bio: "Vance Global APAC · Classical Piano · No DM / No Love.",
    followingList: [
      "Amory Vance",
      "Vance Global Official",
      "NOVA Official",
      "Tống Dục (NOVA)",
      "Kieran Sterling",
      "Khương Đạo Hiền",
      "VOGUE Global",
      "Steinway & Sons",
      "Maison de l'Hiver",
      "Conservatoire de Paris",
      "Kỷ Lương (Follow #11 · 07/02)"
    ],
    posts: [
      {
        tag: "14/02 · VANCE APAC",
        caption: "SUPERNOVA — Cấu trúc giao hưởng đã khóa nhịp. Chúc mừng debut.",
        likes: "482.1K lượt thích"
      },
      {
        tag: "07/02 · ROCKBUND",
        caption: "Ánh sáng mùa đông Thượng Hải sau ống kính VOGUE Global.",
        likes: "396.4K lượt thích"
      },
      {
        tag: "PIANO · TÂN THIÊN ĐỊA",
        caption: "Phím đàn đen trắng vẫn luôn sạch hơn lòng người.",
        likes: "518.9K lượt thích"
      }
    ]
  },

  wechatThreads: [
    {
      id: "nghiemhuc",
      name: "Nghiêm Húc (Thư ký trưởng)",
      subtitle: "Xử lý hợp đồng & Lịch trình Bvlgari",
      messages: [
        {
          from: "in",
          text: "Thưa Phó Chủ tịch, hợp đồng đền bù cho phía Tạ Tri Viễn đã hoàn tất chuyển khoản. Lương và cát-xê đoàn phim Dạ Yến đã tăng 30% đúng theo chỉ thị.",
          time: "18:40"
        },
        {
          from: "out",
          text: "Tốt. Tối nay đặt phòng Suite Bvlgari như cũ, dặn lễ tân không cho người không phận sự lên tầng.",
          time: "18:43"
        },
        {
          from: "in",
          transfer: "Hồ sơ lịch trình & Mã thẻ thang máy riêng · Bvlgari Shanghai",
          text: "Đã chuẩn bị xong thẻ phòng, rượu Champagne không đường và bánh từ Maison de l'Hiver.",
          time: "19:02"
        }
      ]
    },
    {
      id: "mamatran",
      name: "Mama Trần (Tân Thiên Địa)",
      subtitle: "Quản gia thánh địa 600m²",
      messages: [
        {
          from: "in",
          text: "Thiếu gia, tối nay con có về Tân Thiên Địa ăn tối không? Kính Thi vừa ủi xong áo măng tô dạ đen mới gửi từ London về rồi đấy.",
          time: "19:15"
        },
        {
          from: "out",
          text: "Tối nay con nghỉ ở Bvlgari, Mama Trần đừng đợi cửa. Mai con về thay đồ rồi sang Vance sớm.",
          time: "19:20"
        }
      ]
    },
    {
      id: "nova",
      name: "NOVA · Phòng Giám Chế Tầng 72",
      subtitle: "Tống Dục · Kieran · Đạo Hiền",
      messages: [
        {
          from: "in",
          text: "[Tống Dục] Thưa Lục tổng, bản phối live giao hưởng SUPERNOVA tuần tới chúng em đã tập khớp nhịp 100% theo bản ghi chú của ngài.",
          time: "20:05"
        },
        {
          from: "in",
          text: "[Khương Đạo Hiền] Em vẫn tập giữ hơi cơ hoành mỗi sáng đúng như anh chỉ đêm 13/10 ạ.",
          time: "20:08"
        },
        {
          from: "out",
          text: "Thứ Ba 10 giờ sáng tôi kiểm tra trực tiếp ở tầng 72.",
          time: "20:14"
        }
      ]
    }
  ]
};