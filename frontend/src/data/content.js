export const photo = (id, width = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${width}&q=85`;
export const money = (amount) => `${amount.toLocaleString("vi-VN")}₫`;
export const destinations = {
  "Đà Lạt": {
    lat: 11.9404,
    lng: 108.4583,
    description:
      "Thành phố cao nguyên, những triền thông và buổi sáng nhiều sương.",
  },
  "Bảo Lộc": {
    lat: 11.547,
    lng: 107.8077,
    description: "Đồi trà xanh, mưa nhẹ đầu mùa và nhịp sống thong thả.",
  },
  "Măng Đen": {
    lat: 14.609,
    lng: 108.292,
    description: "Rừng thông, khí trời mát và những con đường nhỏ yên tĩnh.",
  },
};
const forest = photo("photo-1441974231531-c6227db76b6e");
const cabin = photo("photo-1449158743715-0a90ebb6d2d8");
const house = photo("photo-1449844908441-8829872d2607");
const sunny = photo("photo-1510798831971-661eb04b3739");
const baseRooms = [
  [
    1,
    "nha-ben-rung",
    "Nhà bên rừng",
    "Đà Lạt",
    "Cabin",
    1450000,
    2,
    1,
    cabin,
    ["Wi-Fi", "Bếp riêng", "Ban công"],
    "Một căn cabin nhỏ, ô cửa nhìn ra mảng xanh và chiếc hiên dành cho những tách cà phê chậm. Phù hợp cho hai người muốn có một khoảng nghỉ nhẹ nhàng.",
  ],
  [
    2,
    "mot-ngay-tren-doi",
    "Một ngày trên đồi",
    "Bảo Lộc",
    "Nhà gỗ",
    1850000,
    4,
    2,
    house,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe", "Vườn"],
    "Căn nhà gỗ dành cho nhóm bạn nhỏ, với khu bếp để cùng nấu bữa tối và khoảng sân để ngắm trời đổi màu. Dành thời gian ở bên nhau, theo cách thật đơn giản.",
  ],
  [
    3,
    "hien-nha-co-nang",
    "Hiên nhà có nắng",
    "Đà Lạt",
    "Cabin",
    1250000,
    2,
    1,
    sunny,
    ["Wi-Fi", "Ban công", "Bãi đỗ xe"],
    "Một mái nhà ấm áp và hiên nhỏ đón nắng. Chốn dừng chân vừa đủ cho một chuyến đi cuối tuần, đọc một cuốn sách hay và ngủ một giấc thật sâu.",
  ],
  [
    4,
    "tram-may",
    "Trạm mây",
    "Măng Đen",
    "Nhà gỗ",
    2100000,
    6,
    3,
    house,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe", "Vườn"],
    "Không gian rộng cho gia đình và những người bạn thân. Ba phòng ngủ tách biệt, một phòng sinh hoạt chung và những lối đi xanh để bắt đầu ngày mới.",
  ],
  [
    5,
    "goc-thong-nho",
    "Góc thông nhỏ",
    "Đà Lạt",
    "Studio",
    950000,
    2,
    1,
    sunny,
    ["Wi-Fi", "Bãi đỗ xe"],
    "Studio gọn gàng cho người thích dành phần lớn thời gian ngoài trời. Một góc làm việc nhỏ, giường êm và những tiện nghi cần thiết cho vài ngày đổi nhịp.",
  ],
  [
    6,
    "nha-tren-doi-tra",
    "Nhà trên đồi trà",
    "Bảo Lộc",
    "Villa",
    3200000,
    8,
    4,
    cabin,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe", "Vườn", "Bồn tắm"],
    "Căn nhà rộng dành cho những buổi họp mặt gia đình. Nhiều không gian chung, khu bếp lớn và góc sân đủ để mọi người quây quần bên một bữa tối.",
  ],
  [
    7,
    "som-mai",
    "Sớm mai",
    "Măng Đen",
    "Cabin",
    1350000,
    2,
    1,
    cabin,
    ["Wi-Fi", "Ban công", "Vườn"],
    "Cabin hai người với cửa sổ lớn và khoảng hiên riêng. Hãy thử dành một buổi sáng không lịch trình, chỉ nghe âm thanh ngoài vườn và chờ nắng lên.",
  ],
  [
    8,
    "ben-hien-xanh",
    "Bên hiên xanh",
    "Bảo Lộc",
    "Studio",
    1100000,
    3,
    1,
    sunny,
    ["Wi-Fi", "Bếp riêng", "Bãi đỗ xe"],
    "Một studio có góc bếp, phù hợp chuyến đi nhỏ cùng người thân. Thiết kế thoáng, nhiều ánh sáng và những vật dụng vừa đủ cho kỳ nghỉ ngắn.",
  ],
];
export const rooms = baseRooms.map(
  ([
    id,
    slug,
    name,
    area,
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
    area,
    type,
    price,
    guests,
    bedrooms,
    image,
    amenities,
    description,
    gallery: [image, forest, image === sunny ? cabin : sunny],
    tag: `${type.toUpperCase()} · ${area.toUpperCase()}`,
  }),
);
export const categories = ["Tất cả", "Cẩm nang", "Điểm đến", "Sống chậm"];
export const articles = [
  {
    slug: "da-lat-mot-cuoi-tuan-khong-voi",
    title: "Đà Lạt, một cuối tuần không vội",
    category: "Điểm đến",
    date: "2026-06-10",
    minutes: 5,
    image: forest,
    excerpt:
      "Gác lại danh sách check-in. Đổi một cuối tuần bận rộn lấy con đường nhỏ, quán cà phê quen và buổi sáng trong lành.",
    sections: [
      [
        "Đừng bắt đầu bằng một lịch trình kín",
        "Thử dành buổi sáng đầu tiên để làm quen với nơi bạn ở. Đi bộ một đoạn ngắn, tìm quán ăn gần nhà và hỏi người địa phương về thời tiết trong ngày. Một chuyến đi nhẹ nhàng thường bắt đầu từ những quyết định rất nhỏ.",
      ],
      [
        "Chọn một việc cho mỗi buổi",
        "Một buổi ghé vườn, một buổi ngồi cà phê hoặc đi dạo quanh hồ là đủ. Chừa khoảng trống giữa các điểm đến để tránh di chuyển liên tục. Nếu trời mưa, ở lại hiên nhà cũng có thể trở thành phần dễ nhớ nhất của chuyến đi.",
      ],
      [
        "Chuẩn bị cho thời tiết đổi nhanh",
        "Mang theo áo khoác mỏng, đôi giày có độ bám tốt và túi chống nước cho đồ điện tử. Kiểm tra dự báo trước khi ra ngoài và chọn đường lớn nếu có sương mù. Đừng cố hoàn thành kế hoạch khi điều kiện không phù hợp.",
      ],
      [
        "Để ngày về nhẹ hơn",
        "Thu xếp hành lý từ tối hôm trước, xác nhận giờ trả phòng và chừa thời gian nghỉ trước chặng đường về. Một bữa sáng đủ chậm sẽ giúp bạn khép lại chuyến đi với cảm giác thư thả.",
      ],
    ],
  },
  {
    slug: "chuan-bi-gi-cho-chuyen-di-cabin",
    title: "Trong chiếc túi đi cabin có gì?",
    category: "Cẩm nang",
    date: "2026-06-08",
    minutes: 4,
    image: sunny,
    excerpt:
      "Ít hành lý hơn, đủ trải nghiệm hơn. Một danh sách nhỏ để kỳ nghỉ giữa thiên nhiên thoải mái từ ngày đầu tiên.",
    sections: [
      [
        "Mặc theo nhiều lớp",
        "Một áo thun thoáng, áo dài tay và áo khoác mỏng dễ phối hợp hơn một chiếc áo quá dày. Chuẩn bị thêm tất khô và dép đi trong nhà. Hỏi trước nơi lưu trú về nhiệt độ buổi tối để mang đồ vừa đủ.",
      ],
      [
        "Những vật dụng nhỏ hữu ích",
        "Bình nước cá nhân, kem chống nắng, đèn pin nhỏ và thuốc đang sử dụng nên nằm ở ngăn dễ lấy. Đừng quên bộ sạc và tải bản đồ ngoại tuyến nếu khu vực sóng điện thoại yếu.",
      ],
      [
        "Hỏi về bếp trước khi mua đồ ăn",
        "Không phải căn nào cũng có bếp riêng hoặc đủ dụng cụ nấu. Xác nhận trước về nồi, chảo, tủ lạnh và quy định sử dụng bếp. Chọn nguyên liệu dễ bảo quản và chỉ mua đúng lượng cần dùng.",
      ],
      [
        "Mang về những gì đã mang đến",
        "Chuẩn bị một túi gom rác nhỏ và hạn chế đồ dùng một lần. Giữ âm lượng vừa phải, đi trên lối có sẵn và tôn trọng không gian sinh hoạt của người dân quanh nơi ở.",
      ],
    ],
  },
  {
    slug: "bao-loc-sau-mot-con-mua",
    title: "Bảo Lộc sau một cơn mưa",
    category: "Điểm đến",
    date: "2026-06-05",
    minutes: 4,
    image: house,
    excerpt:
      "Một chuyến đi dành cho mùi đất mới, đồi trà xanh và những buổi chiều ngồi bên cửa sổ.",
    sections: [
      [
        "Đổi nhịp với cao nguyên",
        "Bảo Lộc hợp với người thích hành trình ít điểm dừng. Chọn nơi ở phù hợp nhu cầu và dành thời gian tìm hiểu khu vực xung quanh. Mỗi buổi chỉ cần một điểm ghé thăm để không phải chạy theo đồng hồ.",
      ],
      [
        "Lên kế hoạch theo thời tiết",
        "Mưa có thể khiến đường dốc trơn và tầm nhìn giảm. Tránh các lối mòn xa khi dự báo không thuận lợi. Luôn hỏi thông tin đường đi tại nơi ở và không tự ý vào khu vực sản xuất hay đất tư nhân.",
      ],
      [
        "Một buổi chiều ở nhà",
        "Pha trà, chọn một cuốn sách và ngồi cạnh cửa sổ. Những trải nghiệm không tốn nhiều công chuẩn bị thường giúp bạn cảm nhận rõ hơn nơi mình đang ở. Đừng ngại dành một buổi hoàn toàn không ra ngoài.",
      ],
    ],
  },
  {
    slug: "chon-homestay-cho-gia-dinh",
    title: "Chọn một căn nhà vừa vặn cho cả gia đình",
    category: "Cẩm nang",
    date: "2026-06-03",
    minutes: 6,
    image: cabin,
    excerpt:
      "Không chỉ đếm số giường: kiểm tra không gian chung, đường đi, tiện nghi và những nhu cầu nhỏ của từng người.",
    sections: [
      [
        "Bắt đầu từ người đi cùng",
        "Ghi rõ số người lớn, trẻ em và những nhu cầu hỗ trợ di chuyển. Số khách tối đa không luôn phản ánh số phòng ngủ riêng. Hãy xem cách bố trí giường để mọi người có thể nghỉ ngơi thoải mái.",
      ],
      [
        "Đọc tiện nghi theo nhu cầu thực tế",
        "Gia đình tự nấu ăn nên ưu tiên bếp riêng; người đi xe cần xác nhận chỗ đỗ và đường vào. Nếu có trẻ nhỏ, hỏi về cầu thang, lan can và khoảng sân. Thông tin cụ thể hữu ích hơn một danh sách tiện nghi dài.",
      ],
      [
        "Kiểm tra chi phí và điều kiện",
        "Đối chiếu giá cho đúng số khách, thời gian lưu trú và các khoản có thể phát sinh. Đọc kỹ chính sách hủy, giờ nhận phòng và quy định tiếng ồn. Chỉ thanh toán qua kênh đã được xác minh.",
      ],
      [
        "Giữ một phương án linh hoạt",
        "Chuẩn bị lựa chọn ăn uống gần nơi ở và vài hoạt động trong nhà nếu thời tiết xấu. Chia sẻ địa chỉ và thông tin liên hệ của nơi lưu trú cho mọi người trước ngày đi.",
      ],
    ],
  },
  {
    slug: "mot-buoi-sang-khong-thong-bao",
    title: "Một buổi sáng không thông báo",
    category: "Sống chậm",
    date: "2026-06-01",
    minutes: 3,
    image: sunny,
    excerpt:
      "Để điện thoại sang một bên một lát. Có thể ngày mới chỉ cần ánh sáng, một ly nước và vài phút cho riêng mình.",
    sections: [
      [
        "Tạo một khoảng nghỉ nhỏ",
        "Không cần tắt kết nối cả ngày. Bạn có thể bắt đầu bằng hai mươi phút sau khi thức dậy: uống nước, mở cửa sổ và để mắt nghỉ khỏi màn hình. Chọn cách phù hợp với công việc và người thân.",
      ],
      [
        "Chú ý đến một điều trước mắt",
        "Mùi cà phê, tiếng chim hoặc ánh sáng trên bàn đều là điểm bắt đầu. Thử làm một việc tại một thời điểm. Không cần biến việc nghỉ ngơi thành một mục tiêu phải hoàn thành.",
      ],
      [
        "Mang nhịp chậm về nhà",
        "Sau chuyến đi, giữ lại một thói quen nhỏ khiến bạn thấy dễ chịu. Một bữa sáng không cuộn tin hay một đoạn đi bộ ngắn đều có thể giúp ngày thường có thêm khoảng thở.",
      ],
    ],
  },
  {
    slug: "mang-den-di-nhe-va-o-lau",
    title: "Măng Đen: đi nhẹ và ở lâu hơn một chút",
    category: "Điểm đến",
    date: "2026-05-28",
    minutes: 5,
    image: forest,
    excerpt:
      "Những căn nhà giữa mảng xanh, khí trời mát và một lịch trình để thiên nhiên quyết định một phần.",
    sections: [
      [
        "Chừa thời gian cho đường đi",
        "Tìm hiểu tuyến đường, phương tiện phù hợp và dự báo trước ngày khởi hành. Hạn chế lái xe khi mệt hoặc trời tối ở đoạn đường lạ. Dừng nghỉ thường xuyên để chuyến đi dễ chịu hơn.",
      ],
      [
        "Chọn nơi ở làm điểm bắt đầu",
        "Một nơi ở có khu sinh hoạt chung và bếp có thể giúp bạn giảm số chuyến di chuyển. Xác nhận trước tiện nghi, giờ nhận phòng và cách liên lạc khi đến nơi. Lưu hướng dẫn đường đi để dùng ngoại tuyến.",
      ],
      [
        "Tôn trọng những khoảng xanh",
        "Đi theo lối được phép, không đốt lửa ngoài khu vực quy định và mang rác về đúng nơi. Giữ khoảng cách với động vật, không hái cây và ưu tiên trải nghiệm do người địa phương hướng dẫn.",
      ],
      [
        "Không cần xem hết mọi thứ",
        "Chọn một vài trải nghiệm vừa với sức và thời gian của bạn. Thêm một đêm ở cùng nơi đôi khi giúp bạn hiểu vùng đất hơn nhiều điểm dừng chỉ ghé vội.",
      ],
    ],
  },
];
export const faqs = [
  [
    "MyStay có thể đặt phòng trực tuyến chưa?",
    "Hiện đây là bản trải nghiệm với dữ liệu mẫu. Bạn có thể xem phòng, tính giá và lưu dự định trên thiết bị. Chưa có xác nhận phòng trống, thanh toán hoặc đặt phòng thật.",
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
    "Bản đồ hiện hiển thị khu vực trung tâm điểm đến để bạn hình dung hành trình, không phải tọa độ căn nhà. Vị trí và hướng dẫn nhận phòng thực tế cần được xác nhận riêng.",
  ],
  [
    "Tôi có thể hủy dự định đã lưu không?",
    "Bạn có thể xóa dự định ngay trong bảng tính giá của phòng. Đây là dữ liệu trên trình duyệt, không phải giao dịch hoặc yêu cầu đã gửi đến chủ nhà.",
  ],
];
