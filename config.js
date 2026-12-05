/**
 * ============================================================
 * CẤU HÌNH THIỆP CƯỚI MẪU TRẮNG VOAN
 * Chỉnh sửa thông tin cô dâu, chú rể, ngày cưới, địa điểm,
 * ảnh cưới và mã QR mừng cưới tại đây.
 * ============================================================
 */
window.WEDDING_CONFIG = {
  // Tiêu đề trang (hiển thị trên tab trình duyệt & khi chia sẻ link)
  pageTitle: "Thư Mời Cưới — Xuân Trường & Hải Yến",

  // Thông tin Cô dâu & Chú rể
  couple: {
    groom: {
      fullName: "Xuân Trường",
      shortName: "Xuân Trường",
      initial: "T",
      role: "Chú Rể",
      orderLabel: "Chú Rể",
      father: "Ông Nguyễn Văn Giang",
      mother: "Bà Ngô Thị Huyến",
      address: "Xóm 4 - Thôn Cao Phú - Xã Nam Tiên Hưng - Tỉnh Hưng Yên",
    },
    bride: {
      fullName: "Hải Yến",
      shortName: "Hải Yến",
      initial: "Y",
      role: "Cô Dâu",
      orderLabel: "Cô Dâu",
      father: "",
      mother: "Bà Vũ Thị Thuý",
      address: "Xóm 8 - Thôn Đình Phùng - Xã Tiên Hưng - Tỉnh Hưng Yên",
    },
  },

  // Lời mời & trích dẫn lãng mạn
  quotes: {
    heroSubtitle: "TRÂN TRỌNG KÍNH MỜI",
    coverNote: "Một chương mới của hạnh phúc bắt đầu từ hôm nay",
    openingQuote:
      "“Giữa thế gian rộng lớn, điều kỳ diệu nhất là chúng ta đã tìm thấy nhau và chọn nắm tay nhau đi hết chặng đường đời.”",
    footerThankYou:
      "Sự hiện diện và lời chúc phúc của Quý khách là niềm vinh hạnh lớn lao của gia đình chúng tôi.",
  },

  // Ngày giờ cưới chính (định dạng ISO 8601 để tự động tạo Lịch & Đếm ngược)
  wedding: {
    isoDate: "2026-12-27T07:30:00+07:00",
    displayDate: "27 . 12 . 2026",
    dayOfWeek: "CHỦ NHẬT",
    timeDisplay: "07:30",
    lunarDate: "Nhằm ngày 19 tháng 11 năm Bính Ngọ (19/11/2026 Âm lịch)",
    monthLabel: "Tháng 12 / 2026",
    dressCode: [
      { name: "Trắng Kem", hex: "#FAF7F2" },
      { name: "Be Nhạt", hex: "#E5DACE" },
      { name: "Nâu Sữa", hex: "#B9A590" },
      { name: "Xám Bạc", hex: "#C8C4BE" },
    ],
  },

  // Các mốc sự kiện trong ngày cưới
  events: [
    {
      id: "groom-ceremony",
      badge: "Nhà Trai",
      title: "Lễ Thành Hôn — Tư Gia Nhà Trai",
      time: "07:30",
      date: "Chủ Nhật, 27/12/2026 (19/11/2026 Âm lịch)",
      venue: "Tư Gia Nhà Trai",
      address: "Xóm 4 - Thôn Cao Phú - Xã Nam Tiên Hưng - Tỉnh Hưng Yên",
      mapUrl: "https://maps.app.goo.gl/cPvoCEn9pX6vozyP6?g_st=iz",
      note: "Trân trọng đón tiếp Quý khách đến chung vui cùng gia đình Nhà Trai",
    },
    {
      id: "bride-ceremony",
      badge: "Nhà Gái",
      title: "Lễ Vu Quy — Tư Gia Nhà Gái",
      time: "07:30",
      date: "Chủ Nhật, 27/12/2026 (19/11/2026 Âm lịch)",
      venue: "Tư Gia Nhà Gái",
      address: "Xóm 8 - Thôn Đình Phùng - Xã Tiên Hưng - Tỉnh Hưng Yên",
      mapUrl: "https://maps.app.goo.gl/brmQaMVf1DpsBVZw6?g_st=iz",
      note: "Trân trọng đón tiếp Quý khách đến chung vui cùng gia đình Nhà Gái",
    },
  ],

  // Câu chuyện tình yêu
  story: [
    {
      date: "Tháng 09 . 2022",
      title: "Lần đầu gặp gỡ",
      description:
        "Một buổi chiều mưa nhẹ, ánh mắt tình cờ chạm nhau đã mở ra câu chuyện đẹp nhất của thanh xuân.",
    },
    {
      date: "Tháng 03 . 2023",
      title: "Lời tỏ tình dịu dàng",
      description:
        "Với một bó hoa trắng tinh khôi, chúng mình chính thức gọi nhau là “người thương” và bắt đầu hành trình chung đôi.",
    },
    {
      date: "Tháng 10 . 2025",
      title: "Cầu hôn dưới ánh hoàng hôn",
      description:
        "Chiếc nhẫn nhỏ được trao cùng câu hỏi “Làm vợ anh nhé?” và cái gật đầu hạnh phúc.",
    },
    {
      date: "27 . 12 . 2026",
      title: "Về chung một nhà",
      description:
        "Sau những năm tháng đồng hành, Xuân Trường & Hải Yến sẵn sàng bước vào chương mới, nắm tay nhau viết tiếp bản tình ca mang tên Gia Đình.",
    },
  ],

  // Hình ảnh (có thể thay bằng ảnh cưới của bạn trong thư mục assets/images/)
  images: {
    hero: "assets/images/hero.jpg",
    // Danh sách ảnh chạy slide ở đầu trang (thêm bao nhiêu ảnh tùy thích)
    heroSlides: [
      "assets/images/hero.jpg",
      "assets/images/gallery-1.jpg",
      "assets/images/gallery-2.jpg",
    ],
    gallery: [
      {
        src: "assets/images/hero.jpg",
        caption: "Khoảnh khắc dịu dàng dưới làn voan trắng",
        layout: "tall",
      },
      {
        src: "assets/images/gallery-1.jpg",
        caption: "Nụ cười hạnh phúc khi ở bên nhau",
        layout: "normal",
      },
      {
        src: "assets/images/gallery-2.jpg",
        caption: "Bó hoa cưới trắng tinh khôi ngày trọng đại",
        layout: "normal",
      },
    ],
  },

  // Thông tin Mừng Cưới (Hỗ trợ dùng ảnh QR trực tiếp hoặc tự tạo VietQR)
  gifts: {
    groom: {
      label: "Mừng Chú Rể",
      bankId: "TCB",
      bankName: "Techcombank",
      accountNumber: "",
      accountHolder: "Chú Rể — Xuân Trường",
      transferNote: "Mung cuoi Xuan Truong & Hai Yen",
      customQrImage: "assets/images/qr-groom.jpg",
    },
    bride: {
      label: "Mừng Cô Dâu",
      bankId: "",
      bankName: "VietQR — Napas 247",
      accountNumber: "",
      accountHolder: "Cô Dâu — Hải Yến",
      transferNote: "Mung cuoi Xuan Truong & Hai Yen",
      customQrImage: "assets/images/qr-bride.jpg",
    },
  },

  // Nhạc nền: Điền đường dẫn file MP3 nếu muốn dùng bài riêng (vd: "assets/music/wedding.mp3")
  // Nếu để trống hoặc lỗi mạng, web sẽ tự chuyển sang bản hòa tấu Piano & Strings "Canon in D"
  music: {
    audioUrl:
      "https://statics.pancake.vn/web-media/5e/ee/bf/4a/afa10d3bdf98ca17ec3191ebbfd3c829d135d06939ee1f1b712d731d-w:0-h:0-l:2938934-t:audio/mpeg.mp3",
    title: "Nhạc Cưới Mẫu Trắng Voan",
  },

  // Lời chúc mẫu hiển thị sẵn trong Sổ Lưu Bút
  initialWishes: [
    {
      name: "Gia đình Anh Minh & Chị Thảo",
      side: "Nhà trai",
      message:
        "Chúc Xuân Trường & Hải Yến trăm năm hạnh phúc, luôn yêu thương, sẻ chia và mãi giữ trọn sự ngọt ngào như ngày đầu tiên nhé!",
      time: "Hôm nay",
    },
    {
      name: "Hội bạn thân",
      side: "Nhà gái",
      message:
        "Chúc cô dâu Hải Yến và chú rể Xuân Trường sớm có tin vui và mãi hạnh phúc viên mãn bên nhau!",
      time: "Hôm nay",
    },
    {
      name: "Chú Hùng & Cô Lan",
      side: "Nhà trai",
      message:
        "Chúc hai cháu xây dựng tổ ấm thật bình yên, thuận hòa và ngập tràn tiếng cười.",
      time: "Hôm qua",
    },
  ],
};
