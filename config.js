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
    isoDate: "2026-12-27T08:00:00+07:00",
    displayDate: "27 . 12 . 2026",
    dayOfWeek: "CHỦ NHẬT",
    timeDisplay: "08:00",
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
      time: "08:00",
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
      time: "08:00",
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
      date: "Tháng 01 . 2023",
      title: "Lần đầu gặp gỡ",
      description:
        "Một buổi chiều mưa nhẹ, ánh mắt tình cờ chạm nhau đã mở ra câu chuyện đẹp nhất của thanh xuân.",
    },
    {
      date: "Tháng 04 . 2023",
      title: "Lời tỏ tình dịu dàng",
      description:
        "Với một bó hoa trắng tinh khôi, chúng mình chính thức gọi nhau là “người thương” và bắt đầu hành trình chung đôi.",
    },
    {
      date: "Tháng 10 . 2026",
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

  // Hình ảnh cưới thật của Xuân Trường & Hải Yến (đủ 37 ảnh từ album gốc)
  images: {
    introAvatar: "assets/images/wedding/intro-avatar.jpg",
    hero: "assets/images/wedding/photo-01.jpg",
    // Danh sách ảnh chạy slide ở đầu trang (tất cả đều là ảnh đôi đủ cả Cô Dâu & Chú Rể)
    heroSlides: [
      "assets/images/wedding/photo-01.jpg",
      "assets/images/wedding/photo-04.jpg",
      "assets/images/wedding/photo-11.jpg",
      "assets/images/wedding/photo-12.jpg",
      "assets/images/wedding/photo-17.jpg",
      "assets/images/wedding/photo-23.jpg",
      "assets/images/wedding/photo-31.jpg",
      "assets/images/wedding/photo-36.jpg",
    ],
    gallery: [
      { src: "assets/images/wedding/photo-01.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 01", layout: "tall" },
      { src: "assets/images/wedding/photo-02.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 02", layout: "normal" },
      { src: "assets/images/wedding/photo-03.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 03", layout: "normal" },
      { src: "assets/images/wedding/photo-04.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 04", layout: "normal" },
      { src: "assets/images/wedding/photo-05.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 05", layout: "normal" },
      { src: "assets/images/wedding/photo-06.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 06", layout: "normal" },
      { src: "assets/images/wedding/photo-07.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 07", layout: "normal" },
      { src: "assets/images/wedding/photo-08.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 08", layout: "normal" },
      { src: "assets/images/wedding/photo-09.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 09", layout: "normal" },
      { src: "assets/images/wedding/photo-10.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 10", layout: "normal" },
      { src: "assets/images/wedding/photo-11.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 11", layout: "normal" },
      { src: "assets/images/wedding/photo-12.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 12", layout: "normal" },
      { src: "assets/images/wedding/photo-13.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 13", layout: "normal" },
      { src: "assets/images/wedding/photo-14.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 14", layout: "normal" },
      { src: "assets/images/wedding/photo-15.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 15", layout: "normal" },
      { src: "assets/images/wedding/photo-16.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 16", layout: "wide" },
      { src: "assets/images/wedding/photo-17.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 17", layout: "normal" },
      { src: "assets/images/wedding/photo-18.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 18", layout: "normal" },
      { src: "assets/images/wedding/photo-19.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 19", layout: "normal" },
      { src: "assets/images/wedding/photo-20.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 20", layout: "normal" },
      { src: "assets/images/wedding/photo-21.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 21", layout: "normal" },
      { src: "assets/images/wedding/photo-22.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 22", layout: "normal" },
      { src: "assets/images/wedding/photo-23.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 23", layout: "normal" },
      { src: "assets/images/wedding/photo-24.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 24", layout: "normal" },
      { src: "assets/images/wedding/photo-25.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 25", layout: "tall" },
      { src: "assets/images/wedding/photo-26.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 26", layout: "normal" },
      { src: "assets/images/wedding/photo-27.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 27", layout: "normal" },
      { src: "assets/images/wedding/photo-28.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 28", layout: "normal" },
      { src: "assets/images/wedding/photo-29.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 29", layout: "normal" },
      { src: "assets/images/wedding/photo-30.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 30", layout: "normal" },
      { src: "assets/images/wedding/photo-31.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 31", layout: "normal" },
      { src: "assets/images/wedding/photo-32.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 32", layout: "normal" },
      { src: "assets/images/wedding/photo-33.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 33", layout: "normal" },
      { src: "assets/images/wedding/photo-34.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 34", layout: "wide" },
      { src: "assets/images/wedding/photo-35.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 35", layout: "normal" },
      { src: "assets/images/wedding/photo-36.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 36", layout: "normal" },
      { src: "assets/images/wedding/photo-37.jpg", caption: "Xuân Trường & Hải Yến — Khoảnh khắc 37", layout: "wide" },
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
      customQrImage: "assets/images/qr-groom.png",
    },
    bride: {
      label: "Mừng Cô Dâu",
      bankId: "",
      bankName: "VietQR — Napas 247",
      accountNumber: "",
      accountHolder: "Cô Dâu — Hải Yến",
      transferNote: "Mung cuoi Xuan Truong & Hai Yen",
      customQrImage: "assets/images/qr-bride.png",
    },
  },

  // Nhạc nền: Điền đường dẫn file MP3 nếu muốn dùng bài riêng (vd: "assets/music/wedding.mp3")
  // Nếu để trống hoặc lỗi mạng, web sẽ tự chuyển sang bản hòa tấu Piano & Strings "Canon in D"
  music: {
    audioUrl:
      "https://statics.pancake.vn/web-media/5e/ee/bf/4a/afa10d3bdf98ca17ec3191ebbfd3c829d135d06939ee1f1b712d731d-w:0-h:0-l:2938934-t:audio/mpeg.mp3",
    title: "Nhạc Cưới Mẫu Trắng Voan",
  },

  // Kết nối Google Sheets để lưu danh sách Xác Nhận Tham Dự (RSVP) & đồng bộ Sổ Lưu Bút
  // Dán link Web App Google Apps Script vào đây (xem file google-apps-script.gs)
  api: {
    googleScriptUrl:
      "https://script.google.com/macros/s/AKfycbz89tWkCjJSifI4mS-SGhU35blXmMLyyKdZ_NIQXaWyuZ_WwUWbme0NNA631Ymcskxb/exec",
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
