export const photo = (id: string, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const money = (amount: number) => `${amount.toLocaleString("vi-VN")}₫`;
export const locationName = "Chơn Thành, Bình Phước";
export const roomTypes = [
  "Phòng đôi",
  "Phòng gia đình",
  "Studio",
  "Phòng nhóm",
];
const interior = photo("photo-1616486338812-3dadae4b4ace");
const doubleRoom = photo("photo-1618773928121-c32242e63f39");
const family = photo("photo-1566665797739-1674de7a421a");
const sunny = photo("photo-1611892440504-42a792e24d32");
const baseRooms: [
  number,
  string,
  string,
  string,
  number,
  number,
  number,
  string,
  string[],
  string,
][] = [
  [
    1,
    "nha-ben-rung",
    "Phòng đôi có ban công",
    "Phòng đôi",
    1450000,
    2,
    1,
    doubleRoom,
    ["Wi-Fi", "Bếp riêng", "Ban công"],
    "Phòng cho hai người có ban công riêng và góc bếp để chuẩn bị bữa ăn.",
  ],
  [
    2,
    "mot-ngay-tren-doi",
    "Phòng gia đình có bếp",
    "Phòng gia đình",
    1850000,
    4,
    2,
    family,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe", "Vườn"],
    "Hai phòng ngủ cho gia đình bốn người, có bếp riêng và chỗ đỗ xe.",
  ],
  [
    3,
    "hien-nha-co-nang",
    "Phòng đôi đón nắng",
    "Phòng đôi",
    1250000,
    2,
    1,
    sunny,
    ["Wi-Fi", "Ban công", "Bãi đỗ xe"],
    "Phòng dành cho hai người, có ban công đón nắng và chỗ đỗ xe.",
  ],
  [
    4,
    "tram-may",
    "Phòng gia đình lớn",
    "Phòng gia đình",
    2100000,
    6,
    3,
    family,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe", "Vườn"],
    "Ba phòng ngủ và khu sinh hoạt chung cho gia đình tối đa sáu người.",
  ],
  [
    5,
    "goc-thong-nho",
    "Studio tiêu chuẩn",
    "Studio",
    950000,
    2,
    1,
    sunny,
    ["Wi-Fi", "Bãi đỗ xe"],
    "Studio cho một hoặc hai người, có Wi-Fi và góc làm việc.",
  ],
  [
    6,
    "nha-tren-doi-tra",
    "Phòng nhóm có sân riêng",
    "Phòng nhóm",
    3200000,
    8,
    4,
    doubleRoom,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe", "Vườn", "Bồn tắm"],
    "Không gian cho nhóm tám người với bốn phòng ngủ, bếp và sân riêng.",
  ],
  [
    7,
    "som-mai",
    "Phòng đôi nhìn ra vườn",
    "Phòng đôi",
    1350000,
    2,
    1,
    doubleRoom,
    ["Wi-Fi", "Ban công", "Vườn"],
    "Phòng hai người có ban công nhìn ra vườn.",
  ],
  [
    8,
    "ben-hien-xanh",
    "Studio có bếp",
    "Studio",
    1100000,
    3,
    1,
    sunny,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe"],
    "Studio cho tối đa ba người, có bếp riêng và chỗ đỗ xe.",
  ],
];
export const rooms = baseRooms.map(
  ([
    id,
    slug,
    name,
    type,
    price,
    guests,
    bedrooms,
    image,
    amenities,
    description,
  ]) => ({
    id,
    slug,
    name,
    area: locationName,
    type,
    price,
    guests,
    bedrooms,
    image,
    amenities,
    description,
    gallery: [image, interior, image === sunny ? doubleRoom : sunny],
    tag: `${type.toUpperCase()} · ${locationName.toUpperCase()}`,
  }),
);
export const categories = ["Tất cả", "Chọn phòng", "Lưu trú", "Chi phí"];
export const articles = [
  {
    slug: "chon-phong",
    title: "Chọn phòng ở MyStay Chơn Thành",
    category: "Chọn phòng",
    date: "2026-06-09",
    minutes: 1,
    image: doubleRoom,
    excerpt: "Một phòng đôi hay studio có bếp sẽ phù hợp hơn với bạn?",
    sections: [
      [
        "Ở một hoặc hai người",
        "Nếu chỉ cần chỗ ngủ qua đêm, hãy xem phòng đôi. Nếu thường tự nấu ăn, hãy lọc thêm tiện nghi bếp riêng.",
      ],
      [
        "Ở cùng gia đình",
        "Xem cả số giường và số phòng ngủ. Cùng sức chứa bốn người nhưng cách bố trí có thể khác nhau.",
      ],
    ],
  },
  {
    slug: "nhan-phong",
    title: "Cần hỏi gì trước khi nhận phòng?",
    category: "Lưu trú",
    date: "2026-06-08",
    minutes: 1,
    image: family,
    excerpt: "Những thông tin nên xác nhận với chủ nhà trước khi đến.",
    sections: [
      [
        "Giờ nhận phòng",
        "Báo trước giờ dự kiến đến, nhất là khi bạn tan ca muộn hoặc muốn nhận phòng sớm.",
      ],
      [
        "Đường vào homestay",
        "Xin địa chỉ cụ thể, vị trí cổng và hướng dẫn đỗ xe. Bản đồ trên trang chỉ hiển thị khu vực Chơn Thành.",
      ],
    ],
  },
  {
    slug: "gia-phong",
    title: "Cách tính tiền phòng theo đêm",
    category: "Chi phí",
    date: "2026-06-07",
    minutes: 1,
    image: sunny,
    excerpt: "Xem giá dự tính cho cả thời gian lưu trú.",
    sections: [
      [
        "Đếm số đêm",
        "Nhận phòng thứ Hai và trả phòng thứ Tư là hai đêm. Chọn ngày ở trang chi tiết để xem số tiền dự tính.",
      ],
      [
        "Xác nhận tổng tiền",
        "Hỏi chủ nhà về phụ phí thêm người, nhận sớm hoặc trả muộn. Giá mẫu trên trang chưa bao gồm các khoản này.",
      ],
    ],
  },
  {
    slug: "o-dai-ngay",
    title: "Ở nhiều ngày khi đi công tác",
    category: "Lưu trú",
    date: "2026-06-06",
    minutes: 1,
    image: interior,
    excerpt: "Cân nhắc chỗ làm việc, sinh hoạt và chi phí khi ở dài ngày.",
    sections: [
      [
        "Góc làm việc",
        "Nếu cần họp trực tuyến, hỏi trước về bàn làm việc, ổ cắm và kết nối Wi-Fi trong phòng.",
      ],
      [
        "Sinh hoạt hằng ngày",
        "Kiểm tra chỗ giặt đồ, lịch dọn phòng và dụng cụ nấu ăn. Khi ở nhiều đêm, hãy hỏi cách tính tiền điện nước.",
      ],
    ],
  },
];
export const faqs = [
  [
    "MyStay có thể đặt phòng trực tuyến chưa?",
    "Hiện đây là bản trải nghiệm với dữ liệu mẫu. Chọn ngày, số khách, nhập thông tin liên hệ và nhấn Đặt phòng để nhận mã đơn. Đơn chờ xác nhận và chưa thu tiền.",
  ],
  [
    "Giá hiển thị đã là giá cuối cùng chưa?",
    "Giá trong bản trải nghiệm là giá tham khảo theo đêm. Phép tính chưa bao gồm thuế, phụ phí hoặc ưu đãi thực tế. Cần xác nhận tổng giá với đơn vị vận hành trước khi đặt.",
  ],
  [
    "Có thể mang thú cưng hoặc thêm người không?",
    "Điều kiện phụ thuộc từng nơi lưu trú. Bản mẫu chỉ hiển thị sức chứa thiết kế; vui lòng xác nhận riêng các yêu cầu đặc biệt với nơi lưu trú khi dịch vụ được kết nối.",
  ],
  [
    "Bản đồ có phải vị trí chính xác của căn nhà?",
    "Bản đồ hiện hiển thị khu vực Chơn Thành, Bình Phước, không phải tọa độ căn nhà. Vị trí và hướng dẫn nhận phòng thực tế cần được xác nhận riêng.",
  ],
  [
    "Tôi muốn hủy đơn thì làm thế nào?",
    "Hãy giữ mã đơn để liên hệ với MyStay khi cần thay đổi hoặc hủy phòng.",
  ],
];

export type Room = (typeof rooms)[number];
