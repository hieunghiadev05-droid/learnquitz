import type { Quiz } from "./quizTypes";

export const historyQuizzes: Quiz[] = [
  {
    "id": "lich-su-dang-bai-01",
    "title": "Lịch sử Đảng — Bài 1: Câu 1–50",
    "subject": "Lịch sử Đảng Cộng sản Việt Nam",
    "topic": "Lịch sử Đảng Cộng sản Việt Nam",
    "description": "Phần 1/6 · 50 câu theo thứ tự trong tài liệu được cung cấp.",
    "duration": 50,
    "level": "Trung bình",
    "accent": "green",
    "questions": [
      {
        "id": "party-history-001",
        "sourceNumber": 1,
        "prompt": "Thời gian thực dân Pháp tiến hành khai thác thuộc địa lần thứ nhất ở Việt Nam khi nào?",
        "options": [
          "1858-1884",
          "1884-1896",
          "1897-1914",
          "1914-1918"
        ],
        "answer": 2,
        "explanation": "Sau khi cơ bản bình định xong về quân sự (1896), Toàn quyền Paul Doumer tiến hành chương trình khai thác thuộc địa lần thứ nhất từ 1897 đến khi Thế chiến I bùng nổ (1914)."
      },
      {
        "id": "party-history-002",
        "sourceNumber": 2,
        "prompt": "Trong đợt khai thác thuộc địa lần thứ nhất của thực dân Pháp ở nước ta có giai cấp mới nào được hình thành?",
        "options": [
          "Giai cấp tư sản",
          "Giai cấp tư sản và công nhân",
          "Giai cấp công nhân",
          "Giai cấp tiểu tư sản"
        ],
        "answer": 2,
        "explanation": "Cuộc khai thác thuộc địa lần thứ nhất làm xuất hiện giai cấp công nhân Việt Nam. Giai cấp tư sản và tiểu tư sản chỉ mới hình thành dưới dạng tầng lớp, chưa thành giai cấp hoàn chỉnh (phải đến đợt khai thác lần hai 1919–1929 mới hình thành rõ nét)."
      },
      {
        "id": "party-history-003",
        "sourceNumber": 3,
        "prompt": "Trước Chiến tranh thế giới thứ nhất, ở Việt Nam có những giai cấp nào?",
        "options": [
          "Địa chủ phong kiến và nông dân",
          "Địa chủ phong kiến, nông dân, tư sản, tiểu tư sản và công nhân",
          "Địa chủ phong kiến, nông dân và công nhân",
          "Địa chủ phong kiến, nông dân và tiểu tư sản"
        ],
        "answer": 2,
        "explanation": "Trước Chiến tranh thế giới thứ nhất (1914), xã hội Việt Nam tồn tại hai giai cấp cũ (địa chủ phong kiến, nông dân) và một giai cấp mới ra đời (công nhân)."
      },
      {
        "id": "party-history-004",
        "sourceNumber": 4,
        "prompt": "Dưới chế độ thực dân phong kiến, giai cấp nông dân Việt Nam có yêu cầu bức thiết nhất là gì?",
        "options": [
          "Độc lập dân tộc",
          "Ruộng đất",
          "Quyền bình đẳng nam, nữ",
          "Được giảm tô, giảm tức"
        ],
        "answer": 0,
        "explanation": "Trong xã hội thuộc địa nửa phong kiến, người nông dân chịu hai tầng áp bức nhưng mâu thuẫn dân tộc là chủ yếu nhất, nên yêu cầu bức thiết nhất của họ là độc lập dân tộc, sau đó mới đến ruộng đất."
      },
      {
        "id": "party-history-005",
        "sourceNumber": 5,
        "prompt": "Mâu thuẫn cơ bản và chủ yếu ở Việt Nam đầu thế kỷ XX là mâu thuẫn nào?",
        "options": [
          "Mâu thuẫn giữa giai cấp nông dân với giai cấp địa chủ phong kiến",
          "Mâu thuẫn giữa giai cấp công nhân với giai cấp tư sản",
          "Mâu thuẫn giữa công nhân và nông dân với đế quốc và phong kiến",
          "Mâu thuẫn giữa dân tộc Việt Nam với đế quốc xâm lược và tay sai của chúng"
        ],
        "answer": 3,
        "explanation": "Dưới ách thống trị của thực dân Pháp, mâu thuẫn giữa toàn thể dân tộc Nam với đế quốc xâm lược và tay sai trở thành mâu thuẫn cơ bản và chủ yếu nhất cần giải quyết trước tiên."
      },
      {
        "id": "party-history-006",
        "sourceNumber": 6,
        "prompt": "Đặc điểm ra đời của giai cấp công nhân Việt Nam như thế nào?",
        "options": [
          "Ra đời trước giai cấp tư sản, trong cuộc khai thác thuộc địa lần thứ nhất của thực dân Pháp.",
          "Phần lớn xuất thân từ nông dân.",
          "Chịu sự áp bức và bóc lột của đế quốc, phong kiến và tư sản",
          "Cả a, b và c"
        ],
        "answer": 3,
        "explanation": "Giai cấp công nhân Việt Nam ra đời trước tư sản dân tộc, phần lớn xuất thân từ nông dân bị bần cùng hóa, chịu ba tầng áp bức bóc lột (đế quốc, phong kiến, tư sản)."
      },
      {
        "id": "party-history-007",
        "sourceNumber": 7,
        "prompt": "Những giai cấp bị trị ở Việt Nam dưới chế độ thuộc địa của đế quốc Pháp là:",
        "options": [
          "Công nhân và nông dân",
          "Công nhân, nông dân, tiểu tư sản",
          "Công nhân, nông dân, tiểu tư sản, tư sản dân tộc",
          "Công nhân, nông dân, tiểu tư sản, tư sản dân tộc, địa chủ vừa và nhỏ"
        ],
        "answer": 3,
        "explanation": "Tất cả các giai cấp, tầng lớp này đều bị đế quốc Pháp chèn ép, kìm hãm về kinh tế và mất quyền tự do chính trị nên đều thuộc lực lượng bị trị."
      },
      {
        "id": "party-history-008",
        "sourceNumber": 8,
        "prompt": "Khi nào phong trào công nhân Việt Nam hoàn toàn trở thành một phong trào tự giác?",
        "options": [
          "Năm 1920 (tổ chức công hội ở Sài Gòn được thành lập)",
          "Năm 1925 (cuộc bãi công Ba Son)",
          "Năm 1929 (sự ra đời ba tổ chức cộng sản)",
          "Năm 1930 (Đảng Cộng sản Việt Nam ra đời)"
        ],
        "answer": 3,
        "explanation": "Cuộc bãi công Ba Son (8/1925) đánh dấu bước chuyển từ tự phát sang tự giác; đến năm 1930 khi Đảng Cộng sản Việt Nam ra đời, phong trào công nhân mới hoàn toàn trở thành phong trào tự giác."
      },
      {
        "id": "party-history-009",
        "sourceNumber": 9,
        "prompt": "Nguyễn ái Quốc lựa chọn con đường giải phóng dân tộc theo khuynh hướng chính trị vô sản vào thời gian nào?",
        "options": [
          "1917",
          "1918",
          "1919",
          "1920"
        ],
        "answer": 3,
        "explanation": "Tháng 7/1920, Nguyễn Ái Quốc đọc Sơ thảo Luận cương của Lênin; tháng 12/1920, Người bỏ phiếu tán thành Quốc tế III tại Đại hội Tua, chính thức lựa chọn con đường cách mạng vô sản."
      },
      {
        "id": "party-history-010",
        "sourceNumber": 10,
        "prompt": "Báo Đời sống công nhân là của tổ chức nào?",
        "options": [
          "Đảng Xã hội Pháp",
          "Đảng Cộng sản Pháp",
          "Tổng Liên đoàn Lao động Pháp",
          "Hội Liên hiệp thuộc địa"
        ],
        "answer": 2,
        "explanation": "Báo Đời sống công nhân (La Vie Ouvrière) là cơ quan ngôn luận của Tổng Liên đoàn Lao động Pháp, nơi Nguyễn Ái Quốc từng viết nhiều bài tố cáo tội ác thực dân."
      },
      {
        "id": "party-history-011",
        "sourceNumber": 11,
        "prompt": "Hội Liên hiệp thuộc địa được thành lập vào năm nào?",
        "options": [
          "1920",
          "1921",
          "1923",
          "1924"
        ],
        "answer": 1,
        "explanation": "Năm 1921, được sự giúp đỡ của Đảng Cộng sản Pháp, Nguyễn Ái Quốc cùng một số nhà cách mạng các nước thuộc địa Pháp thành lập Hội Liên hiệp thuộc địa ở Pari."
      },
      {
        "id": "party-history-012",
        "sourceNumber": 12,
        "prompt": "Nguyễn ái Quốc đã đọc Sơ thảo lần thứ nhất Luận cương về vấn đề dân tộc và vấn đề thuộc địa khi nào? ở đâu?",
        "options": [
          "7/ 1920 - Liên Xô",
          "7/ 1920 - Pháp",
          "7/1920 - Quảng Châu (Trung Quốc)",
          "8/1920 - Trung Quốc"
        ],
        "answer": 1,
        "explanation": "Tháng 7/1920, tại Pháp, Nguyễn Ái Quốc đọc Sơ thảo lần thứ nhất những luận cương về vấn đề dân tộc và vấn đề thuộc địa của V.I. Lênin đăng trên báo Nhân đạo."
      },
      {
        "id": "party-history-013",
        "sourceNumber": 13,
        "prompt": "Sự kiện nào được Nguyễn ái Quốc đánh giá \"như chim én nhỏ báo hiệu mùa Xuân\"?",
        "options": [
          "Cách mạng tháng Mười Nga bùng nổ và thắng lợi",
          "Sự thành lập Đảng Cộng sản Pháp",
          "Vụ mưu sát tên toàn quyền Méclanh của Phạm Hồng Thái",
          "Sự thành lập Hội Việt Nam cách mạng thanh niên"
        ],
        "answer": 2,
        "explanation": "Ngày 19/6/1924, tiếng bom Sa Diện (Quảng Châu) của Phạm Hồng Thái tuy không thành công nhưng đã chấn động dư luận, được Nguyễn Ái Quốc ví như “chim én nhỏ báo hiệu mùa Xuân”."
      },
      {
        "id": "party-history-014",
        "sourceNumber": 14,
        "prompt": "Phong trào đòi trả tự do cho cụ Phan Bội Châu diễn ra sôi nổi năm nào?",
        "options": [
          "1924",
          "1925",
          "1926",
          "1927"
        ],
        "answer": 1,
        "explanation": "Tháng 6/1925, cụ Phan Bội Châu bị thực dân Pháp bắt cóc ở Thượng Hải đưa về giam ở Hỏa Lò (Hà Nội), làm bùng lên phong trào đấu tranh đòi ân xá sôi nổi khắp cả nước năm 1925."
      },
      {
        "id": "party-history-015",
        "sourceNumber": 15,
        "prompt": "Nguyễn ái Quốc từ Liên Xô về Quảng Châu (Trung Quốc) vào thời gian nào?",
        "options": [
          "12/1924",
          "12/1925",
          "11/1924",
          "10/1924"
        ],
        "answer": 2,
        "explanation": "Ngày 11/11/1924, Nguyễn Ái Quốc từ Liên Xô về đến Quảng Châu (Trung Quốc) để trực tiếp chuẩn bị về tổ chức và cán bộ cho việc thành lập Đảng."
      },
      {
        "id": "party-history-016",
        "sourceNumber": 16,
        "prompt": "Hội Việt Nam Cách mạng Thanh niên thực hiện chủ trương \"vô sản hoá\" khi nào?",
        "options": [
          "Cuối năm 1926 đầu năm 1927",
          "Cuối năm 1927 đầu năm 1928",
          "Cuối năm 1928 đầu năm 1929",
          "Cuối năm 1929 đầu năm 1930"
        ],
        "answer": 2,
        "explanation": "Từ cuối năm 1928 đến đầu năm 1929, Hội Việt Nam Cách mạng Thanh niên thực hiện phong trào “vô sản hóa”, đưa hội viên vào nhà máy, hầm mỏ, đồn điền cùng lao động và tuyên truyền cách mạng."
      },
      {
        "id": "party-history-017",
        "sourceNumber": 17,
        "prompt": "Tên chính thức của tổ chức này được đặt tại Đại hội lần thứ nhất ở Quảng Châu (tháng 5-1929) là gì?",
        "options": [
          "Việt Nam Thanh niên cách mạng đồng chí Hội",
          "Hội Việt Nam cách mạng đồng minh",
          "Hội Việt Nam độc lập đồng minh",
          "Hội Việt Nam Cách mạng Thanh niên"
        ],
        "answer": 3,
        "explanation": "Tại Đại hội lần thứ nhất của Hội (tháng 5/1929 tại Hương Cảng/Quảng Châu), tổ chức này xác định tên gọi chính thức là Hội Việt Nam Cách mạng Thanh niên."
      },
      {
        "id": "party-history-018",
        "sourceNumber": 18,
        "prompt": "Việt Nam Quốc dân Đảng được thành lập vào thời gian nào?",
        "options": [
          "12/1927",
          "11/1926",
          "8/1925",
          "7/1925"
        ],
        "answer": 0,
        "explanation": "Ngày 25/12/1927, Việt Nam Quốc dân Đảng được thành lập tại Hà Nội trên cơ sở hạt nhân là Nam Đồng thư xã."
      },
      {
        "id": "party-history-019",
        "sourceNumber": 19,
        "prompt": "Ai là người đã tham gia sáng lập Việt Nam Quốc dân Đảng 1927 ?",
        "options": [
          "Tôn Quang Phiệt",
          "Trần Huy Liệu",
          "Phạm Tuấn Tài",
          "Nguyễn Thái Học"
        ],
        "answer": 3,
        "explanation": "Nguyễn Thái Học là người sáng lập và giữ vai trò lãnh tụ tối cao của Việt Nam Quốc dân Đảng (cùng Phó Đức Chính, Nhượng Tống...)."
      },
      {
        "id": "party-history-020",
        "sourceNumber": 20,
        "prompt": "Khởi nghĩa Yên Bái nổ ra vào thời gian nào?",
        "options": [
          "9-2-1930",
          "9-3-1930",
          "3-2-1930",
          "9-3-1931"
        ],
        "answer": 0,
        "explanation": "Đêm 9/2/1930, Việt Nam Quốc dân Đảng phát động cuộc khởi nghĩa vũ trang ở Yên Bái với khẩu hiệu “Không thành công cũng thành nhân”."
      },
      {
        "id": "party-history-021",
        "sourceNumber": 21,
        "prompt": "Tổ chức cộng sản nào ra đời đầu tiên ở Việt Nam?",
        "options": [
          "Hội Việt Nam cách mạng thanh niên",
          "Đông Dương cộng sản Đảng",
          "An Nam cộng sản Đảng",
          "Đông Dương cộng sản liên đoàn"
        ],
        "answer": 1,
        "explanation": "Đông Dương Cộng sản Đảng thành lập ngày 17/6/1929 tại số nhà 312 phố Khâm Thiên (Hà Nội), là tổ chức cộng sản đầu tiên ra đời ở Việt Nam."
      },
      {
        "id": "party-history-022",
        "sourceNumber": 22,
        "prompt": "Chi bộ cộng sản đầu tiên ở Việt Nam được thành lập khi nào?",
        "options": [
          "Cuối tháng 3/1929",
          "Đầu tháng 3/1929",
          "4/1929",
          "5/1929"
        ],
        "answer": 0,
        "explanation": "Cuối tháng 3/1929, một số hội viên tiên tiến của Hội Việt Nam Cách mạng Thanh niên ở Bắc Kỳ đã lập ra Chi bộ Cộng sản đầu tiên tại số nhà 5D phố Hàm Long (Hà Nội)."
      },
      {
        "id": "party-history-023",
        "sourceNumber": 23,
        "prompt": "Chi bộ cộng sản đầu tiên gồm mấy đảng viên? Ai làm bí thư chi bộ?",
        "options": [
          "5 đảng viên - Bí thư Trịnh Đình Cửu",
          "6 đảng viên - Bí thư Ngô Gia Tự",
          "7 đảng viên - Bí thư Trịnh Đình Cửu",
          "7 đảng viên - Bí thư Trần Văn Cung"
        ],
        "answer": 3,
        "explanation": "Chi bộ Cộng sản đầu tiên gồm 7 đảng viên (Trần Văn Cung, Ngô Gia Tự, Nguyễn Đức Cảnh, Trịnh Đình Cửu, Đỗ Ngọc Du, Dương Hạc Đính, Nguyễn Tuân), do đồng chí Trần Văn Cung (Quốc Anh) làm Bí thư."
      },
      {
        "id": "party-history-024",
        "sourceNumber": 24,
        "prompt": "Đông Dương Cộng sản Đảng và An nam Cộng sản Đảng được ra đời từ tổ chức tiền thân nào?",
        "options": [
          "Tân Việt cách mạng Đảng",
          "Hội Việt Nam cách mạng Thanh niên",
          "Việt Nam cách mạng đồng chí Hội",
          "Cả a, b và c"
        ],
        "answer": 1,
        "explanation": "Tháng 6/1929, bộ phận tiên tiến ở Bắc Kỳ lập Đông Dương Cộng sản Đảng; tháng 8/1929, bộ phận ở Nam Kỳ lập An Nam Cộng sản Đảng — cả hai đều phân hóa từ Hội Việt Nam Cách mạng Thanh niên."
      },
      {
        "id": "party-history-025",
        "sourceNumber": 25,
        "prompt": "Đông Dương cộng sản liên đoàn hợp nhất vào Đảng Cộng sản Việt Nam khi nào?",
        "options": [
          "22/2/ 1930",
          "24/2/1930",
          "24/2/1931",
          "20/2/1931"
        ],
        "answer": 1,
        "explanation": "Ngày 24/2/1930, theo đề nghị của Đông Dương Cộng sản Liên đoàn, Ban Chấp hành Trung ương lâm thời Đảng Cộng sản Việt Nam ra Quyết nghị chấp nhận tổ chức này gia nhập Đảng."
      },
      {
        "id": "party-history-026",
        "sourceNumber": 26,
        "prompt": "Tổ chức Đông Dương Cộng sản Đảng được thành lập vào thời gian nào?",
        "options": [
          "6/1927",
          "6/1928",
          "6/1929",
          "5/1929"
        ],
        "answer": 2,
        "explanation": "Đông Dương Cộng sản Đảng được thành lập vào ngày 17/6/1929 tại Hà Nội, xuất bản báo Búa Liềm làm cơ quan ngôn luận."
      },
      {
        "id": "party-history-027",
        "sourceNumber": 27,
        "prompt": "Tổ chức An Nam Cộng sản Đảng được thành lập vào thời gian nào?",
        "options": [
          "6/1927",
          "6/1928",
          "8/1929",
          "7/1929"
        ],
        "answer": 2,
        "explanation": "An Nam Cộng sản Đảng được thành lập vào tháng 8/1929 tại Nam Kỳ, lấy tờ báo Đỏ làm cơ quan ngôn luận."
      },
      {
        "id": "party-history-028",
        "sourceNumber": 28,
        "prompt": "Tổ chức Đông Dương Cộng sản liên Đoàn được thành lập vào thời gian nào?",
        "options": [
          "7/1927",
          "1/1930",
          "2/1930",
          "3/1930"
        ],
        "answer": 1,
        "explanation": "Bản Tuyên đạt thành lập Đông Dương Cộng sản Liên đoàn ra đời tháng 9/1929, nhưng đại hội chính thức thành lập tại Hà Tĩnh diễn ra vào ngày 1/1/1930 (thường được tính mốc thành lập chính thức là 1/1930)."
      },
      {
        "id": "party-history-029",
        "sourceNumber": 29,
        "prompt": "Thời gian ra bản Tuyên đạt nêu rõ việc thành lập Đông Dương Cộng sản Liên đoàn?",
        "options": [
          "7-1929",
          "9-1929",
          "10-1929",
          "1-1930"
        ],
        "answer": 1,
        "explanation": "Tháng 9/1929, những người giác ngộ cộng sản trong Tân Việt Cách mạng Đảng ở Trung Kỳ ra bản Tuyên đạt tuyên bố thành lập Đông Dương Cộng sản Liên đoàn."
      },
      {
        "id": "party-history-030",
        "sourceNumber": 30,
        "prompt": "Ban Thường vụ Trung ương Đảng ra Quyết nghị chấp nhận Đông Dương cộng sản liên đoàn là một bộ phận của Đảng Cộng sản Việt Nam vào thời gian nào?",
        "options": [
          "22-2-1930",
          "20-2-1930",
          "24-2-1930",
          "22-3-1930"
        ],
        "answer": 2,
        "explanation": "Ngày 24/2/1930, Ban Thường vụ Trung ương Đảng lâm thời ra Quyết nghị chính thức kết nạp Đông Dương Cộng sản Liên đoàn vào Đảng Cộng sản Việt Nam, hoàn tất việc thống nhất ba tổ chức cộng sản."
      },
      {
        "id": "party-history-031",
        "sourceNumber": 31,
        "prompt": "Do đâu Nguyễn ái Quốc đã triệu tập và chủ trì Hội nghị thành lập Đảng đầu năm 1930?",
        "options": [
          "Được sự uỷ nhiệm của Quốc tế Cộng sản",
          "Nhận được chỉ thị của Quốc tế Cộng sản",
          "Sự chủ động của Nguyễn Ái Quốc",
          "Các tổ chức cộng sản trong nước đề nghị"
        ],
        "answer": 2,
        "explanation": "Khi biết tin ba tổ chức cộng sản hoạt động riêng rẽ, công kích lẫn nhau, Nguyễn Ái Quốc đã chủ động từ Xiêm (Thái Lan) sang Hương Cảng triệu tập Hội nghị hợp nhất với tư cách phái viên Quốc tế Cộng sản."
      },
      {
        "id": "party-history-032",
        "sourceNumber": 32,
        "prompt": "Đại biểu các tổ chức cộng sản nào đã tham dự Hội nghị thành lập Đảng đầu năm 1930?",
        "options": [
          "Đông Dương cộng sản Đảng, An Nam cộng sản Đảng và Đông Dương cộng sản liên đoàn",
          "Đông Dương cộng sản Đảng và An Nam cộng sản Đảng",
          "An Nam cộng sản Đảng và Đông Dương cộng sản liên đoàn",
          "Đông Dương cộng sản Đảng và Đông Dương cộng sản liên đoàn"
        ],
        "answer": 1,
        "explanation": "Tham dự Hội nghị thành lập Đảng (từ 6/1 đến 7/2/1930) chỉ có đại biểu của Đông Dương Cộng sản Đảng (Trịnh Đình Cửu, Nguyễn Đức Cảnh) và An Nam Cộng sản Đảng (Châu Văn Liêm, Nguyễn Thiệu)."
      },
      {
        "id": "party-history-033",
        "sourceNumber": 33,
        "prompt": "Hội nghị thành lập Đảng Cộng sản Việt Nam đã thông qua mấy văn kiện?",
        "options": [
          "3 văn kiện",
          "4 văn kiện",
          "5 văn kiện",
          "6 văn kiện"
        ],
        "answer": 1,
        "explanation": "Hội nghị thông qua 4 văn kiện quan trọng do Nguyễn Ái Quốc soạn thảo: Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình tóm tắt và Điều lệ vắn tắt của Đảng."
      },
      {
        "id": "party-history-034",
        "sourceNumber": 34,
        "prompt": "Hội nghị Hợp nhất thành lập Đảng CSVN (3/2/1930) thông qua các văn kiện nào sau đây:",
        "options": [
          "Chánh cương vắn tắt",
          "Sách lược vắn tắt",
          "Điều lệ vắn tắt và Chương trình vắn tắt",
          "Cả A, B và C"
        ],
        "answer": 3,
        "explanation": "Cả bốn văn kiện (Chánh cương vắn tắt, Sách lược vắn tắt, Chương trình vắn tắt, Điều lệ vắn tắt) đều được Hội nghị thông qua đầu năm 1930."
      },
      {
        "id": "party-history-035",
        "sourceNumber": 35,
        "prompt": "Nội dung nào sau đây nằm trong Cương lĩnh đầu tiên của Đảng?",
        "options": [
          "Đánh đổ đế quốc chủ nghĩa Pháp và bọn phong kiến, làm cho nước Nam hoàn toàn độc lập.",
          "Tư sản dân quyền cách mạng là thời kỳ dự bị để làm xã hội cách mạng.",
          "Chỉ có giải phóng giai cấp vô sản thì mới giải phóng được dân tộc.",
          "Đảng có vững cách mạng mới thành công"
        ],
        "answer": 0,
        "explanation": "Đây là nhiệm vụ cốt lõi về chính trị được nêu rõ trong Chánh cương vắn tắt của Đảng (2/1930)."
      },
      {
        "id": "party-history-036",
        "sourceNumber": 36,
        "prompt": "Cương lĩnh đầu tiên của Đảng đã xác định mục tiêu chiến lược của cách mạng Việt Nam là gì?",
        "options": [
          "Làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản.",
          "Xây dựng một nước Việt Nam dân giầu nước mạnh xã hội công bằng, dân chủ và văn minh.",
          "Cách mạng tư sản dân quyền - phản đế và điền địa - lập chính quyền của công nông bằng hình thức Xô viết, để dự bị điều kiện đi tới cách mạng xã hội chủ nghĩa.",
          "Cả a và b."
        ],
        "answer": 0,
        "explanation": "Cương lĩnh chính trị đầu tiên xác định đường lối chiến lược của cách mạng Việt Nam là “chủ trương làm tư sản dân quyền cách mạng và thổ địa cách mạng để đi tới xã hội cộng sản”."
      },
      {
        "id": "party-history-037",
        "sourceNumber": 37,
        "prompt": "Sau Hội nghị thành lập Đảng, Ban chấp hành Trung ương lâm thời của Đảng được thành lập do ai đứng đầu?",
        "options": [
          "Hà Huy Tập",
          "Trần Phú",
          "Lê Hồng Phong",
          "Trịnh Đình Cửu"
        ],
        "answer": 3,
        "explanation": "Sau Hội nghị hợp nhất, Ban Chấp hành Trung ương lâm thời của Đảng được thành lập do đồng chí Trịnh Đình Cửu đứng đầu (phụ trách)."
      },
      {
        "id": "party-history-038",
        "sourceNumber": 38,
        "prompt": "Vào thời điểm nào Nguyễn ái Quốc gửi Quốc tế Cộng sản bản Báo cáo về việc thành lập Đảng Cộng sản Việt Nam?",
        "options": [
          "ngày 8-2-1930",
          "Ngày 10-2-1920",
          "Ngày 18-2-1930",
          "Ngày 28-2-1930"
        ],
        "answer": 2,
        "explanation": "Ngày 18/2/1930, Nguyễn Ái Quốc viết báo cáo gửi Quốc tế Cộng sản thông báo về việc hợp nhất các tổ chức cộng sản thành Đảng Cộng sản Việt Nam."
      },
      {
        "id": "party-history-039",
        "sourceNumber": 39,
        "prompt": "Văn kiện nào của Đảng đặt nhiệm vụ chống đế quốc lên hàng đầu?",
        "options": [
          "Chính cương vắn tắt, Sách lược vắn tắt do Hội nghị thành lập Đảng thông qua",
          "Luận cương chính trị tháng 10-1930 (Dự án cương lĩnh để thảo luận trong Đảng)",
          "Thư của Trung ương gửi cho các cấp đảng bộ (12-1930)",
          "Nghị quyết Đại hội lần thứ nhất của Đảng (3-1935)"
        ],
        "answer": 0,
        "explanation": "Cương lĩnh chính trị đầu tiên (2/1930) đặt nhiệm vụ giải phóng dân tộc, chống đế quốc lên hàng đầu; trong khi Luận cương tháng 10/1930 lại nặng về đấu tranh giai cấp và cách mạng ruộng đất."
      },
      {
        "id": "party-history-040",
        "sourceNumber": 40,
        "prompt": "Trong các điểm sau, chỉ rõ điểm khác nhau giữa Cương lĩnh chính trị đầu tiên của Đảng và Luận cương chính trị tháng 10-1930 là:",
        "options": [
          "Phương hướng chiến lược của cách mạng.",
          "Chủ trương tập hợp lực lượng cách mạng.",
          "Vai trò lãnh đạo cách mạng.",
          "Phương pháp cách mạng."
        ],
        "answer": 1,
        "explanation": "Cương lĩnh đầu tiên chủ trương đoàn kết toàn dân tộc (cả tiểu tư sản, tư sản dân tộc, trung tiểu địa chủ yêu nước); còn Luận cương 10/1930 chỉ coi trọng công – nông, đánh giá thấp vai trò các tầng lớp khác."
      },
      {
        "id": "party-history-041",
        "sourceNumber": 41,
        "prompt": "Văn kiện nào của Đảng nhấn mạnh \"vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền\"?",
        "options": [
          "Chính cương vắn tắt, Sách lược vắn tắt.",
          "Chỉ thị thành lập Hội phản đế đồng minh (18-11-1930).",
          "Luận cương chính trị tháng 10-1930.",
          "Chung quanh vấn đề chiến sách mới của Đảng (10-1936)."
        ],
        "answer": 2,
        "explanation": "Luận cương chính trị tháng 10/1930 (do Trần Phú khởi thảo) khẳng định: “Vấn đề thổ địa là cái cốt của cách mạng tư sản dân quyền”."
      },
      {
        "id": "party-history-042",
        "sourceNumber": 42,
        "prompt": "Lần đầu tiên nhân dân Việt Nam kỷ niệm ngày Quốc tế lao động vào năm nào?",
        "options": [
          "1930",
          "1931",
          "1936",
          "1938"
        ],
        "answer": 0,
        "explanation": "Ngày 1/5/1930, dưới sự lãnh đạo của Đảng, lần đầu tiên giai cấp công nhân và nhân dân lao động Việt Nam biểu tình kỷ niệm ngày Quốc tế Lao động, thể hiện tình đoàn kết vô sản quốc tế."
      },
      {
        "id": "party-history-043",
        "sourceNumber": 43,
        "prompt": "Cao trào cách mạng Việt Nam năm 1930 bắt đầu bị đế quốc Pháp đàn áp khốc liệt từ khi nào?",
        "options": [
          "Đầu năm 1930",
          "Cuối năm 1930",
          "Đầu năm 1931",
          "Cuối năm 1931"
        ],
        "answer": 1,
        "explanation": "Từ cuối năm 1930 (sau cuộc biểu tình Hưng Nguyên ngày 12/9/1930), thực dân Pháp tiến hành khủng bố trắng vô cùng khốc liệt hòng dập tắt phong trào Xô viết Nghệ - Tĩnh."
      },
      {
        "id": "party-history-044",
        "sourceNumber": 44,
        "prompt": "Tên của lực lượng vũ trang được thành lập ở Nghệ Tĩnh trong cao trào cách mạng năm 1930 là gì?",
        "options": [
          "Du kích",
          "Tự vệ",
          "Tự vệ đỏ",
          "Tự vệ chiến đấu"
        ],
        "answer": 2,
        "explanation": "Trong cao trào Xô viết Nghệ - Tĩnh (1930–1931), các đội tự vệ vũ trang của quần chúng được thành lập và mang tên là Tự vệ đỏ."
      },
      {
        "id": "party-history-045",
        "sourceNumber": 45,
        "prompt": "Chính quyền Xô viết ở một số vùng nông thôn Nghệ - Tĩnh được thành lập trong khoảng thời gian nào?",
        "options": [
          "Đầu năm 1930",
          "Cuối năm 1930",
          "Đầu năm 1931",
          "Cuối năm 1931"
        ],
        "answer": 1,
        "explanation": "Từ tháng 9/1930 (cuối năm 1930), hệ thống chính quyền địch ở nhiều huyện, xã thuộc Nghệ An và Hà Tĩnh tan rã, các Ban Chấp hành Nông hội xã đứng ra quản lý như hình thức chính quyền Xô viết."
      },
      {
        "id": "party-history-046",
        "sourceNumber": 46,
        "prompt": "Nguyên nhân chủ yếu và có ý nghĩa quyết định sự bùng nổ và phát triển của cao trào cách mạng Việt Nam năm 1930?",
        "options": [
          "Tác động tiêu cực của cuộc khủng hoảng kinh tế 1929-1933",
          "Chính sách khủng bố trắng của đế quốc Pháp",
          "Chính sách tăng cường vơ vét bóc lột của đế quốc Pháp",
          "Sự lãnh đạo của Đảng Cộng sản Việt Nam"
        ],
        "answer": 3,
        "explanation": "Các yếu tố kinh tế – xã hội chỉ là điều kiện khách quan; sự ra đời và lãnh đạo kịp thời, đúng đắn của Đảng Cộng sản Việt Nam là nhân tố chủ yếu, quyết định sự bùng nổ cao trào 1930–1931."
      },
      {
        "id": "party-history-047",
        "sourceNumber": 47,
        "prompt": "Luận cương Chính trị do đồng chí Trần Phú khởi thảo ra đời vào thời gian nào?",
        "options": [
          "2-1930",
          "10-1930",
          "9-1930",
          "8-1930"
        ],
        "answer": 1,
        "explanation": "Luận cương chính trị do đồng chí Trần Phú khởi thảo được thông qua tại Hội nghị lần thứ nhất Ban Chấp hành Trung ương Đảng tháng 10/1930 tại Hương Cảng (Trung Quốc)."
      },
      {
        "id": "party-history-048",
        "sourceNumber": 48,
        "prompt": "Hội nghị lần thứ nhất Ban chấp hành Trung ương 10/1930 do ai chủ trì?",
        "options": [
          "Hồ Chí Minh",
          "Lê Duẩn",
          "Trường Chinh",
          "Trần Phú"
        ],
        "answer": 3,
        "explanation": "Đồng chí Trần Phú chủ trì Hội nghị Trung ương lần thứ nhất (tháng 10/1930) và trình bày dự thảo Luận cương chính trị."
      },
      {
        "id": "party-history-049",
        "sourceNumber": 49,
        "prompt": "Hội nghị Ban chấp hành TƯ tháng 10 năm 1930 đã cử ra bao nhiêu uỷ viên?",
        "options": [
          "4 uỷ viên",
          "5 uỷ viên",
          "6 uỷ viên",
          "7 uỷ viên"
        ],
        "answer": 3,
        "explanation": "Hội nghị Trung ương tháng 10/1930 đã bầu ra Ban Chấp hành Trung ương chính thức gồm 7 ủy viên (trong đó Thường vụ Trung ương gồm 3 đồng chí)."
      },
      {
        "id": "party-history-050",
        "sourceNumber": 50,
        "prompt": "Ai là Tổng Bí thư đầu tiên của Đảng?",
        "options": [
          "Hồ Chí Minh",
          "Trần Văn Cung",
          "Trần Phú",
          "Lê Hồng Phong"
        ],
        "answer": 2,
        "explanation": "Tại Hội nghị Trung ương tháng 10/1930, đồng chí Trần Phú được bầu làm Tổng Bí thư đầu tiên của Đảng Cộng sản Đông Dương."
      }
    ]
  },
  {
    "id": "lich-su-dang-bai-02",
    "title": "Lịch sử Đảng — Bài 2: Câu 51–100",
    "subject": "Lịch sử Đảng Cộng sản Việt Nam",
    "topic": "Lịch sử Đảng Cộng sản Việt Nam",
    "description": "Phần 2/6 · 50 câu theo thứ tự trong tài liệu được cung cấp.",
    "duration": 50,
    "level": "Trung bình",
    "accent": "green",
    "questions": [
      {
        "id": "party-history-051",
        "sourceNumber": 51,
        "prompt": "Đại hội lần thứ VII Quốc tế Cộng sản họp ở Matxcơva vào thời gian nào?",
        "options": [
          "25-7 đến ngày 20-8-1935",
          "25-7 đến ngày 25-8-1935",
          "20-7 đến ngày 20-8-1935",
          "10-7 đến ngày 20-7-1935"
        ],
        "answer": 0,
        "explanation": "Đại hội lần thứ VII của Quốc tế Cộng sản họp tại Matxcơva (Liên Xô) từ ngày 25/7 đến 20/8/1935, xác định kẻ thù nguy hiểm trước mắt là chủ nghĩa phát xít."
      },
      {
        "id": "party-history-052",
        "sourceNumber": 52,
        "prompt": "Được sự chỉ đạo của Quốc tế Cộng sản, ban lãnh đạo của Đảng ở nước ngoài được thành lập vào năm nào?",
        "options": [
          "Năm 1933",
          "Năm 1934",
          "Năm 1935",
          "1932"
        ],
        "answer": 1,
        "explanation": "Tháng 3/1934, Ban Chỉ huy ở ngoài của Đảng Cộng sản Đông Dương được thành lập tại Ma Cao (Trung Quốc) để thống nhất lãnh đạo phong trào trong nước và chuẩn bị Đại hội I."
      },
      {
        "id": "party-history-053",
        "sourceNumber": 53,
        "prompt": "Được sự chỉ đạo của Quốc tế Cộng sản, ban lãnh đạo của Đảng ở nước ngoài do ai đứng đầu?",
        "options": [
          "Hà Huy Tập",
          "Nguyễn Văn Cừ",
          "Trường Chinh",
          "Lê Hồng Phong"
        ],
        "answer": 3,
        "explanation": "Ban Chỉ huy ở ngoài của Đảng thành lập năm 1934 do đồng chí Lê Hồng Phong đứng đầu (cùng Hà Huy Tập, Nguyễn Văn Dựt)."
      },
      {
        "id": "party-history-054",
        "sourceNumber": 54,
        "prompt": "Được sự giúp đỡ của Quốc tế Cộng sản, Đảng ta đã kịp thời công bố chương trình hành động của Đảng Cộng sản Đông Dương vào thời gian nào?",
        "options": [
          "Tháng 5 năm 1932",
          "Tháng 6 năm 1932",
          "Tháng 7 năm 1932",
          "Tháng 8 năm 1932"
        ],
        "answer": 1,
        "explanation": "Tháng 6/1932, dưới sự chỉ đạo của Quốc tế Cộng sản, đồng chí Lê Hồng Phong cùng một số đồng chí khác công bố Chương trình hành động của Đảng Cộng sản Đông Dương để khôi phục phong trào."
      },
      {
        "id": "party-history-055",
        "sourceNumber": 55,
        "prompt": "Quốc tế Cộng sản họp Đại hội lần thứ 7 ở đâu khi nào?",
        "options": [
          "Tháng 7 năm 1935, ở Béc lin.",
          "Tháng 7 năm 1935, ở Pa ri",
          "Tháng 7 năm 1935, ở Luân Đôn",
          "Tháng 7 năm 1935, ở Matxcơva"
        ],
        "answer": 3,
        "explanation": "Đại hội VII Quốc tế Cộng sản khai mạc tháng 7/1935 tại thủ đô Matxcơva (Liên Xô), đoàn đại biểu Đảng ta do Lê Hồng Phong dẫn đầu tham dự."
      },
      {
        "id": "party-history-056",
        "sourceNumber": 56,
        "prompt": "Hội nghị nào của Ban chấp hành Trung ương Đảng chủ trương tạm gác các khẩu hiệu \"độc lập dân tộc\" và \"cách mạng ruộng đất\"",
        "options": [
          "Hội nghị họp tháng 10-1930",
          "Hội nghị họp tháng 7-1936",
          "Hội nghị họp tháng 11-1939",
          "Hội nghị họp tháng 5-1941"
        ],
        "answer": 1,
        "explanation": "Hội nghị Trung ương tháng 7/1936 (tại Thượng Hải) quyết định tạm gác khẩu hiệu “đánh đổ đế quốc Pháp, Đông Dương hoàn toàn độc lập” và “tịch thu ruộng đất địa chủ chia cho dân cày” để tập trung chống phát xít, đòi dân sinh dân chủ."
      },
      {
        "id": "party-history-057",
        "sourceNumber": 57,
        "prompt": "Mục tiêu cụ thể trước mắt của cao trào cách mạng 1936-1939 là gì?",
        "options": [
          "Độc lập dân tộc.",
          "Các quyền dân chủ đơn sơ.",
          "Ruộng đất cho dân cày.",
          "Tất cả các mục tiêu trên."
        ],
        "answer": 1,
        "explanation": "Mục tiêu trước mắt giai đoạn 1936–1939 là đấu tranh chống chế độ phản động thuộc địa, chống phát xít, chống chiến tranh, đòi tự do, dân sinh, dân chủ, cơm áo và hòa bình."
      },
      {
        "id": "party-history-058",
        "sourceNumber": 58,
        "prompt": "Cho biết đối tượng của cách mạng trong giai đoạn 1936-1939",
        "options": [
          "Bọn đế quốc xâm lược.",
          "Địa chủ phong kiến.",
          "Đế quốc và phong kiến.",
          "Một bộ phận đế quốc xâm lược và tay sai."
        ],
        "answer": 3,
        "explanation": "Đảng xác định kẻ thù trực tiếp trước mắt là bọn phản động thuộc địa (một bộ phận đế quốc phản động Pháp ở Đông Dương) và tay sai của chúng."
      },
      {
        "id": "party-history-059",
        "sourceNumber": 59,
        "prompt": "Phong trào Đông Dương Đại hội sôi nổi nhất năm nào?",
        "options": [
          "1936",
          "1937",
          "1938",
          "1939"
        ],
        "answer": 0,
        "explanation": "Giữa năm 1936, nhân dịp Chính phủ Mặt trận Nhân dân Pháp cử phái đoàn sang điều tra tình hình Đông Dương, phong trào Đông Dương Đại hội bùng lên mạnh mẽ nhất để thu thập dân nguyện."
      },
      {
        "id": "party-history-060",
        "sourceNumber": 60,
        "prompt": "Trong cao trào dân chủ 1936-1939 Đảng chủ trương tập hợp những lực lượng nào nào?",
        "options": [
          "Công nhân và nông dân.",
          "Cả dân tộc Việt Nam.",
          "Công nhân, nông dân, tiểu tư sản, tư sản, địa chủ.",
          "Mọi lực lượng dân tộc và một bộ phận người Pháp ở Đông Dương."
        ],
        "answer": 3,
        "explanation": "Đảng chủ trương lập Mặt trận Thống nhất Nhân dân Phản đế Đông Dương (sau đổi là Mặt trận Dân chủ Đông Dương), tập hợp rộng rãi mọi lực lượng yêu nước, dân chủ tiến bộ, kể cả người Pháp chống phát xít ở Đông Dương."
      },
      {
        "id": "party-history-061",
        "sourceNumber": 61,
        "prompt": "Hội nghị Ban chấp hành Trung ương Đảng họp tháng 7-1936 chủ trương thành lập mặt trận nào?",
        "options": [
          "Mặt trận dân chủ Đông Dương.",
          "Mặt trận nhân dân phản đế Đông Dương.",
          "Mặt trận dân tộc thống nhất phản đế Đông Dương.",
          "Mặt trận phản đế đồng minh Đông Dương."
        ],
        "answer": 1,
        "explanation": "Tại Hội nghị tháng 7/1936, tên gọi ban đầu được quyết định là Mặt trận Thống nhất Nhân dân Phản đế Đông Dương; đến tháng 3/1938 mới đổi tên thành Mặt trận Dân chủ Đông Dương."
      },
      {
        "id": "party-history-062",
        "sourceNumber": 62,
        "prompt": "Cho biết hình thức tổ chức và đấu tranh trong giai đoạn 1936-1939?",
        "options": [
          "Công khai, hợp pháp.",
          "Nửa công khai, nửa hợp pháp.",
          "Bí mật, bất hợp pháp.",
          "Tất cả các hình thức trên."
        ],
        "answer": 3,
        "explanation": "Đảng kết hợp linh hoạt mọi hình thức tổ chức và đấu tranh: công khai và bí mật, hợp pháp và bất hợp pháp, nửa công khai và nửa hợp pháp nhằm tận dụng điều kiện thuận lợi thời kỳ Mặt trận Nhân dân Pháp cầm quyền."
      },
      {
        "id": "party-history-063",
        "sourceNumber": 63,
        "prompt": "Điều kiện nào tạo ra khả năng đấu tranh công khai hợp pháp cho phong trào cách mạng Đông Dương giai đoạn 1936-1939?",
        "options": [
          "Sự xuất hiện chủ nghĩa phát xít và nguy cơ chiến tranh thế giới",
          "Chủ trương chuyển hướng chiến lược cách mạng thế giới của Quốc tế Cộng sản",
          "Mặt trận nhân dân Pháp lên cầm quyền",
          "Tất cả các điều kiện trên"
        ],
        "answer": 2,
        "explanation": "Tháng 6/1936, Chính phủ Mặt trận Nhân dân Pháp lên cầm quyền, ban hành một số cải cách tiến bộ và nới lỏng quyền tự do dân chủ ở thuộc địa, tạo điều kiện cho ta đấu tranh công khai, hợp pháp."
      },
      {
        "id": "party-history-064",
        "sourceNumber": 64,
        "prompt": "Ai là người viết tác phẩm \"Tự chỉ trích\"?",
        "options": [
          "Nguyễn Văn Cừ",
          "Lê Hồng Phong",
          "Hà Huy Tập",
          "Phan Đăng Lưu"
        ],
        "answer": 0,
        "explanation": "Tháng 7/1939, Tổng Bí thư Nguyễn Văn Cừ xuất bản tác phẩm Tự chỉ trích, thẳng thắn phê bình những sai lầm hữu khuynh, cô độc trong nội bộ Đảng giai đoạn 1936–1939."
      },
      {
        "id": "party-history-065",
        "sourceNumber": 65,
        "prompt": "Chiến tranh thế giới II bùng nổ vào thời gian nào?",
        "options": [
          "1937",
          "1938",
          "1939",
          "1940"
        ],
        "answer": 2,
        "explanation": "Ngày 1/9/1939, phát xít Đức tấn công Ba Lan, Chiến tranh thế giới thứ hai chính thức bùng nổ."
      },
      {
        "id": "party-history-066",
        "sourceNumber": 66,
        "prompt": "Chủ trương điều chỉnh chiến lược cách mạng của Đảng được bắt đầu từ Hội nghị Trung ương nào?",
        "options": [
          "Hội nghị Trung ương 6",
          "Hội nghị Trung ương 7",
          "Hội nghị Trung ương 8",
          "Hội nghị Trung ương 9"
        ],
        "answer": 0,
        "explanation": "Hội nghị Trung ương 6 (tháng 11/1939) mở đầu sự chuyển hướng chỉ đạo chiến lược của Đảng, đặt nhiệm vụ giải phóng dân tộc lên hàng đầu."
      },
      {
        "id": "party-history-067",
        "sourceNumber": 67,
        "prompt": "Hội nghị Trung ương 6 (11-1939) họp tại đâu?",
        "options": [
          "Tân Trào (Tuyên Quang)",
          "Bà Điểm (Gia Định)",
          "Đình Bảng (Bắc Ninh)",
          "Thái Nguyên"
        ],
        "answer": 1,
        "explanation": "Hội nghị Trung ương 6 (11/1939) họp tại làng Bà Điểm (huyện Hóc Môn, tỉnh Gia Định) do Tổng Bí thư Nguyễn Văn Cừ chủ trì."
      },
      {
        "id": "party-history-068",
        "sourceNumber": 68,
        "prompt": "Quân đội phát xít Nhật vào xâm lược nước ta tháng, năm nào?",
        "options": [
          "9- 1939",
          "9- 1940",
          "3- 1941",
          "2-1940"
        ],
        "answer": 1,
        "explanation": "Tháng 9/1940, quân đội phát xít Nhật vượt biên giới Việt – Trung tiến đánh Lạng Sơn và đổ bộ vào Hải Phòng, mở đầu cuộc xâm lược Đông Dương."
      },
      {
        "id": "party-history-069",
        "sourceNumber": 69,
        "prompt": "Cuộc khởi nghĩa Bắc Sơn nổ ra ngày nào?",
        "options": [
          "22/9/1940",
          "27/9/1940",
          "23/11/1940",
          "20/11/1940"
        ],
        "answer": 1,
        "explanation": "Ngày 27/9/1940, nhân lúc quân Pháp thua chạy qua châu Bắc Sơn (Lạng Sơn), Đảng bộ địa phương lãnh đạo nhân dân nổi dậy khởi nghĩa Bắc Sơn."
      },
      {
        "id": "party-history-070",
        "sourceNumber": 70,
        "prompt": "Ngày Nam Kỳ khởi nghĩa là ngày nào?",
        "options": [
          "27-9-1940",
          "23-11-1940",
          "13-1-1941",
          "10-1-1941"
        ],
        "answer": 1,
        "explanation": "Đêm 22 rạng sáng 23/11/1940, cuộc khởi nghĩa Nam Kỳ bùng nổ mạnh mẽ ở hầu hết các tỉnh Nam Bộ dưới sự lãnh đạo của Xứ ủy Nam Kỳ."
      },
      {
        "id": "party-history-071",
        "sourceNumber": 71,
        "prompt": "Hội nghị Trung ương lần thứ 7 của Đảng họp tại Đình Bảng (Bắc Ninh) vào thời gian nào?",
        "options": [
          "11-1939",
          "11-1940",
          "5-1941",
          "4-1941"
        ],
        "answer": 1,
        "explanation": "Từ ngày 6 đến 9/11/1940, Hội nghị Trung ương lần thứ 7 họp tại làng Đình Bảng (Từ Sơn, Bắc Ninh), tiếp tục khẳng định đường lối chuyển hướng của Hội nghị Trung ương 6."
      },
      {
        "id": "party-history-072",
        "sourceNumber": 72,
        "prompt": "Mặt trận Việt Nam độc lập đồng minh (Việt Minh) được thành lập năm nào?",
        "options": [
          "1940",
          "1941",
          "1942",
          "1943"
        ],
        "answer": 1,
        "explanation": "Ngày 19/5/1941, theo sáng kiến của Nguyễn Ái Quốc tại Hội nghị Trung ương 8, Mặt trận Việt Nam Độc lập Đồng minh (gọi tắt là Việt Minh) chính thức được thành lập."
      },
      {
        "id": "party-history-073",
        "sourceNumber": 73,
        "prompt": "Bạn hãy cho biết tên gọi của các tổ chức quần chúng trong mặt trận Việt Minh?",
        "options": [
          "Dân chủ",
          "Cứu quốc",
          "Phản đế",
          "Giải phóng"
        ],
        "answer": 1,
        "explanation": "Các đoàn thể quần chúng trong Mặt trận Việt Minh đều mang tên là Hội Cứu quốc (Công nhân cứu quốc, Nông dân cứu quốc, Thanh niên cứu quốc, Phụ nữ cứu quốc...)."
      },
      {
        "id": "party-history-074",
        "sourceNumber": 74,
        "prompt": "Mặt trận Việt Minh ra Tuyên ngôn về sự ra đời của Mặt trận vào thời gian nào?",
        "options": [
          "Tháng 5-1941",
          "Tháng 6-1941",
          "Tháng 10-1941",
          "Tháng 11-1941"
        ],
        "answer": 2,
        "explanation": "Ngày 25/10/1941, Mặt trận Việt Minh chính thức công bố Tuyên ngôn, Chương trình và Điều lệ của Việt Minh tới toàn thể quốc dân đồng bào."
      },
      {
        "id": "party-history-075",
        "sourceNumber": 75,
        "prompt": "Hội nghị nào của Ban chấp hành Trung ương Đảng nhấn mạnh giải phóng dân tộc là nhiệm vụ bức thiết nhất",
        "options": [
          "Hội nghị họp tháng 10-1930",
          "Hội nghị họp tháng 11-1939",
          "Hội nghị họp tháng 11-1940",
          "Hội nghị họp tháng 5-1941"
        ],
        "answer": 1,
        "explanation": "Hội nghị Trung ương 6 (11/1939) lần đầu tiên nhấn mạnh giải phóng dân tộc là nhiệm vụ bức thiết hàng đầu của cách mạng Đông Dương (và tiếp tục được hoàn chỉnh ở Hội nghị 11/1940 và 5/1941)."
      },
      {
        "id": "party-history-076",
        "sourceNumber": 76,
        "prompt": "Lần đầu tiên Ban chấp hành Trung ương Đảng chủ trương thành lập chính quyền nhà nước với hình thức cộng hoà dân chủ tại Hội nghị nào?",
        "options": [
          "Hội nghị họp tháng 10-1930",
          "Hội nghị họp tháng 11-1939",
          "Hội nghị họp tháng 11-1940",
          "Hội nghị họp tháng 5-1941"
        ],
        "answer": 1,
        "explanation": "Tại Hội nghị Trung ương 6 (11/1939), Đảng quyết định tạm gác khẩu hiệu lập chính quyền Xô viết công nông binh, thay bằng chủ trương thành lập Chính phủ dân chủ cộng hòa."
      },
      {
        "id": "party-history-077",
        "sourceNumber": 77,
        "prompt": "Ai chủ trì Hội nghị Ban Chấp hành Trung ương Đảng tháng 11/1940?",
        "options": [
          "Nguyễn ái Quốc",
          "Nguyễn Văn Cừ",
          "Trường Chinh",
          "Lê Hồng Phong"
        ],
        "answer": 2,
        "explanation": "Do Tổng Bí thư Nguyễn Văn Cừ đã bị thực dân Pháp bắt (1/1940), đồng chí Trường Chinh chủ trì Hội nghị Trung ương 7 (11/1940) và được cử làm quyền Tổng Bí thư."
      },
      {
        "id": "party-history-078",
        "sourceNumber": 78,
        "prompt": "Hội nghị Ban Chấp hành TƯ Đảng 5/1941 họp ở đâu? Do ai chủ trì ?",
        "options": [
          "Cao Bằng. Nguyễn ái Quốc",
          "Cao Bằng. Trường Chinh",
          "Bắc Cạn. Trường Chinh",
          "Tuyên Quang. Nguyễn ái Quốc"
        ],
        "answer": 0,
        "explanation": "Hội nghị Trung ương 8 (từ 10 đến 19/5/1941) họp tại lán Khuổi Nặm, Pắc Bó (Hà Quảng, Cao Bằng) do lãnh tụ Nguyễn Ái Quốc trực tiếp chủ trì."
      },
      {
        "id": "party-history-079",
        "sourceNumber": 79,
        "prompt": "Ban chấp hành Trung ương Đảng xác định chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm tại Hội nghị nào?",
        "options": [
          "Hội nghị họp tháng 10-1930",
          "Hội nghị họp tháng 11-1939",
          "Hội nghị họp tháng 11-1940",
          "Hội nghị họp tháng 5-1941"
        ],
        "answer": 3,
        "explanation": "Hội nghị Trung ương 8 (5/1941) xác định: chuẩn bị khởi nghĩa vũ trang là nhiệm vụ trung tâm của toàn Đảng, toàn dân trong giai đoạn hiện tại."
      },
      {
        "id": "party-history-080",
        "sourceNumber": 80,
        "prompt": "Mặt trận dân tộc thống nhất phản đế Đông Dương được quyết định thành lập tại Hội nghị nào của Ban chấp hành Trung ương Đảng?",
        "options": [
          "Hội nghị họp tháng 10-1930",
          "Hội nghị họp tháng 11-1939",
          "Hội nghị họp tháng 11-1940",
          "Hội nghị họp tháng 5-1941"
        ],
        "answer": 1,
        "explanation": "Hội nghị Trung ương 6 (11/1939) quyết định thành lập Mặt trận Dân tộc Thống nhất Phản đế Đông Dương thay cho Mặt trận Dân chủ Đông Dương."
      },
      {
        "id": "party-history-081",
        "sourceNumber": 81,
        "prompt": "Ban chấp hành Trung ương Đảng chủ trương thành lập nước Việt Nam dân chủ cộng hoà tại Hội nghị nào?",
        "options": [
          "Hội nghị họp tháng 10-1930",
          "Hội nghị họp tháng 11-1939",
          "Hội nghị họp tháng 11-1940",
          "Hội nghị họp tháng 5-1941"
        ],
        "answer": 3,
        "explanation": "Hội nghị Trung ương 8 (5/1941) chủ trương sau khi đánh đuổi Pháp – Nhật sẽ thành lập nước Việt Nam Dân chủ Cộng hòa theo tinh thần tân dân chủ."
      },
      {
        "id": "party-history-082",
        "sourceNumber": 82,
        "prompt": "Ban chấp hành Trung ương Đảng chủ trương giải quyết vấn đề dân tộc trong khuôn khổ từng nước ở Đông Dương vào thời gian nào?",
        "options": [
          "Tháng 10-1930",
          "Tháng 11-1939",
          "Tháng 11-1940",
          "Tháng 5-1941"
        ],
        "answer": 3,
        "explanation": "Hội nghị Trung ương 8 (5/1941) chủ trương giải quyết vấn đề dân tộc trong khuôn khổ từng nước ở Đông Dương (Việt Nam, Lào, Campuchia), phát huy tinh thần tự lực tự cường của mỗi dân tộc."
      },
      {
        "id": "party-history-083",
        "sourceNumber": 83,
        "prompt": "Hội nghị lần thứ Tám của Ban chấp hành Trung ương Đảng (5-1941) cử ai làm Tổng bí thư?",
        "options": [
          "Nguyễn ái Quốc",
          "Võ Văn Tần",
          "Trường Chinh",
          "Lê Duẩn"
        ],
        "answer": 2,
        "explanation": "Tại Hội nghị Trung ương 8 (5/1941), đồng chí Trường Chinh được bầu làm Tổng Bí thư chính thức của Ban Chấp hành Trung ương Đảng."
      },
      {
        "id": "party-history-084",
        "sourceNumber": 84,
        "prompt": "Một đội vũ trang nhỏ được thành lập ở Cao Bằng gồm 12 chiến sĩ được thành lập vào thời gian nào?",
        "options": [
          "Đầu năm 1941",
          "Cuối năm 1941",
          "Đầu năm 1944",
          "Cuối năm 1944"
        ],
        "answer": 1,
        "explanation": "Cuối năm 1941, Nguyễn Ái Quốc chỉ thị thành lập đội vũ trang tập trung đầu tiên ở Cao Bằng gồm 12 chiến sĩ do Lê Quảng Ba làm đội trưởng."
      },
      {
        "id": "party-history-085",
        "sourceNumber": 85,
        "prompt": "Tổng bộ Việt Minh ra chỉ thị \"Sửa soạn khởi nghĩa\" vào thời gian nào?",
        "options": [
          "5-1944",
          "3-1945",
          "8-1945",
          "6-1945"
        ],
        "answer": 0,
        "explanation": "Ngày 7/5/1944, Tổng bộ Việt Minh ra chỉ thị Sửa soạn khởi nghĩa, kêu gọi nhân dân sắm sửa vũ khí, gấp rút chuẩn bị lực lượng cho tổng khởi nghĩa."
      },
      {
        "id": "party-history-086",
        "sourceNumber": 86,
        "prompt": "Việt Nam Tuyên truyền giải phóng quân được thành lập khi nào?",
        "options": [
          "22-12-1944",
          "19-12-1946",
          "15-5-1945",
          "10-5-1945"
        ],
        "answer": 0,
        "explanation": "Ngày 22/12/1944, tại khu rừng Trần Hưng Đạo (Nguyên Bình, Cao Bằng), Đội Việt Nam Tuyên truyền Giải phóng quân được thành lập theo chỉ thị của Hồ Chí Minh."
      },
      {
        "id": "party-history-087",
        "sourceNumber": 87,
        "prompt": "Đội Việt Nam tuyên truyền giải phóng quân lúc đầu được thành lập có bao nhiêu chiến sĩ?",
        "options": [
          "33",
          "34",
          "35",
          "36"
        ],
        "answer": 1,
        "explanation": "Lúc mới thành lập, Đội Việt Nam Tuyên truyền Giải phóng quân gồm 34 chiến sĩ (có 3 nữ), biên chế thành 3 tiểu đội do đồng chí Võ Nguyên Giáp trực tiếp chỉ huy."
      },
      {
        "id": "party-history-088",
        "sourceNumber": 88,
        "prompt": "Việt Nam Giải phóng quân được thành lập vào thời gian nào?",
        "options": [
          "tháng 9-1940",
          "tháng 12-1941",
          "tháng 12-1944",
          "tháng 5-1945"
        ],
        "answer": 3,
        "explanation": "Ngày 15/5/1945, thực hiện Nghị quyết Hội nghị Quân sự cách mạng Bắc Kỳ, Việt Nam Tuyên truyền Giải phóng quân và Cứu quốc quân hợp nhất thành Việt Nam Giải phóng quân."
      },
      {
        "id": "party-history-089",
        "sourceNumber": 89,
        "prompt": "Tài liệu nào sau đây được đánh giá như một văn kiện mang tính chất cương lĩnh quân sự đầu tiên của Đảng?",
        "options": [
          "Đường cách mạng",
          "Cách đánh du kích",
          "Con đường giải phóng",
          "Chỉ thị thành lập đội Việt Nam tuyên truyền giải phóng quân"
        ],
        "answer": 3,
        "explanation": "Bản Chỉ thị thành lập Đội Việt Nam Tuyên truyền Giải phóng quân (12/1944) của Hồ Chí Minh nêu rõ phương châm xây dựng lực lượng và tác chiến du kích, được coi là cương lĩnh quân sự đầu tiên của Đảng."
      },
      {
        "id": "party-history-090",
        "sourceNumber": 90,
        "prompt": "Chỉ thị \"Nhật - Pháp bắn nhau và hành động của chúng ta\" ra đời khi nào?",
        "options": [
          "9/3/1945",
          "12/3/1945",
          "10/3/1846",
          "12/3/1946"
        ],
        "answer": 1,
        "explanation": "Ngay sau cuộc đảo chính Nhật – Pháp đêm 9/3/1945, ngày 12/3/1945 Ban Thường vụ Trung ương Đảng ra chỉ thị lịch sử Nhật – Pháp bắn nhau và hành động của chúng ta."
      },
      {
        "id": "party-history-091",
        "sourceNumber": 50,
        "prompt": "Bản Chỉ thị Nhật, Pháp bắn nhau và hành động của chúng ta phản ánh nội dung của Hội nghị nào?",
        "options": [
          "Hội nghị Ban chấp hành Trung ương Đảng họp tháng 5-1941",
          "Hội nghị Ban Thường vụ Trung ương Đảng họp tháng 2-1943",
          "Hội nghị Ban Thường vụ Trung ương Đảng họp tháng 3-1945",
          "Hội nghị quân sự cách mạng Bắc kỳ họp tháng 4-1945"
        ],
        "answer": 2,
        "explanation": "Bản chỉ thị ngày 12/3/1945 là kết quả tiếp của Hội nghị Ban Thường vụ Trung ương Đảng mở rộng họp từ đêm 9/3/1945 tại Đình Bảng (Từ Sơn, Bắc Ninh)."
      },
      {
        "id": "party-history-092",
        "sourceNumber": 91,
        "prompt": "Hội văn hoá cứu quốc được thành lập vào thời gian nào?",
        "options": [
          "năm 1941",
          "năm 1943",
          "năm 1944",
          "năm 1945"
        ],
        "answer": 1,
        "explanation": "Sau khi ban hành Đề cương về văn hóa Việt Nam (2/1943), Đảng vận động thành lập Hội Văn hóa Cứu quốc Việt Nam vào cuối năm 1943."
      },
      {
        "id": "party-history-093",
        "sourceNumber": 92,
        "prompt": "Trong cao trào vận động cứu nước 1939-1945, chiến khu cách mạng được xây dựng ở vùng Chí Linh - Đông Triều có tên là gì?",
        "options": [
          "Trần Hưng Đạo",
          "Hoàng Hoa Thám",
          "Lê Lợi",
          "Quang Trung"
        ],
        "answer": 0,
        "explanation": "Tháng 6/1945, chiến khu ở vùng Chí Linh – Đông Triều (Hải Dương – Quảng Ninh) được thành lập mang tên chiến khu Trần Hưng Đạo (Đệ tứ chiến khu)."
      },
      {
        "id": "party-history-094",
        "sourceNumber": 93,
        "prompt": "Chiến khu Hoà - Ninh - Thanh còn có tên là gì?",
        "options": [
          "Trần Hưng Đạo",
          "Hoàng Hoa Thám",
          "Lê Lợi",
          "Quang Trung"
        ],
        "answer": 3,
        "explanation": "Chiến khu Hòa – Ninh – Thanh (Hòa Bình, Ninh Bình, Thanh Hóa) được đặt tên là chiến khu Quang Trung."
      },
      {
        "id": "party-history-095",
        "sourceNumber": 94,
        "prompt": "Chiến khu cách mạng nào được gọi là Đệ tứ chiến khu",
        "options": [
          "Trần Hưng Đạo",
          "Hoàng Hoa Thám",
          "Lê Lợi",
          "Quang Trung"
        ],
        "answer": 0,
        "explanation": "Chiến khu Đông Triều (Trần Hưng Đạo) còn được nhân dân và lực lượng cách mạng gọi là Đệ tứ chiến khu."
      },
      {
        "id": "party-history-096",
        "sourceNumber": 95,
        "prompt": "Hội nghị quân sự cách mạng Bắc Kỳ chủ trương thành lập chiến khu cách mạng nào ở Nam Kỳ?",
        "options": [
          "Trưng Trắc",
          "Phan Đình Phùng",
          "Nguyễn Tri Phương",
          "Hoàng Hoa Thám"
        ],
        "answer": 2,
        "explanation": "Hội nghị Quân sự cách mạng Bắc Kỳ (4/1945) chủ trương xây dựng 7 chiến khu trên cả nước, trong đó ở Nam Kỳ thành lập chiến khu Nguyễn Tri Phương."
      },
      {
        "id": "party-history-097",
        "sourceNumber": 96,
        "prompt": "Khẩu hiệu nào sau được nêu ra trong Cao trào kháng Nhật cứu nước?",
        "options": [
          "Đánh đuổi phát xít Nhật- Pháp",
          "Đánh đuổi phát xít Nhật",
          "Giải quyết nạn đói",
          "Chống nhổ lúa trồng đay"
        ],
        "answer": 1,
        "explanation": "Sau đảo chính 9/3/1945, Pháp đã đầu hàng, Nhật độc chiếm Đông Dương nên Đảng thay khẩu hiệu “Đánh đuổi phát xít Nhật – Pháp” bằng khẩu hiệu “Đánh đuổi phát xít Nhật”."
      },
      {
        "id": "party-history-098",
        "sourceNumber": 97,
        "prompt": "Cao trào kháng Nhật cứu nước đã diễn ra ở vùng rừng núi và trung du Bắc kỳ với hình thức nào là chủ yếu?",
        "options": [
          "khởi nghĩa từng phần",
          "vũ trang tuyên truyền",
          "chiến tranh du kích cục bộ",
          "đấu tranh báo chí"
        ],
        "answer": 2,
        "explanation": "Ở vùng rừng núi và trung du Bắc Kỳ, phong trào phát triển lên chiến tranh du kích cục bộ, khởi nghĩa từng phần và thành lập Khu giải phóng Việt Bắc."
      },
      {
        "id": "party-history-099",
        "sourceNumber": 98,
        "prompt": "Trong cao trào kháng Nhật cứu nước, phong trào \"Phá kho thóc của Nhật để giải quyết nạn đói\" đã diễn ra mạnh mẽ ở đâu?",
        "options": [
          "Đồng bằng Nam Bộ",
          "Đồng bằng Bắc Bộ và Bắc Trung Bộ",
          "Đồng bằng Bắc Bộ",
          "Đồng bằng Trung Bộ"
        ],
        "answer": 1,
        "explanation": "Nạn đói đầu năm 1945 diễn ra thảm khốc nhất ở Bắc Bộ và Bắc Trung Bộ, nên khẩu hiệu “Phá kho thóc, giải quyết nạn đói” đã thổi bùng cao trào quần chúng tại hai vùng này."
      },
      {
        "id": "party-history-100",
        "sourceNumber": 99,
        "prompt": "Hình thức hoạt động chủ yếu ở các đô thị trong cao trào kháng Nhật cứu nước là gì?",
        "options": [
          "vũ trang tuyên truyền",
          "diệt ác trừ gian",
          "vũ trang tuyên truyền và diệt ác trừ gian",
          "đấu tranh báo chí và đấu tranh nghị trường"
        ],
        "answer": 2,
        "explanation": "t Tại các đô thị, các đội danh dự Việt Minh đẩy mạnh hoạt động vũ trang tuyên truyền, rải truyền đơn và diệt ác trừ gian, làm hoang mang hàng ngũ địch."
      }
    ]
  },
  {
    "id": "lich-su-dang-bai-03",
    "title": "Lịch sử Đảng — Bài 3: Câu 101–150",
    "subject": "Lịch sử Đảng Cộng sản Việt Nam",
    "topic": "Lịch sử Đảng Cộng sản Việt Nam",
    "description": "Phần 3/6 · 50 câu theo thứ tự trong tài liệu được cung cấp.",
    "duration": 50,
    "level": "Trung bình",
    "accent": "green",
    "questions": [
      {
        "id": "party-history-101",
        "sourceNumber": 100,
        "prompt": "Hội nghị quân sự cách mạng Bắc kỳ họp vào thời gian nào?",
        "options": [
          "tháng 3-1945",
          "tháng 4-1945",
          "tháng 5-1945",
          "tháng 6-1945"
        ],
        "answer": 1,
        "explanation": "Hội nghị Quân sự cách mạng Bắc Kỳ họp từ ngày 15 đến 20/4/1945 tại Hiệp Hòa (Bắc Giang) để thống nhất lực lượng vũ trang và đẩy mạnh chuẩn bị khởi nghĩa."
      },
      {
        "id": "party-history-102",
        "sourceNumber": 101,
        "prompt": "Hội nghị quân sự cách mạng Bắc kỳ do ai triệu tập?",
        "options": [
          "Ban Thường vụ Trung ương Đảng",
          "Tổng bộ Việt Minh",
          "Ban chấp hành Trung ương Đảng",
          "Xứ uỷ Bắc Kỳ"
        ],
        "answer": 0,
        "explanation": "Hội nghị Quân sự cách mạng Bắc Kỳ (4/1945) do Ban Thường vụ Trung ng Đảng triệu tập và đồng chí Trường Chinh chủ trì."
      },
      {
        "id": "party-history-103",
        "sourceNumber": 102,
        "prompt": "Tổ chức nào triệu tập Đại hội quốc dân họp tại Tân Trào?",
        "options": [
          "Ban Thường vụ Trung ương Đảng",
          "Ban chấp hành Trung ương Đảng",
          "Tổng bộ Việt Minh",
          "Uỷ ban khỏi nghĩa"
        ],
        "answer": 2,
        "explanation": "Đại hội Quốc dân họp tại Tân Trào (16–17/8/1945) do Tổng bộ Việt Minh iệu tập với hơn 60 đại biểu đại diện các giới, các đảng phái yêu nước am dự."
      },
      {
        "id": "party-history-104",
        "sourceNumber": 103,
        "prompt": "Hội nghị toàn quốc của Đảng Cộng sản Đông Dương họp ở Tân Trào trong thời gian nào?",
        "options": [
          "15 - 19/8/1941",
          "13 - 15/8/1945",
          "15 - 19/8/1945"
        ],
        "answer": 1,
        "explanation": "Hội nghị toàn quốc của Đảng họp tại Tân Trào từ ngày 13 đến 15/8/1945, yết định phát động toàn dân Tổng khởi nghĩa giành chính quyền trước i quân Đồng minh vào Đông Dương."
      },
      {
        "id": "party-history-105",
        "sourceNumber": 104,
        "prompt": "Uỷ ban dân tộc giải phóng do ai làm chủ tịch?",
        "options": [
          "Hồ Chí Minh",
          "Trường Chinh",
          "Phạm Văn Đồng",
          "Võ Nguyên Giáp"
        ],
        "answer": 0,
        "explanation": "Quốc dân Đại hội Tân Trào cử ra Ủy ban Dân tộc Giải phóng Việt Nam ức Chính phủ lâm thời) do đồng chí Hồ Chí Minh làm Chủ tịch."
      },
      {
        "id": "party-history-106",
        "sourceNumber": 105,
        "prompt": "Quốc dân Đại hội Tân trào họp tháng 8-1945 ở huyện nào?",
        "options": [
          "Chiêm Hoá (Tuyên Quang)",
          "Định hoá ( Thái nguyên)",
          "Sơn Dương (Tuyên Quang)",
          "Đại Từ (Thái Nguyên)"
        ],
        "answer": 2,
        "explanation": "Xã Tân Trào thuộc huyện Sơn Dương, tỉnh Tuyên Quang — thủ đô khu ải phóng và thủ đô kháng chiến."
      },
      {
        "id": "party-history-107",
        "sourceNumber": 106,
        "prompt": "Quốc dân Đại hội Tân trào tháng 8-1945 đã không quyết định những nội dung nào dưới đây:",
        "options": [
          "Quyết định Tổng khởi nghĩa",
          "10 Chính sách của Việt Minh.",
          "Quyết định thành lập Uỷ ban giải phóng ở Hà Nội.",
          "Quyết định thành lập Uỷ ban giải phóng dân tộc, quy định Quốc kỳ, Quốc ca."
        ],
        "answer": 2,
        "explanation": "Quốc dân Đại hội tán thành chủ trương Tổng khởi nghĩa, thông qua 10 ính sách lớn của Việt Minh, lập Ủy ban Dân tộc Giải phóng Việt Nam, y định Quốc kỳ, Quốc ca; không lập riêng Ủy ban ở Hà Nội."
      },
      {
        "id": "party-history-108",
        "sourceNumber": 107,
        "prompt": "Hội nghị nào đã quyết định phát động toàn dân nổi dậy tổng khởi nghĩa giành chính quyền?",
        "options": [
          "Hội nghị Ban chấp hành Trung ương Đảng",
          "Hội nghị Ban thường vụ Trung ương Đảng",
          "Hội nghị toàn quốc của Đảng",
          "Hội nghị Tổng bộ Việt Minh"
        ],
        "answer": 2,
        "explanation": "Hội nghị toàn quốc của Đảng họp tại Tân Trào (13–15/8/1945) đã ra yết định lịch sử phát động toàn dân nổi dậy tổng khởi nghĩa giành ính quyền trên cả nước."
      },
      {
        "id": "party-history-109",
        "sourceNumber": 108,
        "prompt": "Nhân dân ta phải tiến hành tổng khởi nghĩa giành chính quyền trước khi quân Đồng minh vào Đông Dương vì:",
        "options": [
          "đó là lúc so sánh lực lượng có lợi nhất đối với cách mạng",
          "đó là lúc kẻ thù cũ đã ngã gục nhưng kẻ thù mới chưa kịp đến",
          "quân Đồng minh có thể dựng ra một chính quyền trái với ý chí và nguyện vọng của nhân dân ta",
          "tất cả các lý do trên"
        ],
        "answer": 3,
        "explanation": "Thời cơ “ngàn năm có một” chỉ tồn tại từ khi Nhật đầu hàng Đồng minh 5/8/1945) đến trước khi quân Đồng minh vào giải giáp quân Nhật (đầu 1945), lúc kẻ thù cũ đã gục ngã mà kẻ thù mới chưa kịp tới."
      },
      {
        "id": "party-history-110",
        "sourceNumber": 109,
        "prompt": "Tình hình đất nước ta sau cách mạng tháng Tám năm 1945 được ví như hình ảnh:",
        "options": [
          "Nước sôi lửa nóng",
          "Nước sôi lửa bỏng",
          "Ngàn cân treo sợi tóc",
          "Trứng nước"
        ],
        "answer": 2,
        "explanation": "Sau Cách mạng Tháng Tám, nước Việt Nam Dân chủ Cộng hòa đứng ước vô vàn khó khăn về thù trong giặc ngoài, kinh tế, văn hóa, được ví ư tình thế “ngàn cân treo sợi tóc”."
      },
      {
        "id": "party-history-111",
        "sourceNumber": 110,
        "prompt": "Những khó khăn, thách thức đối với Việt Nam sau cách mạng tháng Tám - 1945:",
        "options": [
          "Các thế lực đế quốc, phản động bao vây, chống phá",
          "Kinh tế kiệt quệ và nạn đói hoành hành",
          "Hơn 90% dân số không biết chữ",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Đất nước cùng lúc đối mặt với ba thứ giặc: giặc đói, giặc dốt và giặc oại xâm cùng các thế lực nội phản chống phá quyết liệt."
      },
      {
        "id": "party-history-112",
        "sourceNumber": 111,
        "prompt": "Những thuận lợi căn bản của đất nước sau cách mạng tháng Tám - 1945",
        "options": [
          "Cách mạng thế giới phát triển mạnh mẽ",
          "Hệ thống chính quyền cách mạng nhân dân được thiết lập",
          "Nhân dân có quyết tâm bảo vệ chế độ mới",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Thuận lợi cơ bản là phong trào cách mạng thế giới dâng cao, nhân dân ta giành được chính quyền, làm chủ vận mệnh và đoàn kết một lòng anh Đảng và Chủ tịch Hồ Chí Minh."
      },
      {
        "id": "party-history-113",
        "sourceNumber": 112,
        "prompt": "Kẻ thù chính của cách mạng Việt Nam ngay sau Cách mạng 8- 1945?",
        "options": [
          "Thực dân Pháp xâm lược.",
          "Tưởng Giới Thạch và tay sai",
          "Thực dân Anh xâm lược",
          "Giặc đói và giặc dốt."
        ],
        "answer": 0,
        "explanation": "Chỉ thị Kháng chiến kiến quốc (25/11/1945) xác định rõ: “Kẻ thù chính a ta lúc này là thực dân Pháp xâm lược, phải tập trung ngọn lửa đấu anh vào chúng”."
      },
      {
        "id": "party-history-114",
        "sourceNumber": 113,
        "prompt": "Sau ngày tuyên bố độc lập Chính phủ lâm thời đã xác định các nhiệm vụ cấp bách cần giải quyết:",
        "options": [
          "Chống ngoại xâm",
          "Chống ngoại xâm và nội phản",
          "Diệt giặc đói, giặc dốt và giặc ngoại xâm",
          "Cả ba phương án trên"
        ],
        "answer": 2,
        "explanation": "Ngay phiên họp đầu tiên của Chính phủ lâm thời (3/9/1945), Chủ tịch Hồ í Minh nêu ra 6 nhiệm vụ cấp bách, tập trung vào ba nhiệm vụ lớn: ệt giặc đói, diệt giặc dốt và diệt giặc ngoại xâm."
      },
      {
        "id": "party-history-115",
        "sourceNumber": 114,
        "prompt": "Chỉ thị kháng chiến kiến quốc ra đời ngày, tháng, năm nào?",
        "options": [
          "25/11/1945",
          "26/11/1945",
          "25/11/1946",
          "26/11/1946"
        ],
        "answer": 0,
        "explanation": "Ngày 25/11/1945, Ban Chấp hành Trung ương Đảng ra bản Chỉ thị lịch Kháng chiến kiến quốc, vạch ra đường lối chiến lược và sách lược bảo chính quyền cách mạng."
      },
      {
        "id": "party-history-116",
        "sourceNumber": 115,
        "prompt": "Chỉ thị Kháng chiến kiến quốc của Trung ương Đảng ngày 25/11/1945, xác định nhiệm vụ nào là trung tâm, bao trùm nhất?",
        "options": [
          "Củng cố, bảo vệ chính quyền cách mạng",
          "Chống thực dân Pháp xâm lược",
          "Cải thiện đời sống nhân dân",
          "Cả A, B và C"
        ],
        "answer": 0,
        "explanation": "Chỉ thị Kháng chiến kiến quốc xác định nhiệm vụ bao trùm và trọng tâm nhất là: củng cố chính quyền, chống thực dân Pháp xâm lược, bài trừ nội phản, cải thiện đời sống nhân dân."
      },
      {
        "id": "party-history-117",
        "sourceNumber": 116,
        "prompt": "Chỉ thị kháng chiến, kiến quốc đã xác định khẩu hiệu cách mạng Việt Nam sau cách mạng tháng Tám -1945:",
        "options": [
          "Dân tộc giải phóng",
          "Thành lập chính quyền cách mạng",
          "Dân tộc trên hết, Tổ quốc trên hết",
          "Đoàn kết dân tộc và thế giới"
        ],
        "answer": 2,
        "explanation": "Khẩu hiệu hành động của toàn dân tộc được xác định trong Chỉ thị Kháng chiến kiến quốc là “Dân tộc trên hết, Tổ quốc trên hết”."
      },
      {
        "id": "party-history-118",
        "sourceNumber": 117,
        "prompt": "Chủ trương và sách lược của Trung ương Đảng trong việc đối phó với các lực lượng đế quốc sau cách mạng tháng Tám-1945:",
        "options": [
          "Thêm bạn bớt thù",
          "Hoa -Việt thân thiện",
          "Độc lập về chính trị, nhân nhượng về kinh tế đối với Pháp",
          "Cả ba phương án kể trên"
        ],
        "answer": 3,
        "explanation": "Sách lược ngoại giao của Đảng là “thêm bạn bớt thù”: thực hiện “Hoa – Việt thân thiện” với quân Tưởng ở miền Bắc và “độc lập về chính trị, nhân nhượng về kinh tế” đối với Pháp."
      },
      {
        "id": "party-history-119",
        "sourceNumber": 118,
        "prompt": "Những thành tựu căn bản của cách mạng Việt Nam trong việc xây dựng và củng cố chính quyền cách mạng sau 1945 :",
        "options": [
          "Tổ chức tổng tuyển cử và ban hành Hiến pháp",
          "Củng cố và mở rộng mặt trận Việt Minh",
          "Xây dựng và phát triển các lực lượng vũ trang nhân dân",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Giai đoạn 1945–1946, ta đã tổ chức thành công Tổng tuyển cử (6/1/1946), thông qua Hiến pháp 1946, lập Hội Liên Việt, xây dựng Quân đội Quốc gia và Công an nhân dân."
      },
      {
        "id": "party-history-120",
        "sourceNumber": 119,
        "prompt": "Phong trào mà Đảng đã vận động nhân dân chống nạn mù chữ diễn ra sau cách mạng tháng Tám -1945",
        "options": [
          "Xây dựng nếp sống văn hoá mới",
          "Bình dân học vụ",
          "Bài trừ các tệ nạn xã hội",
          "Xoá bỏ văn hoá thực dân nô dịch phản động"
        ],
        "answer": 1,
        "explanation": "Ngày 8/9/1945, Chủ tịch Hồ Chí Minh ký sắc lệnh thành lập Nha Bình dân học vụ, phát động phong trào xóa mù chữ sâu rộng trên cả nước."
      },
      {
        "id": "party-history-121",
        "sourceNumber": 120,
        "prompt": "Nhân dân Nam bộ đứng lên kháng chiến chống thực dân Pháp xâm lược bảo vệ chính quyền cách mạng vào ngày nào?",
        "options": [
          "23-9-1945",
          "23-11-1945",
          "19-12-1946",
          "10-12-1946"
        ],
        "answer": 0,
        "explanation": "Đêm 22 rạng sáng 23/9/1945, thực dân Pháp nổ súng đánh chiếm Sài Gòn, mở đầu cuộc chiến tranh xâm lược Việt Nam lần thứ hai; nhân dân Nam Bộ lập tức đứng lên kháng chiến."
      },
      {
        "id": "party-history-122",
        "sourceNumber": 121,
        "prompt": "Đảng ta đã phát động phong trào gì để ủng hộ nhân lực cho Nam Bộ kháng chiến chống Pháp từ ngày 23-9-1945",
        "options": [
          "Vì miền Nam \"thành đồng Tổ quốc\"",
          "Hướng về miền Nam ruột thịt",
          "Nam tiến",
          "Cả ba phương án trên"
        ],
        "answer": 2,
        "explanation": "Hưởng ứng lời kêu gọi của Trung ương Đảng và Chính phủ, hàng vạn thanh niên miền Bắc và miền Trung hăng hái gia nhập các đoàn quân Nam tiến chi viện cho chiến trường Nam Bộ."
      },
      {
        "id": "party-history-123",
        "sourceNumber": 122,
        "prompt": "Quốc hội đầu tiên của nước Việt Nam dân chủ cộng hoà được bầu khi nào?",
        "options": [
          "4/1/1946",
          "5/1/1946",
          "6/1/1946",
          "7/1/1946"
        ],
        "answer": 2,
        "explanation": "Ngày 6/1/1946, lần đầu tiên trong lịch sử, nhân dân cả nước đi bỏ phiếu Tổng tuyển cử tự do bầu ra Quốc hội khóa I nước Việt Nam Dân chủ Cộng hòa."
      },
      {
        "id": "party-history-124",
        "sourceNumber": 123,
        "prompt": "Kỳ họp Quốc hội thứ nhất thành lập chính phủ đầu tiên của nước Việt Nam dân chủ cộng hoà khi nào?",
        "options": [
          "3/2/1946",
          "2/3/1946",
          "3/4/1946",
          "3/3/1945"
        ],
        "answer": 1,
        "explanation": "Ngày 2/3/1946, Quốc hội khóa I họp kỳ thứ nhất tại Nhà hát Lớn Hà Nội, công nhận Chính phủ liên hiệp kháng chiến do Hồ Chí Minh làm Chủ tịch."
      },
      {
        "id": "party-history-125",
        "sourceNumber": 124,
        "prompt": "Hiến pháp đầu tiên của nước Việt Nam dân chủ cộng hoà được thông qua vào ngày tháng năm nào?",
        "options": [
          "9/11/1945",
          "10/10/1946",
          "9/11/1946",
          "9/11/1947"
        ],
        "answer": 2,
        "explanation": "Tại kỳ họp thứ hai (9/11/1946), Quốc hội khóa I đã thông qua bản Hiến pháp đầu tiên của nước Việt Nam Dân chủ Cộng hòa (Hiến pháp năm 1946)."
      },
      {
        "id": "party-history-126",
        "sourceNumber": 125,
        "prompt": "Hà Nội được xác định là thủ đô của nước Việt Nam dân chủ cộng hoà vào năm nào?",
        "options": [
          "Năm 1945",
          "Năm 1946",
          "Năm 1954",
          "Năm 1930"
        ],
        "answer": 1,
        "explanation": "Điều 3 của Hiến pháp năm 1946 (thông qua ngày 9/11/1946) chính thức quy định: “Thủ đô đặt ở Hà Nội”."
      },
      {
        "id": "party-history-127",
        "sourceNumber": 126,
        "prompt": "Để gạt mũi nhọn tiến công kẻ thù, Đảng ta đã tuyên bố tự giải tán vào ngày tháng năm nào và lấy tên gọi là gì?",
        "options": [
          "2.9.1945- Đảng Cộng sản Đông Dương",
          "25-11-1945- Hội nghiên cứu Chủ nghĩa Mác-Lênin",
          "3-2-1946- Đảng Lao động Việt Nam",
          "11-11-1945- Hội nghiên cứu Chủ nghĩa Mác ở Đông Dương"
        ],
        "answer": 3,
        "explanation": "Để tránh mũi nhọn công kích của quân Tưởng và bọn phản động, ngày 11/11/1945 Đảng tuyên bố “tự giải tán”, thực chất là rút vào hoạt động bí mật, chỉ để lại một bộ phận công khai mang tên Hội Nghiên cứu Chủ nghĩa Mác ở Đông Dương."
      },
      {
        "id": "party-history-128",
        "sourceNumber": 127,
        "prompt": "Những sách lược nhân nhượng của Đảng ta với quân Tưởng và tay sai ở miền Bắc sau cách mạng tháng Tám",
        "options": [
          "Cho Việt Quốc, Việt Cách tham gia Quốc hội và Chính phủ",
          "Cung cấp lương thực thực phẩm cho quân đội Tưởng",
          "Chấp nhận cho quân Tưởng tiêu tiền Quan kin, Quốc tệ",
          "Cả ba phương án kể trên"
        ],
        "answer": 3,
        "explanation": "Ta nhân nhượng cho Việt Quốc, Việt Cách 70 ghế trong Quốc hội không qua bầu cử và một số ghế Bộ trưởng; đồng thời cung cấp một phần lương thực và chấp nhận tiêu tiền Quan kim, Quốc tệ cho quân Tưởng."
      },
      {
        "id": "party-history-129",
        "sourceNumber": 128,
        "prompt": "Để quân Tưởng và tay sai khỏi kiếm cớ sách nhiễu, Đảng chủ trương:",
        "options": [
          "Dĩ hoà vi quý",
          "Hoa Việt thân thiện",
          "Biến xung đột lớn thành xung đột nhỏ, biến xung đột nhỏ thành không có xung đột",
          "Cả hai phương án B và C"
        ],
        "answer": 3,
        "explanation": "Với quân Tưởng ở miền Bắc, Đảng thực hiện sách lược mềm dẻo “Hoa – Việt thân thiện”, chủ trương “biến xung đột lớn thành xung đột nhỏ, biến xung đột nhỏ thành không có xung đột”."
      },
      {
        "id": "party-history-130",
        "sourceNumber": 129,
        "prompt": "Đảng ta đã lựa chọn giải pháp gì trong mối quan hệ với thực dân Pháp sau ngày Pháp và Tưởng ký hiệp ước Trùng Khánh (28-2-1946)",
        "options": [
          "Thương lượng và hoà hoãn với Pháp",
          "Kháng chiến chống thực dân Pháp",
          "Nhân nhượng với quân đội Tưởng",
          "Chống cả quân đội Tưởng và Pháp"
        ],
        "answer": 0,
        "explanation": "Trước việc Pháp và Tưởng ký Hiệp ước Hoa – Pháp (28/2/1946) đẩy Việt Nam vào thế đối đầu cùng lúc với hai kẻ thù, Đảng quyết định chuyển từ đánh Pháp sang thương lượng, hòa hoãn với Pháp."
      },
      {
        "id": "party-history-131",
        "sourceNumber": 130,
        "prompt": "Tại sao Đảng lại lựa chọn giải pháp thương lượng với Pháp",
        "options": [
          "Chấm dứt cuộc kháng chiến ở Nam Bộ",
          "Buộc quân Tưởng phải rút ngay về nước, tránh được tình trạng cùng một lúc phải đối phó với nhiều kẻ thù",
          "Phối hợp với Pháp tấn công Tưởng.",
          "Cả A, B và C"
        ],
        "answer": 1,
        "explanation": "Hòa với Pháp giúp ta mượn tay Pháp đuổi nhanh 20 vạn quân Tưởng và tay sai về nước, tránh cùng lúc đối phó nhiều kẻ thù và tranh thủ thời gian chuẩn bị kháng chiến lâu dài."
      },
      {
        "id": "party-history-132",
        "sourceNumber": 131,
        "prompt": "Sự kiện mở đầu cho sự hoà hoãn giữa Việt Nam và Pháp",
        "options": [
          "Pháp ngừng bắn ở miền Nam",
          "Việt Nam với Pháp nhân nhượng quyền lợi ở miền Bắc",
          "Ký kết hiệp định Sơ bộ 6-3-1946 giữa Việt Nam với Pháp",
          "Pháp và Tưởng ký hiệp ước Trùng Khánh trao đổi quyền lợi cho nhau"
        ],
        "answer": 2,
        "explanation": "Chiều 6/3/1946, Chủ tịch Hồ Chí Minh ký với đại diện Chính phủ Pháp . Sainteny) bản Hiệp định Sơ bộ, mở đầu thời kỳ hòa hoãn tạm thời ữa Việt Nam và Pháp."
      },
      {
        "id": "party-history-133",
        "sourceNumber": 132,
        "prompt": "Sau khi ký bản Hiệp định Sơ bộ, ngày 9-3-1946, Ban thường vụ Trung ương Đảng đã ra",
        "options": [
          "Chỉ thị kháng chiến kiến quốc",
          "Chỉ thị Hoà để tiến",
          "Chỉ thị Toàn quốc kháng chiến",
          "Tất cả các phương án trên"
        ],
        "answer": 1,
        "explanation": "Ngày 9/3/1946, Ban Thường vụ Trung ương Đảng ra Chỉ thị Hòa để tiến, ân tích rõ ý nghĩa của Hiệp định Sơ bộ và nhắc nhở toàn dân không lơ mất cảnh giác."
      },
      {
        "id": "party-history-134",
        "sourceNumber": 133,
        "prompt": "Sau bản Hiệp định sơ bộ, ngày 14-9 Chủ tịch Hồ Chí Minh đã thay mặt Chính phủ ký bản Tạm ước với Chính phủ Pháp với nội dung:",
        "options": [
          "Pháp thừa nhận các quyền dân tộc cơ bản của nước Việt Nam",
          "Chấm dứt chiến tranh ở Việt Nam.",
          "Đình chỉ xung đột ở miền Nam và sẽ tiếp tục đàm phán vào 1-1947",
          "Cả A, B và C"
        ],
        "answer": 2,
        "explanation": "Sau khi Hội nghị Phôngtennơblô thất bại, ngày 14/9/1946 Chủ tịch Hồ í Minh ký với M. Moutet bản Tạm ước 14/9, nhân nhượng thêm một quyền lợi kinh tế – văn hóa để đình chỉ xung đột ở Nam Bộ và kéo dài ời gian hòa bình đến tháng 1/1947."
      },
      {
        "id": "party-history-135",
        "sourceNumber": 134,
        "prompt": "Cuối năm 1946, thực dân Pháp đã bội ước, liên tục tăng cường khiêu khích và lấn chiếm thêm một số địa điểm như:",
        "options": [
          "Thành phố Hải Phòng, thị xã Lạng Sơn",
          "Đà Nẵng, Sài Gòn",
          "Hải Phòng, Hải Dương, Lào Cai, Yên Bái",
          "Thành phố Hải phòng, thị xã Lạng Sơn, Đà Nẵng, Hà Nội"
        ],
        "answer": 3,
        "explanation": "Cuối năm 1946, thực dân Pháp bội ước, đánh chiếm Hải Phòng, Lạng n (11/1946), đổ bộ Đà Nẵng và liên tục gây hấn, thảm sát ngay tại thủ Hà Nội (12/1946)."
      },
      {
        "id": "party-history-136",
        "sourceNumber": 135,
        "prompt": "Hiệp ước Hoa - Pháp được ký kết ở đâu?",
        "options": [
          "Pari",
          "Trùng Khánh",
          "Hương Cảng",
          "Ma Cao"
        ],
        "answer": 1,
        "explanation": "Ngày 28/2/1946, Hiệp ước Hoa – Pháp được ký kết tại Trùng Khánh rung Quốc), theo đó Pháp nhường cho Tưởng nhiều quyền lợi ở Trung ốc để đổi lấy quyền đưa quân ra miền Bắc Việt Nam thay thế quân ởng."
      },
      {
        "id": "party-history-137",
        "sourceNumber": 67,
        "prompt": "Quân đội của Tưởng Giới Thạch đã rút hết khỏi miền Bắc nước ta vào thời gian nào?",
        "options": [
          "Cuối tháng 8/1946",
          "Đầu tháng 8/1946",
          "Đầu tháng 9/1946",
          "Cuối tháng 9/1946"
        ],
        "answer": 3,
        "explanation": "Thực hiện Hiệp định Sơ bộ 6/3, quân i Tưởng Giới Thạch rút dần và đến cuối tháng 9/1946 thì rút hết khỏi ền Bắc Việt Nam."
      },
      {
        "id": "party-history-138",
        "sourceNumber": 136,
        "prompt": "Hiệp định Sơ bộ được Hồ Chí Minh ký với G. Sanhtơny vào thời gian nào?",
        "options": [
          "6-3-1946",
          "14-9-1946",
          "19-12-1946",
          "10-12-1946"
        ],
        "answer": 0,
        "explanation": "Hiệp định Sơ bộ được Chủ tịch Hồ Chí Minh ký với Jean Sainteny vào ày 6/3/1946 tại số nhà 38 phố Lý Thái Tổ (Hà Nội)."
      },
      {
        "id": "party-history-139",
        "sourceNumber": 137,
        "prompt": "Hội nghị Phôngtennơblô diễn ra vào thời gian nào?",
        "options": [
          "Từ 10/5 - 20/8/1945",
          "Từ 15/6 - 25/9/1946",
          "6/7 - 10/9/1946",
          "12/8 - 30/10/1946"
        ],
        "answer": 2,
        "explanation": "Cuộc đàm phán chính thức giữa phái đoàn Chính phủ Việt Nam (do Phạm n Đồng dẫn đầu) và Chính phủ Pháp diễn ra tại Phôngtennơblô (Pháp) 6/7 đến 10/9/1946 nhưng tan vỡ do lập trường ngoan cố của Pháp."
      },
      {
        "id": "party-history-140",
        "sourceNumber": 138,
        "prompt": "Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng chiến vào thời điểm nào",
        "options": [
          "Đêm ngày 18-9-1946",
          "Đêm ngày 19-12-1946",
          "Ngày 20-12-1946",
          "Cả ba phương án đều sai"
        ],
        "answer": 1,
        "explanation": "Đêm 19/12/1946, Chủ tịch Hồ Chí Minh ra Lời kêu gọi toàn quốc kháng iến, phát đi toàn quốc sáng sớm 20/12/1946."
      },
      {
        "id": "party-history-141",
        "sourceNumber": 139,
        "prompt": "Hội nghị Ban thường vụ Trung Đảng họp mở rộng quyết định phát động cuộc kháng chiến toàn quốc họp vào thời gian nào?",
        "options": [
          "Ngày 18-12-1946",
          "Ngày 19-12-1946",
          "Ngày 20-12-1946",
          "Ngày 22-12-1946"
        ],
        "answer": 1,
        "explanation": "Trong hai ngày 18 và 19/12/1946, Hội nghị Ban Thường vụ Trung ương ng mở rộng họp tại Vạn Phúc (Hà Đông) quyết định phát động toàn ốc kháng chiến chống thực dân Pháp."
      },
      {
        "id": "party-history-142",
        "sourceNumber": 140,
        "prompt": "Cuộc tổng giao chiến lịch sử mở đầu của kháng chiến chống thực dân Pháp của quân và dân ta ở Hà Nội đã diễn ra trong",
        "options": [
          "60 ngày đêm",
          "30 ngày đêm",
          "12 ngày đêm",
          "90 ngày đêm"
        ],
        "answer": 0,
        "explanation": "Quân và dân Hà Nội đã chiến đấu giam chân địch suốt 60 ngày đêm (từ /12/1946 đến 17/2/1947) với tinh thần “Quyết tử để Tổ quốc quyết nh”, tạo điều kiện cho Trung ương rút lên Việt Bắc an toàn."
      },
      {
        "id": "party-history-143",
        "sourceNumber": 141,
        "prompt": "Những văn kiện nào dưới đây được coi như Cương lĩnh kháng chiến của Đảng ta:",
        "options": [
          "Lời kêu gọi toàn quốc kháng chiến của chủ tịch Hồ Chí Minh",
          "Chỉ thị toàn dân kháng chiến của Trung ương Đảng",
          "Tác phẩm \"Kháng chiến nhất định thắng lợi\" của Tổng Bí thư Trường Chinh",
          "Cả ba phương án trên"
        ],
        "answer": 3,
        "explanation": "Ba văn kiện: Chỉ thị Toàn dân kháng chiến (12/12/1946), Lời kêu gọi àn quốc kháng chiến (19/12/1946) và tác phẩm Kháng chiến nhất định ắng lợi (1947) hợp thành đường lối kháng chiến toàn quốc của Đảng."
      },
      {
        "id": "party-history-144",
        "sourceNumber": 142,
        "prompt": "nhiệm vụ hàng đầu của nhân dân ta trong quá trình kháng chiến chống thực dân Pháp:",
        "options": [
          "Chống đế quốc giành độc lập dân tộc",
          "Xoá bỏ những tàn tích phong kiến đem lại ruộng đất cho nông dân",
          "Xây dựng chế độ dân chủ mới",
          "Cả ba phương án trên"
        ],
        "answer": 0,
        "explanation": "Trong cuộc kháng chiến chống Pháp, nhiệm vụ giải phóng dân tộc, đánh đuổi thực dân Pháp xâm lược luôn được đặt lên vị trí hàng đầu."
      },
      {
        "id": "party-history-145",
        "sourceNumber": 143,
        "prompt": "Phương châm chiến lược của cuộc kháng chiến chống Pháp là:",
        "options": [
          "Toàn dân",
          "Toàn diện",
          "Lâu dài và dựa vào sức mình là chính",
          "Cả ba phương án trên đều sai."
        ],
        "answer": 2,
        "explanation": "Phương châm tiến hành cuộc kháng chiến của Đảng là: kháng chiến toàn n, toàn diện, lâu dài và dựa vào sức mình là chính."
      },
      {
        "id": "party-history-146",
        "sourceNumber": 144,
        "prompt": "Tác phẩm \"Kháng chiến nhất định thắng lợi\" được phát hành khi nào?",
        "options": [
          "6/ 1946",
          "7/ 1946",
          "7/ 1947",
          "9/1947"
        ],
        "answer": 3,
        "explanation": "Tác phẩm Kháng chiến nhất định thắng lợi của Tổng Bí thư Trường inh được viết từ đầu năm 1947 (đăng trên báo Sự thật) và xuất bản ành sách vào tháng 9/1947."
      },
      {
        "id": "party-history-147",
        "sourceNumber": 145,
        "prompt": "Tác giả tác phẩm Kháng chiến nhất định thắng lợi là ai?",
        "options": [
          "Hồ Chí Minh",
          "Lê Duẩn",
          "Trường Chinh",
          "Phạm Văn Đồng"
        ],
        "answer": 2,
        "explanation": "Tổng Bí thư Trường Chinh là tác giả tác phẩm lý luận nổi tiếng Kháng iến nhất định thắng lợi, hệ thống hóa toàn diện đường lối kháng chiến ống Pháp."
      },
      {
        "id": "party-history-148",
        "sourceNumber": 146,
        "prompt": "Đâu là nơi được coi là căn cứ địa cách mạng của cả nước trong kháng chiến chống Pháp?",
        "options": [
          "Tây Bắc",
          "Việt Bắc",
          "Hà Nội",
          "Điện Biên Phủ"
        ],
        "answer": 1,
        "explanation": "Việt Bắc (gồm 6 tỉnh Cao – Bắc – Lạng – Hà – Tuyên – Thái) là căn cứ a cách mạng và là thủ đô kháng chiến của cả nước trong suốt cuộc áng chiến chống Pháp."
      },
      {
        "id": "party-history-149",
        "sourceNumber": 147,
        "prompt": "Chiến thắng nào đã căn bản đánh bại âm mưu đánh nhanh, thắng nhanh của thực dân Pháp?",
        "options": [
          "Việt Bắc",
          "Trung Du",
          "Biên Giới",
          "Hà Nam Ninh"
        ],
        "answer": 0,
        "explanation": "Chiến thắng Việt Bắc Thu – Đông năm 1947 đã làm phá sản hoàn toàn iến lược “đánh nhanh, thắng nhanh” của thực dân Pháp, buộc chúng ải chuyển sang đánh lâu dài."
      },
      {
        "id": "party-history-150",
        "sourceNumber": 148,
        "prompt": "Khi bắt đầu tiến hành xâm lược Việt Nam, thực dân Pháp đã thực hiện chiến lược:",
        "options": [
          "Dùng người Việt đánh người Việt",
          "Lấy chiến tranh nuôi chiến tranh",
          "Đánh nhanh thắng nhanh",
          "Hai phương án A và B"
        ],
        "answer": 2,
        "explanation": "Khi mở rộng chiến tranh xâm lược Việt Nam (1945–1947), Pháp thực ện chiến lược “đánh nhanh, thắng nhanh” hòng nhanh chóng tiêu diệt quan đầu não và bộ đội chủ lực của ta."
      }
    ]
  },
  {
    "id": "lich-su-dang-bai-04",
    "title": "Lịch sử Đảng — Bài 4: Câu 151–200",
    "subject": "Lịch sử Đảng Cộng sản Việt Nam",
    "topic": "Lịch sử Đảng Cộng sản Việt Nam",
    "description": "Phần 4/6 · 50 câu theo thứ tự trong tài liệu được cung cấp.",
    "duration": 50,
    "level": "Trung bình",
    "accent": "green",
    "questions": [
      {
        "id": "party-history-151",
        "sourceNumber": 149,
        "prompt": "Ngày 15-10-1947, để đối phó với cuộc tấn công của thực dân Pháp lên căn cứ địa Việt Bắc, Ban thường vụ Trung ương Đảng đã đề ra",
        "options": [
          "Chỉ thị kháng chiến, kiến quốc",
          "Chỉ thị \"Phá tan cuộc tấn công mùa Đông của giặc Pháp\"",
          "Chủ trương tiến công quân Pháp ở vùng sau lưng chúng",
          "Lời kêu gọi đánh tan cuộc tấn công lên Việt Bắc của thực dân Pháp"
        ],
        "answer": 1,
        "explanation": "Sau khi Pháp mở cuộc tiến công lên Việt Bắc (7/10/1947), ngày 0/1947 Ban Thường vụ Trung ương Đảng ra Chỉ thị Phá tan cuộc tấn ng mùa Đông của giặc Pháp."
      },
      {
        "id": "party-history-152",
        "sourceNumber": 150,
        "prompt": "Một số thành quả tiêu biểu của chiến dịch Việt Bắc Thu Đông 1947",
        "options": [
          "Tiêu diệt 7000 tên địch, phá huỷ hàng trăm xe, đánh chìm 16 ca nô và nhiều phương tiện chiến tranh khác",
          "Bảo vệ vững chắc cơ quan đầu não và căn cứ địa kháng chiến",
          "Lực lượng vũ trang ta được tôi luyện và trưởng thành",
          "Cả 3 phương án trên"
        ],
        "answer": 3,
        "explanation": "Sau 75 ngày đêm chiến đấu (7/10 – 19/12/1947), quân ta loại khỏi vòng iến đấu hơn 7.000 tên địch, bắn rơi 18 máy bay, đánh chìm 16 tàu iến/ca nô, bảo toàn cơ quan đầu não và căn cứ địa Việt Bắc."
      },
      {
        "id": "party-history-153",
        "sourceNumber": 151,
        "prompt": "Sau chiến thắng Việt Bắc Thu Đông 1947 những chuyển biến lớn của tình hình thế giới ảnh hưởng đến cách mạng Việt Nam",
        "options": [
          "Sự thắng lợi và phát triển mạnh mẽ của Liên Xô, các nước dân chủ nhân dân á - Âu và Phong trào giải phóng dân tộc trên thế giới",
          "Đế quốc Mỹ thực hiện âm mưu vừa vực dậy vừa khống chế các nước Tây Âu",
          "Thực dân Pháp vấp phải những khó khăn về kinh tế, chính trị và phong trào phản chiến ở nước Pháp phát triển",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Giai đoạn 1948–1950 chứng kiến hệ thống XHCN lớn mạnh, Mỹ triển ai kế hoạch Marshall khống chế Tây Âu và can thiệp sâu vào Đông ơng, còn Pháp ngày càng sa lầy, khủng hoảng."
      },
      {
        "id": "party-history-154",
        "sourceNumber": 152,
        "prompt": "Để thúc đẩy cuộc kháng chiến tiến lên, theo sáng kiến của Chủ tịch Hồ Chí Minh, ngày 27-3-1948, Ban Thường vụ TW Đảng ra chỉ thị",
        "options": [
          "Chống lại âm mưu thâm độc dùng người Việt đánh người Việt",
          "Phát động phong trào thi đua ái quốc",
          "Tiến hành chiến tranh du kích trên cả nước",
          "Tất cả các phương án trên"
        ],
        "answer": 1,
        "explanation": "Ngày 27/3/1948, theo sáng kiến của Chủ tịch Hồ Chí Minh, Ban Thường Trung ương Đảng ra Chỉ thị phát động phong trào thi đua ái quốc ằm động viên mọi lực lượng cho kháng chiến, kiến quốc."
      },
      {
        "id": "party-history-155",
        "sourceNumber": 153,
        "prompt": "Chiến dịch nào còn có tên là chiến dịch Hoàng Hoa Thám?",
        "options": [
          "Trung Du",
          "Đường 18",
          "Hà Nam Ninh",
          "Biên giới"
        ],
        "answer": 1,
        "explanation": "Chiến dịch Đường 18 (diễn ra tháng 3–4/1951 trên tuyến đường số 18 từ ả Lại đến Uông Bí) mang mật danh là Chiến dịch Hoàng Hoa Thám."
      },
      {
        "id": "party-history-156",
        "sourceNumber": 154,
        "prompt": "Hội nghị văn hoá toàn quốc lần thứ hai diễn ra khi nào?",
        "options": [
          "6/1948",
          "7/1948",
          "7/1949",
          "8/1949"
        ],
        "answer": 1,
        "explanation": "Đại hội Văn hóa toàn quốc lần thứ hai họp vào tháng 7/1948 tại Phú Thọ; i đây đồng chí Trường Chinh trình bày bản báo cáo nổi tiếng Chủ nghĩa c và văn hóa Việt Nam."
      },
      {
        "id": "party-history-157",
        "sourceNumber": 155,
        "prompt": "Đại hội văn hoá toàn quốc lần thứ hai xác định phương châm xây dựng nền văn hoá mới:",
        "options": [
          "Dân tộc hoá",
          "Đại chúng hoá",
          "Khoa học hoá",
          "Cả ba phương án trên"
        ],
        "answer": 3,
        "explanation": "Nền văn hóa mới Việt Nam được xây dựng theo ba nguyên tắc vận động Đề cương văn hóa 1943 và tiếp tục khẳng định năm 1948: Dân tộc a, Đại chúng hóa, Khoa học hóa."
      },
      {
        "id": "party-history-158",
        "sourceNumber": 156,
        "prompt": "Đầu năm 1948, TW Đảng đã đề ra cách thức thực hiện cách mạng ruộng đất theo đường lối riêng biệt của cách mạng Việt Nam, đó là:",
        "options": [
          "Cải cách ruộng đất",
          "Cải cách từng bước để dần dần thu hẹp phạm vi bóc lột của địa chủ",
          "Sửa đổi chế độ ruộng đất trong phạm vi không có hại cho nông dân.",
          "Cả A, B và C"
        ],
        "answer": 1,
        "explanation": "giữ vững khối đại đoàn kết toàn dân kháng chiến, đầu năm 1948 Đảng ủ trương cải cách ruộng đất từng bước (giảm tô, giảm tức, tạm cấp ộng đất vắng chủ) để thu hẹp dần sự bóc lột của địa chủ."
      },
      {
        "id": "party-history-159",
        "sourceNumber": 157,
        "prompt": "Ban Thường vụ TƯ Đảng đã ra chỉ thị phát động phong trào thi đua ái quốc vào thời gian nào?",
        "options": [
          "27/3/1946",
          "28/3/1946",
          "27/3/1948",
          "28/4/1949"
        ],
        "answer": 2,
        "explanation": "Ban Thường vụ Trung ương Đảng ra Chỉ thị phát động phong trào thi đua ái quốc vào ngày 27/3/1948 (sau đó ngày 11/6/1948 Chủ tịch Hồ Chí Minh ra Lời kêu gọi thi đua ái quốc)."
      },
      {
        "id": "party-history-160",
        "sourceNumber": 158,
        "prompt": "Trong thời kỳ kháng chiến chống Pháp, khẩu hiệu \"Tích cực cầm cự và chuẩn bị tổng phản công\" được nêu ra khi nào?",
        "options": [
          "1948",
          "1949",
          "1950",
          "1951"
        ],
        "answer": 1,
        "explanation": "Từ năm 1949, trên cơ sở thế và lực của ta ngày càng lớn mạnh, Đảng đề a phương châm “Tích cực cầm cự và chuẩn bị tổng phản công”."
      },
      {
        "id": "party-history-161",
        "sourceNumber": 159,
        "prompt": "Trong kháng chiến chống Pháp, Đảng đã chủ trương mở rộng khối đại đoàn kết dân tộc với việc",
        "options": [
          "Thống nhất Việt Minh và Liên Việt",
          "Thành lập Mặt trận Liên Việt",
          "Mở rộng Mặt trận Việt Minh",
          "Cả 3 phương án trên"
        ],
        "answer": 0,
        "explanation": "Để tăng cường khối đại đoàn kết dân tộc lên tầm cao mới, Đảng chủ rương hợp nhất hai tổ chức mặt trận là Mặt trận Việt Minh và Hội Liên iệp Quốc dân Việt Nam (Liên Việt)."
      },
      {
        "id": "party-history-162",
        "sourceNumber": 160,
        "prompt": "Đại hội thống nhất Mặt trận Việt Minh và Liên Việt được tổ chức vào thời gian nào?",
        "options": [
          "3/1951",
          "2/1952",
          "3/1953",
          "1/1953"
        ],
        "answer": 0,
        "explanation": "Đại hội toàn quốc thống nhất Mặt trận Việt Minh và Hội Liên Việt được ổ chức từ ngày 3 đến 7/3/1951 tại Việt Bắc."
      },
      {
        "id": "party-history-163",
        "sourceNumber": 161,
        "prompt": "Tháng 3-1951, Đại Hội thống nhất Việt Minh và Liên Việt thành",
        "options": [
          "Mặt trận Việt Nam cách mạng thanh niên",
          "Mặt trận Việt Minh",
          "Mặt trận Tổ Quốc",
          "Mặt trận Liên hiệp quốc dân Việt Nam (Liên Việt)"
        ],
        "answer": 3,
        "explanation": "Tháng 3/1951, Việt Minh và Liên Việt hợp nhất thành một mặt trận duy hất lấy tên là Mặt trận Liên hiệp Quốc dân Việt Nam (gọi tắt là Mặt trận iên Việt)."
      },
      {
        "id": "party-history-164",
        "sourceNumber": 162,
        "prompt": "Việt Nam đã bắt đầu đặt quan hệ ngoại giao với Trung Quốc, Liên Xô và một số nước khác vào thời điểm nào?",
        "options": [
          "Năm 1945",
          "Năm 1948",
          "Năm 1950",
          "Năm 1953"
        ],
        "answer": 2,
        "explanation": "Tháng 1/1950, nước Cộng hòa Nhân dân Trung Hoa (18/1/1950) và Liên ô (30/1/1950) cùng các nước dân chủ nhân dân Đông Âu lần lượt công hận và đặt quan hệ ngoại giao với Việt Nam Dân chủ Cộng hòa."
      },
      {
        "id": "party-history-165",
        "sourceNumber": 163,
        "prompt": "Để phá thế bao vây cô lập, phát triển lực lượng và giành thế chủ động, tháng 6-1950, lần đầu tiên TW Đảng đã chủ trương mở chiến dịch tiến công quy mô lớn. Đó là:",
        "options": [
          "Chiến dịch Việt Bắc",
          "Chiến dịch Tây Bắc",
          "Chiến dịch Biên Giới",
          "Chiến dịch Thượng Lào"
        ],
        "answer": 2,
        "explanation": "Tháng 6/1950, Trung ương Đảng quyết định mở Chiến dịch Biên Giới hu – Đông 1950 nhằm tiêu diệt sinh lực địch, khai thông biên giới Việt Trung và mở rộng căn cứ địa Việt Bắc."
      },
      {
        "id": "party-history-166",
        "sourceNumber": 164,
        "prompt": "ý nghĩa của chiến thắng Biên Giới Thu - Đông đối với cách mạng Việt Nam",
        "options": [
          "Giáng một đòn nặng nề vào ý chí xâm lược của địch, đập tan tuyến phòng thủ và giải phóng hoàn toàn khu vực biên giới, nối liền Việt Nam với thế giới",
          "Đánh dấu sự trưởng thành vượt bậc về trình độ chiến đấu của quân đội Việt Nam",
          "Quân ta đã giành được thế chủ động chiến lược trên chiến trường chính Bắc Bộ, tạo bước chuyển biến lớn của kháng chiến vào giai đoạn mới",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Chiến thắng Biên Giới 1950 đã đập tan hành lang Đông – Tây của Pháp, ối liền nước ta với các nước XHCN, đánh dấu sự trưởng thành của quân ội và giành quyền chủ động chiến lược trên chiến trường chính Bắc Bộ."
      },
      {
        "id": "party-history-167",
        "sourceNumber": 165,
        "prompt": "Sau 16 năm lãnh đạo cách mạng Việt Nam, lần đầu tiên Đảng đã tuyên bố ra hoạt động công khai và tiến hành. Đó là Đại hội lần thứ mấy?",
        "options": [
          "Đại hội Đại hội Đảng toàn quốc lần thứ nhất",
          "Đại hội Đại hội Đảng toàn quốc lần thứ hai",
          "Đại hội Đại hội Đảng toàn quốc lần thứ ba",
          "Cả ba phương án đều sai"
        ],
        "answer": 1,
        "explanation": "Sau thời gian rút vào hoạt động bí mật (từ 11/1945), tại Đại hội đại biểu oàn quốc lần thứ II (2/1951), Đảng tuyên bố ra hoạt động công khai."
      },
      {
        "id": "party-history-168",
        "sourceNumber": 166,
        "prompt": "Thời gian và địa điểm diễn ra Đại hội Đảng toàn quốc lần thứ hai",
        "options": [
          "Tháng 3-1935, tại Ma Cao, Trung Quốc",
          "Tháng 2-1950, tại Tân Trào, Tuyên Quang",
          "Tháng 2-1951, tại Vinh Quang, Chiêm Hoá, Tuyên Quang",
          "Tháng 3-1951, tại Việt Bắc"
        ],
        "answer": 2,
        "explanation": "Đại hội đại biểu toàn quốc lần thứ II của Đảng diễn ra từ ngày 11 đến 9/2/1951 tại xã Vinh Quang, huyện Chiêm Hóa, tỉnh Tuyên Quang."
      },
      {
        "id": "party-history-169",
        "sourceNumber": 167,
        "prompt": "Tại Đại hội đại biểu toàn quốc lần thứ hai, Đảng quyết định đổi tên thành",
        "options": [
          "Đảng Cộng sản Đông Dương",
          "Đảng Cộng sản Việt Nam",
          "Hội nghiên cứu Chủ nghĩa Mác",
          "Đảng Lao Động Việt Nam"
        ],
        "answer": 3,
        "explanation": "Tại Đại hội II (2/1951), Đảng quyết định tách ra thành lập ở mỗi nước ông Dương một đảng riêng; ở Việt Nam lấy tên là Đảng Lao động Việt am."
      },
      {
        "id": "party-history-170",
        "sourceNumber": 168,
        "prompt": "Đại hội Đảng toàn quốc lần thứ hai của Đảng Lao Động Việt Nam đã thông qua một văn kiện mang tính chất cương lĩnh. Đó là:",
        "options": [
          "Cương lĩnh cách mạng Việt Nam.",
          "Chính cương của Đảng Lao động Việt Nam",
          "Luận cương về cách mạng Việt Nam",
          "Cương lĩnh của Đảng Lao Động Việt Nam"
        ],
        "answer": 1,
        "explanation": "hội II thông qua Báo cáo chính trị của Chủ tịch Hồ Chí Minh và hính cương của Đảng Lao động Việt Nam do Tổng Bí thư Trường hinh trình bày (được coi là Cương lĩnh thứ ba của Đảng)."
      },
      {
        "id": "party-history-171",
        "sourceNumber": 169,
        "prompt": "Chính cương Đảng Lao Động Việt Nam tháng 2-1951 đã nêu ra các tính chất của xã hội Việt Nam",
        "options": [
          "Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến",
          "Dân chủ và dân tộc",
          "Thuộc địa nửa phong kiến",
          "Dân tộc và dân chủ mới"
        ],
        "answer": 0,
        "explanation": "Chính cương tháng 2/1951 xác định xã hội Việt Nam hiện nay có 3 tính hất: “dân chủ nhân dân, một phần thuộc địa và nửa phong kiến”."
      },
      {
        "id": "party-history-172",
        "sourceNumber": 170,
        "prompt": "Hai đối tượng của cách mạng Việt Nam được nêu ra tại Chính cương Đảng Lao Động Việt Nam",
        "options": [
          "Đối tượng chính là chủ nghĩa đế quốc xâm lược, cụ thể là thực dân Pháp",
          "Đối tượng phụ là phong kiến, cụ thể là phong kiến phản động",
          "Cả hai phương án A và B",
          "Đế quốc và phong kiến Việt Nam"
        ],
        "answer": 2,
        "explanation": "Chính cương xác định cách mạng Việt Nam có hai đối tượng: đối tượng hính là chủ nghĩa đế quốc xâm lược (thực dân Pháp và can thiệp Mỹ), ối tượng phụ là phong kiến (cụ thể là phong kiến phản động)."
      },
      {
        "id": "party-history-173",
        "sourceNumber": 171,
        "prompt": "Chính cương Đảng Lao Động Việt Nam đã nêu ra các nhiệm vụ cơ bản của cách mạng Việt Nam:",
        "options": [
          "Đánh đuổi đế quốc xâm lược, giành độc lập và thống nhất thật sự cho dân tộc",
          "Xoá bỏ những di tích phong kiến và nửa phong kiến, làm cho người cày có ruộng",
          "Phát triển chế dộ dân chủ nhân dân, gây cơ sở cho CNXH",
          "Cả 3 phương án trên"
        ],
        "answer": 3,
        "explanation": "Ba nhiệm vụ cơ bản trong Chính cương là: đánh đuổi đế quốc giành độc ập, xóa bỏ di tích phong kiến làm người cày có ruộng, và phát triển chế ộ dân chủ nhân dân gây cơ sở cho CNXH."
      },
      {
        "id": "party-history-174",
        "sourceNumber": 172,
        "prompt": "Lực lượng tạo nên động lực cho cách mạng Việt Nam được nêu ra trong Chính cương Đảng Lao Động Việt Nam",
        "options": [
          "Công nhân, nông dân, tiểu tư sản, tư sản dân tộc, địa chủ yêu nước (nhân dân)",
          "Công nhân, nông dân, lao động trí thức",
          "Công nhân, trí thức, tư sản dân tộc",
          "Nhân dân, địa chủ, tư sản dân tộc"
        ],
        "answer": 0,
        "explanation": "Động lực của cách mạng bao gồm: giai cấp công nhân, giai cấp nông dân, giai cấp tiểu tư sản, tư sản dân tộc và các thân sĩ (địa chủ) yêu nước, tiến bộ — gọi chung là nhân dân."
      },
      {
        "id": "party-history-175",
        "sourceNumber": 173,
        "prompt": "Nền tảng của khối đại đoàn kết dân tộc được đảng Lao Động Việt Nam xác định tại Đại hội II",
        "options": [
          "Công nhân và nông dân",
          "Công nhân, nông dân và tư sản dân tộc",
          "Công nhân, nông dân, lao động trí thức",
          "Công nhân, nông dân và tiểu tư sản"
        ],
        "answer": 2,
        "explanation": "Chính cương Đảng Lao động Việt Nam khẳng định nền tảng của khối đại đoàn kết dân tộc là liên minh giữa giai cấp công nhân, giai cấp nông dân và tầng lớp lao động trí thức."
      },
      {
        "id": "party-history-176",
        "sourceNumber": 174,
        "prompt": "Các giai đoạn của cuộc cách mạng dân tộc dân chủ nhân dân ở Việt Nam được Đảng xác định trong Cương lĩnh thứ ba (1951)",
        "options": [
          "Giai đoạn thứ nhất chủ yếu là hoàn thành giải phóng dân tộc",
          "Giai đoạn thứ hai chủ yếu là xoá bỏ di tích phong kiến và nửa phong kiến, triệt để thực hiện người cày có ruộng",
          "Giai đoạn thứ ba là chủ yếu xây dựng cơ sở cho CNXH",
          "Cả ba phương án trên"
        ],
        "answer": 3,
        "explanation": "Cuộc cách mạng dân tộc dân chủ nhân dân Việt Nam được chia làm 3 giai đoạn kế tiếp nhau: hoàn thành giải phóng dân tộc, xóa bỏ tàn tích phong kiến thực hiện người cày có ruộng, và xây dựng cơ sở cho CNXH."
      },
      {
        "id": "party-history-177",
        "sourceNumber": 175,
        "prompt": "Điều lệ mới của Đảng Lao Động đã xác định Đảng đại diện cho quyền lợi của",
        "options": [
          "Giai cấp công nhân Việt Nam.",
          "Nhân dân Việt Nam.",
          "Dân tộc Việt Nam.",
          "Giai cấp công nhân và nhân dân lao động Việt Nam"
        ],
        "answer": 3,
        "explanation": "Điều lệ mới của Đảng Lao động Việt Nam (2/1951) xác định Đảng là chính đảng của giai cấp công nhân và nhân dân lao động Việt Nam, đại biểu cho quyền lợi của toàn dân tộc."
      },
      {
        "id": "party-history-178",
        "sourceNumber": 176,
        "prompt": "Nền tảng tư tưởng và kim chỉ nam được Đảng ta xác định tại Đại hội II là:",
        "options": [
          "Chủ nghĩa Mác Lênin",
          "Tư tưởng Hồ Chí Minh",
          "Truyền thống dân tộc",
          "Cả ba phương án trên"
        ],
        "answer": 0,
        "explanation": "Tại Đại hội II (1951), Đảng xác định lấy Chủ nghĩa Mác – Lênin làm nền tảng tư tưởng và kim chỉ nam cho mọi hành động (đến Đại hội VII năm 1991 mới bổ sung Tư tưởng Hồ Chí Minh)."
      },
      {
        "id": "party-history-179",
        "sourceNumber": 177,
        "prompt": "Đai hội Đảng toàn quốc lần thứ hai đã bầu ai làm Tổng Bí thư đảng Lao Động Việt Nam?",
        "options": [
          "Hồ Chí Minh",
          "Trần Phú",
          "Trường Chinh",
          "Lê Duẩn"
        ],
        "answer": 2,
        "explanation": "Đại hội II bầu Hồ Chí Minh làm Chủ tịch Đảng và bầu đồng chí Trường Chinh tiếp tục giữ chức Tổng Bí thư Ban Chấp hành Trung ương Đảng."
      },
      {
        "id": "party-history-180",
        "sourceNumber": 178,
        "prompt": "Hôm nay buổi sáng tháng ba Mừng ngày thắng lợi Đảng ta ra đời Hai câu thơ trên nói đến sự kiện gì",
        "options": [
          "Hội nghị thành lập Đảng",
          "Đại hội toàn quốc thống nhất Việt Minh và Liên Việt",
          "Đại hội Đảng toàn quốc lần II",
          "Cả ba phương án đều sai"
        ],
        "answer": 2,
        "explanation": "Sau Đại hội II (2/1951), đầu tháng 3/1951 Đảng Lao động Việt Nam chính thức ra mắt quốc dân đồng bào (ngày 3/3/1951), sự kiện này được ca ngợi qua hai câu thơ trên."
      },
      {
        "id": "party-history-181",
        "sourceNumber": 179,
        "prompt": "Trong tiến trình hình thành và phát triển từ năm 1930-1951, Đảng Cộng sản Việt Nam đã đề ra bao nhiêu Cương lĩnh chính trị và vào thời điểm nào",
        "options": [
          "Cương lĩnh năm 1930",
          "2 cương lĩnh vào năm 1930 và 1945",
          "3 cương lĩnh vào năm 1930, 1945, 1951",
          "3 cương lĩnh vào năm 1930, 1951 (năm 1930 ra đời 2 cương lĩnh)"
        ],
        "answer": 3,
        "explanation": "Từ 1930 đến 1951, Đảng ban hành 3 cương lĩnh: Cương lĩnh chính trị đầu tiên (2/1930), Luận cương chính trị (10/1930) và Chính cương Đảng Lao động Việt Nam (2/1951)."
      },
      {
        "id": "party-history-182",
        "sourceNumber": 180,
        "prompt": "Trong cương lĩnh thứ ba (2-1951), Đảng ta đã khẳng định nhận thức của mình về con đường cách mạng Việt Nam. Đó là:",
        "options": [
          "Con đường cách mạng vô sản",
          "Con đường cách mạng tư sản dân quyền và thổ địa cách mạng",
          "Con đường cách mạng tư sản dân quyền",
          "Con đường cách mạng dân tộc, dân chủ, nhân dân"
        ],
        "answer": 3,
        "explanation": "Chính cương tháng 2/1951 định danh rõ cuộc cách mạng do Đảng lãnh đạo ở Việt Nam lúc này là cuộc cách mạng dân tộc dân chủ nhân dân tiến lên chủ nghĩa xã hội."
      },
      {
        "id": "party-history-183",
        "sourceNumber": 181,
        "prompt": "Đến năm 1951, Đảng ta đã tiến hành bao nhiêu kỳ Đại hội và trong khoảng thời gian nào?",
        "options": [
          "1 kỳ Đại hội vào năm 1930",
          "2 kỳ Đại hội vào tháng 3-1935 và tháng 2-1951",
          "3 kỳ Đại hội vào tháng 2-1930, 3-1935, 2-1951",
          "4 kỳ Đại hội và tháng 2-1930, 10-1930, 3-1935, 2-1951"
        ],
        "answer": 1,
        "explanation": "Tính đến năm 1951, Đảng mới tổ chức 2 kỳ Đại hội đại biểu toàn quốc: Đại hội I (3/1935 ở Ma Cao) và Đại hội II (2/1951 ở Tuyên Quang); sự kiện 2/1930 là Hội nghị thành lập Đảng."
      },
      {
        "id": "party-history-184",
        "sourceNumber": 182,
        "prompt": "Trong Cương lĩnh thứ 3 được thông qua tại Đại Hội Đảng toàn quốc lần thứ hai (2-1951), Đảng ta đã phát triển và hoàn thiện nhận thức về lực lượng cách mạng không chỉ là công nhân và nông dân mà bao gồm nhiều lực lượng dân tộc khác. Các lực lượng đó được gọi chung là:",
        "options": [
          "Dân tộc",
          "Nhân dân",
          "Dân chủ",
          "Vô Sản"
        ],
        "answer": 1,
        "explanation": "Chính cương năm 1951 khái quát các giai cấp, tầng lớp yêu nước tạo nên động lực cách mạng bằng khái niệm chung là Nhân dân (lấy công – nông – trí thức làm nền tảng)."
      },
      {
        "id": "party-history-185",
        "sourceNumber": 183,
        "prompt": "Đại hội nào của Đảng đã quyết định tách 3 Đảng bộ Đảng Cộng sản ở 3 nước Việt Nam, Lào và Cam pu chia?",
        "options": [
          "Đại hội I",
          "Đại hội II",
          "Đại hội III",
          "Đại hội IV"
        ],
        "answer": 1,
        "explanation": "Đại hội II (2/1951) quyết định giải thể Đảng Cộng sản Đông Dương để thành lập ở mỗi nước Việt Nam, Lào, Campuchia một đảng cách mạng riêng phù hợp với đặc điểm từng dân tộc."
      },
      {
        "id": "party-history-186",
        "sourceNumber": 184,
        "prompt": "Khối liên minh nhân dân 3 nước Việt Nam - Lào và Campuchia được thành lập khi nào?",
        "options": [
          "2/1951",
          "3/1951",
          "4/1951",
          "5/1951"
        ],
        "answer": 1,
        "explanation": "Ngày 11/3/1951, Hội nghị đại biểu nhân dân ba nước Việt Nam – Lào – Campuchia họp tại Việt Bắc, chính thức thành lập Khối liên minh nhân dân Việt – Miên – Lào."
      },
      {
        "id": "party-history-187",
        "sourceNumber": 185,
        "prompt": "Đại hội Chiến sĩ thi đua và Cán bộ gương mẫu toàn quốc lần thứ nhất họp năm nào?",
        "options": [
          "1950",
          "1951",
          "1952",
          "1953"
        ],
        "answer": 2,
        "explanation": "Đại hội Chiến sĩ thi đua và Cán bộ gương mẫu toàn quốc lần thứ nhất được tổ chức vào ngày 1/5/1952 tại Việt Bắc, tuyên dương 7 anh hùng đầu tiên của cả nước."
      },
      {
        "id": "party-history-188",
        "sourceNumber": 186,
        "prompt": "Đại đoàn quân chủ lực đầu tiên của quân đội nhân dân Việt Nam (đại đoàn 308) được thành lập khi nào?",
        "options": [
          "Năm 1945",
          "Năm 1947",
          "Năm 1949",
          "Năm 1950"
        ],
        "answer": 2,
        "explanation": "Ngày 28/8/1949, Đại đoàn 308 (Đại đoàn Quân Tiên Phong) — đại đoàn chủ lực đầu tiên của Quân đội nhân dân Việt Nam được thành lập tại Thái Nguyên."
      },
      {
        "id": "party-history-189",
        "sourceNumber": 187,
        "prompt": "Đến cuối năm 1952, với sự phát triển mạnh mẽ, lực lượng vũ trang nhân dân Việt Nam đã hình thành bao nhiêu đại đoàn quân chủ lực",
        "options": [
          "2 đại đoàn bộ binh",
          "5 đại đoàn bộ binh và công binh",
          "6 đại đoàn bộ binh và 1 đại đoàn công binh-pháo binh",
          "7 đại đoàn bộ binh"
        ],
        "answer": 2,
        "explanation": "Đến cuối năm 1952, bộ đội chủ lực của ta đã phát triển thành 6 đại đoàn bộ binh (308, 304, 312, 320, 316, 325) và 1 đại đoàn công binh – pháo binh (Đại đoàn 351)."
      },
      {
        "id": "party-history-190",
        "sourceNumber": 188,
        "prompt": "Đại đoàn quân tiên phong là đại đoàn nào?",
        "options": [
          "Đại đoàn 308",
          "Đại đoàn 304",
          "Đại đoàn 316",
          "Đại đoàn 325"
        ],
        "answer": 0,
        "explanation": "Đại đoàn 308 vinh dự mang danh hiệu truyền thống là Đại đoàn Quân Tiên Phong."
      },
      {
        "id": "party-history-191",
        "sourceNumber": 189,
        "prompt": "3 vùng tự do là hậu phương chủ yếu trong kháng chiến chống Pháp của cách mạng Việt Nam :",
        "options": [
          "Việt Bắc, Thanh- Nghệ- Tĩnh, Liên khu V",
          "Việt Bắc, Thanh- Nghệ -Tĩnh,",
          "Liên khu V, Nam Bộ, Thừa Thiên Huế",
          "Liên khu III, Liên khu IV, Liên khu V"
        ],
        "answer": 0,
        "explanation": "Ba vùng tự do rộng lớn giữ vai trò hậu phương trực tiếp và vững chắc của cuộc kháng chiến chống Pháp là Việt Bắc, Thanh – Nghệ – Tĩnh (Liên khu IV) và vùng tự do Liên khu V."
      },
      {
        "id": "party-history-192",
        "sourceNumber": 190,
        "prompt": "Trong giai đoạn cuối cuộc kháng chiến chống Pháp, nhằm thực hiện nhiệm vụ dân chủ, Đảng ta đã chủ trương thực hiện một số giải pháp. Phương án nào sau đây không phải chủ trương của Đảng ta lúc đó:",
        "options": [
          "Cải cách ruộng đất",
          "Triệt để giảm tô, giảm tức",
          "Thí điểm và cải cách ruộng đất",
          "Cả hai phương án B và C"
        ],
        "answer": 2,
        "explanation": "Trong Hội nghị Trung ương 4 (1/1953) và Trung ương 5 (11/1953), Đảng đề ra chủ trương triệt để giảm tô, giảm tức và tiến hành cải cách ruộng đất; phương án C diễn đạt không đúng thuật ngữ chủ trương của Đảng."
      },
      {
        "id": "party-history-193",
        "sourceNumber": 191,
        "prompt": "Nhằm đẩy mạnh thực hiện khẩu hiệu \"người cày có ruộng\", tháng 11-1953, Hội Nghị BCH TW lần thứ V đã thông qua",
        "options": [
          "Cương lĩnh ruộng đất",
          "Chỉ thị giảm tô, giảm tức",
          "Chính sách cải cách ruộng đất",
          "Tất cả phương án trên"
        ],
        "answer": 0,
        "explanation": "Tháng 11/1953, Hội nghị lần thứ 5 Ban Chấp hành Trung ương Đảng (và Hội nghị toàn quốc lần thứ nhất) đã thông qua Cương lĩnh ruộng đất của Đảng Lao động Việt Nam (gồm 23 điều), sau đó Quốc hội thông qua Luật Cải cách ruộng đất (4/12/1953)."
      },
      {
        "id": "party-history-194",
        "sourceNumber": 192,
        "prompt": "ý nghĩa của quá trình thực hiện khẩu hiệu \"người cày có ruộng\" đối với cuộc kháng chiến chống Pháp",
        "options": [
          "Huy động mạnh mẽ nguồn lực con người vật chất cho kháng chiến",
          "Thúc đẩy mạnh mẽ tinh thần chiến đấu của quân và dân ta",
          "Chi viện trực tiếp cho chiến dịch Điện Biên Phủ",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Việc thực hiện giảm tô và cải cách ruộng đất đã giải phóng sức sản xuất ở nông thôn, khơi dậy khí thế cách mạng của hàng triệu nông dân, chi viện sức người sức của to lớn cho chiến dịch Điện Biên Phủ."
      },
      {
        "id": "party-history-195",
        "sourceNumber": 193,
        "prompt": "Một số hạn chế trong chính sách ruộng đất của Đảng ta từ 1953-1954",
        "options": [
          "Không thấy hết được thực tiễn chuyển biến mới của sở hữu ruộng đất trong nông thôn Việt Nam trước 1953",
          "Không kế thừa kinh nghiệm của quá trình cải cách từng phần",
          "Học tập giáo điều kinh nghiệm cải cách ruộng đất của nước ngoài",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Trong chỉ đạo cải cách ruộng đất (1953–1956), do giáo điều máy móc theo kinh nghiệm nước ngoài, không đánh giá đúng sự chuyển biến sở hữu ruộng đất trong kháng chiến nên đã phạm phải những sai lầm nghiêm trọng."
      },
      {
        "id": "party-history-196",
        "sourceNumber": 194,
        "prompt": "Từ những nam 1950 trở đi, đế quốc Mỹ đã can thiệp ngày càng sâu vào cuộc chiến tranh ở Đông Dương. Theo đó đến năm 1954, viện trợ của Mỹ cho Pháp đã tăng bao nhiêu % trong ngân sách chiến tranh ở Đông Dương:",
        "options": [
          "50%",
          "60%",
          "73%",
          "80%"
        ],
        "answer": 2,
        "explanation": "Đến năm 1954, viện trợ quân sự của Mỹ đã chiếm tới 73% ngân sách chiến tranh của Pháp ở Đông Dương (tài liệu phổ thông thường ghi mức cao nhất khoảng 73%–80%, giáo trình chuẩn Lịch sử Đảng ghi 73%)."
      },
      {
        "id": "party-history-197",
        "sourceNumber": 195,
        "prompt": "Với thế chủ động trên chiến trường, từ cuối 1950 đến đầu 1953 quân ta đã tổ chức nhiều chiến dịch tiêu diệt, tiêu hao sinh lực địch. Đó là:",
        "options": [
          "Chiến dịch Trung Du, chiến dịch Đường 18, chiến dịch Hà Nam Ninh",
          "Chiến dịch Hoà Bình, chiến dịch Tây Bắc, chiến dịch Thượng Lào",
          "Chiến dịch Trung Lào, chiến dịch Tây Nguyên, chiến dịch Điện Biên Phủ",
          "Cả hai phương án A và B"
        ],
        "answer": 3,
        "explanation": "Từ cuối 1950 đến đầu 1953, quân ta liên tiếp mở các chiến dịch tiến công: Trung Du, Đường 18, Hà Nam Ninh (1951), Hòa Bình (1951– 1952), Tây Bắc (1952) và Thượng Lào (1953)."
      },
      {
        "id": "party-history-198",
        "sourceNumber": 196,
        "prompt": "Đầu năm 1953, nhằm cứu vãn tình thế ngày càng sa lầy và tìm kiếm giải pháp chính trị có \"danh dự\", Pháp và Mỹ đã đưa một viên tướng Pháp sang làm Tổng chỉ huy quân đội Pháp ở Đông Dương và lập kế hoạch quân sự mang tên:",
        "options": [
          "Rơve",
          "Nava",
          "Pháp - Mỹ",
          "Cả 3 phương án đều sai"
        ],
        "answer": 1,
        "explanation": "Tháng 5/1953, được sự thỏa thuận của Mỹ, Chính phủ Pháp cử tướng Henri Navarre sang làm Tổng chỉ huy quân viễn chinh Pháp ở Đông Dương và vạch ra Kế hoạch Nava."
      },
      {
        "id": "party-history-199",
        "sourceNumber": 197,
        "prompt": "Điểm mạnh của kế hoạch Nava của Pháp Mỹ trên chiến trường Đông Dương",
        "options": [
          "Tập trung một đội quân cơ động mạnh nhất và phương tiện chiến tranh nhiều nhất",
          "Phân tán và giải đều lực lượng ra khắp các chiến trường",
          "Tập trung tối đa lực lượng chủ lực ở đồng bằng Bắc Bộ",
          "Tất cả các phương án trên"
        ],
        "answer": 0,
        "explanation": "Kế hoạch Nava tập trung ở đồng bằng Bắc Bộ tới 44 tiểu đoàn quân cơ động tinh nhuệ (trong tổng số 84 tiểu đoàn trên toàn Đông Dương) cùng hỏa lực mạnh hòng giành thắng lợi quyết định trong 18 tháng."
      },
      {
        "id": "party-history-200",
        "sourceNumber": 198,
        "prompt": "Trên cơ sở nắm bắt những chuyển biến của tình hình, BCH TW đã đề ra chủ trương quân sự trong Đông Xuân 1953-1954:",
        "options": [
          "Tăng cường chiến tranh du kích ở vùng sau lưng địch nhằm phân tán chủ lực địch",
          "Quân chủ lực của ta tập trung tiêu diệt sinh lực địch ở những vùng chiến lược quan trọng mà địch tương đối yếu, tranh thủ tiêu diệt địch ở những hướng địch đánh ra",
          "Thực hiện phương châm \"tích cực, chủ động, cơ động linh hoạt\"",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Tháng 9/1953, Bộ Chính trị đề ra kế hoạch tác chiến Đông – Xuân 1953– 1954 với phương châm “tích cực, chủ động, cơ động, linh hoạt”, đánh vào những hướng chiến lược quan trọng mà địch tương đối yếu để buộc địch phân tán lực lượng."
      }
    ]
  },
  {
    "id": "lich-su-dang-bai-05",
    "title": "Lịch sử Đảng — Bài 5: Câu 201–250",
    "subject": "Lịch sử Đảng Cộng sản Việt Nam",
    "topic": "Lịch sử Đảng Cộng sản Việt Nam",
    "description": "Phần 5/6 · 50 câu theo thứ tự trong tài liệu được cung cấp.",
    "duration": 50,
    "level": "Trung bình",
    "accent": "green",
    "questions": [
      {
        "id": "party-history-201",
        "sourceNumber": 199,
        "prompt": "Trong chiến cuộc Đông Xuân 1953-1954, những hướng tiến công chiến lược của quân và dân ta:",
        "options": [
          "Tiến công ở Lai Châu, Trung Lào",
          "Tiến công ở Hạ Lào và Đông Campuchia",
          "Tiến công ở Tây Nguyên",
          "Cả ba phương án trên"
        ],
        "answer": 3,
        "explanation": "Quân ta mở các đòn tiến công chiến lược ở Lai Châu (Tây Bắc), Trung Lào, Hạ Lào – Đông Bắc Campuchia và Bắc Tây Nguyên, xé nát khối cơ động của Nava thành 5 nơi tập trung quân."
      },
      {
        "id": "party-history-202",
        "sourceNumber": 200,
        "prompt": "Ngày 20-11-1953, giữa lúc quân ta tiến quân lên Tây Bắc, Nava vội vàng phân tán lực lượng cho quân nhảy dù, tập trung một khối chủ lực mạnh ở",
        "options": [
          "Lai Châu",
          "Điện Biên Phủ",
          "Thượng Lào",
          "Hạ Lào và Đông Bắc Campuchia"
        ],
        "answer": 1,
        "explanation": "Phát hiện bộ đội chủ lực ta tiến lên Tây Bắc, ngày 20/11/1953 Nava vội vã cho quân nhảy dù chiếm đóng Điện Biên Phủ, biến nơi đây thành điểm tập trung quân thứ hai của Pháp."
      },
      {
        "id": "party-history-203",
        "sourceNumber": 201,
        "prompt": "Nava đã đưa tổng số binh lực lên Điện Biên Phủ lúc cao nhất là 16.200 quân; bố trí thành 3 phân khu, 49 cứ điểm. Mục đích là nhằm biến Điện Biên Phủ thành",
        "options": [
          "Một tập đoàn cứ điểm mạnh nhất Đông Dương",
          "Một nơi tập trung đông nhất khối quân chủ lực",
          "Căn cứ quân sự phòng thủ Đông Dương",
          "Tất cả các phương án trên"
        ],
        "answer": 0,
        "explanation": "Pháp – Mỹ xây dựng Điện Biên Phủ thành tập đoàn cứ điểm mạnh nhất Đông Dương với 16.200 quân, chia thành 3 phân khu, 49 cứ điểm, coi là “pháo đài bất khả xâm phạm”."
      },
      {
        "id": "party-history-204",
        "sourceNumber": 202,
        "prompt": "Bộ Chính trị đã thông qua phương án mở chiến dịch Điện Biên Phủ vào thời gian nào:",
        "options": [
          "20-11-1953",
          "3-12-1953",
          "6-12-1953",
          "25-1-1954"
        ],
        "answer": 2,
        "explanation": "Ngày 6/12/1953, Bộ Chính trị Trung ương Đảng họp thông qua quyết tâm mở Chiến dịch Điện Biên Phủ, coi đây là trận quyết chiến chiến lược quyết định cục diện chiến tranh."
      },
      {
        "id": "party-history-205",
        "sourceNumber": 203,
        "prompt": "Ngay sau khi quyết định chọn chiến dịch Điện Biên Phủ là trận quyết chiến, chiến lược, ban đầu TW Đảng đã xác định phương châm:",
        "options": [
          "Đánh chắc, tiến chắc",
          "Đánh nhanh, thắng nhanh",
          "Chắc thắng mới đánh, không chắc thắng không đánh",
          "Tất cả các phướng đều sai"
        ],
        "answer": 1,
        "explanation": "Ban đầu, khi lực lượng địch ở Điện Biên Phủ chưa kịp tăng cường và củng cố công sự vững chắc, phương án tác chiến dự kiến là “đánh nhanh, thắng nhanh”."
      },
      {
        "id": "party-history-206",
        "sourceNumber": 204,
        "prompt": "Ai đã được cử làm Tư lệnh kiêm Bí thư Đảng uỷ chiến dịch Điện Biên Phủ",
        "options": [
          "Hoàng Văn Thái",
          "Văn Tiến Dũng",
          "Phạm Văn Đồng",
          "Võ Nguyên Giáp"
        ],
        "answer": 3,
        "explanation": "Đại tướng Võ Nguyên Giáp được Bộ Chính trị cử làm Tư lệnh kiêm Bí thư Đảng ủy Mặt trận Điện Biên Phủ."
      },
      {
        "id": "party-history-207",
        "sourceNumber": 205,
        "prompt": "Trên cơ sở theo dõi tình hình địch ở Điện Biên Phủ, Đại tướng Võ Nguyên Giáp đã quyết định thay đổi để thực hiện phương châm:",
        "options": [
          "Đánh nhanh, thắng nhanh",
          "Chắc thắng mới đánh, không chắc thắng không đánh",
          "Đánh chắc, tiến chắc",
          "Cơ động, chủ động, linh hoạt"
        ],
        "answer": 2,
        "explanation": "Trước giờ nổ súng dự kiến (26/1/1954), nhận thấy địch đã tăng cường phòng ngự kiên cố, Đại tướng Võ Nguyên Giáp đưa ra quyết định khó khăn nhất cuộc đời chỉ huy: chuyển từ “đánh nhanh, thắng nhanh” sang “đánh chắc, tiến chắc”."
      },
      {
        "id": "party-history-208",
        "sourceNumber": 206,
        "prompt": "Chiến dịch Điện Biên Phủ đã diễn ra trong ba đợt và trong khoảng thời gian nào:",
        "options": [
          "6-12-1953 - 25-1-1954",
          "25-11-1953 - 15-3-1954",
          "15-3-1954 - 21-7-1954",
          "13-3-1954 - 7-5-1954"
        ],
        "answer": 3,
        "explanation": "Chiến dịch Điện Biên Phủ diễn ra qua 3 đợt tiến công từ ngày 13/3/1954 (nổ súng đánh cụm cứ điểm Him Lam) đến chiều 7/5/1954 (bắt sống tướng De Castries)."
      },
      {
        "id": "party-history-209",
        "sourceNumber": 207,
        "prompt": "Chiến dịch lịch sử Điện Biên Phủ diễn ra trong bao nhiêu ngày?",
        "options": [
          "54",
          "55",
          "56",
          "59"
        ],
        "answer": 2,
        "explanation": "Tính từ ngày 13/3/1954 đến ngày 7/5/1954, chiến dịch Điện Biên Phủ diễn ra trong suốt 56 ngày đêm “khoét núi, ngủ hầm, mưa dầm, cơm vắt”."
      },
      {
        "id": "party-history-210",
        "sourceNumber": 208,
        "prompt": "Lá cờ \"Quyết chiến, quyết thắng\" trong chiến dịch Điện Biên Phủ được trao cho đơn vị nào?",
        "options": [
          "Đại đoàn 308",
          "Đại đoàn 312",
          "Đại đoàn 316",
          "Đại đoàn 320."
        ],
        "answer": 1,
        "explanation": "Lá cờ “Quyết chiến, quyết thắng” do Chủ tịch Hồ Chí Minh trao tặng được trao cho Đại đoàn 312 — đơn vị lập công xuất sắc mở màn chiến dịch ở Him Lam và cũng là đơn vị bắt sống tướng De Castries ngày 7/5/1954."
      },
      {
        "id": "party-history-211",
        "sourceNumber": 209,
        "prompt": "Kết thúc chiến dịch Điện Biên Phủ, quân và dân ta giành nhiều thắng lợi to lớn. Kết quả đã:",
        "options": [
          "Tiêu diệt và bắt sống 16.200 tên địch, trong đó có viên tổng chỉ huy Đờ Catxtơri",
          "Thu toàn bộ vũ khí, cơ sở vật chất của địch ở Điện Biên Phủ",
          "Thủ tiêu toàn bộ vũ khí, phương tiện chiến tranh và bắt sống toàn bộ quân địch",
          "Cả hai phương án A và B"
        ],
        "answer": 3,
        "explanation": "Ta tiêu diệt và bắt sống toàn bộ 16.200 quân địch tại tập đoàn cứ điểm (gồm cả thiếu tướng De Castries và bộ tham mưu), bắn rơi và phá hủy 62 máy bay, thu toàn bộ vũ khí, kho tàng."
      },
      {
        "id": "party-history-212",
        "sourceNumber": 210,
        "prompt": "Đối với cách mạng Việt Nam, chiến thắng Điện Biên Phủ đã có ý nghĩa hết sức to lớn. Đó là:",
        "options": [
          "Thắng lợi lớn nhất của cuộc đọ sức toàn diện và quyết liệt của quân dân Việt Nam với thực dân Pháp",
          "Chiến công đi vào lịch sử dân tộc như một Bạch Đằng, một Chi Lăng hay một Đống Đa trong thế kỷ XX",
          "Thắng lợi này đã giải phóng hoàn toàn miền Bắc, chấm dứt gần 1 thế kỷ ách thống trị của thực dân Pháp, đưa cách mạng Việt Nam chuyển sang xây dựng XHCN và giành độc lập, thống nhất hoàn toàn",
          "Tất cả các phương án trên"
        ],
        "answer": 3,
        "explanation": "Chiến thắng Điện Biên Phủ là đỉnh cao của cuộc kháng chiến chống Pháp, đập tan hoàn toàn kế hoạch Nava, tạo cơ sở quyết định cho thắng lợi tại Hội nghị Giơnevơ và giải phóng miền Bắc."
      },
      {
        "id": "party-history-213",
        "sourceNumber": 211,
        "prompt": "Đối với cách mạng thế giới, thắng lợi của quân và dân ta trong kháng chiến chống Pháp và can thiệp Mỹ, đặc biệt là chiến thắng Điện Biên Phủ đã:",
        "options": [
          "Góp phần làm sụp đổ hoàn toàn hệ thống thực dân kiểu cũ trên thế giới",
          "Cổ vũ mạnh mẽ nhân dân các dân tộc bị áp bức trên thế giới vùng lên đấu tranh giành độc lập",
          "Lần đầu tiên trong lịch sử một nước thuộc địa nhỏ yếu đã đánh thắng một nước thực dân hùng mạnh, đó là thắng lợi của các lực lượng hoà bình, dân chủ và XHCN trên toàn thế giới",
          "Cả ba phương án trên"
        ],
        "answer": 3,
        "explanation": "Chiến thắng Điện Biên Phủ “lừng lẫy năm châu, chấn động địa cầu” đã mở đầu sự sụp đổ của chủ nghĩa thực dân cũ trên phạm vi toàn thế giới, cổ vũ mạnh mẽ phong trào giải phóng dân tộc."
      },
      {
        "id": "party-history-214",
        "sourceNumber": 212,
        "prompt": "Nêu một số nguyên nhân thắng lợi của cuộc kháng chiến chống thực dân Pháp của Việt Nam:",
        "options": [
          "Nhân dân Việt Nam giàu truyền thống yêu nước; được sự lãnh đạo tài tình của Đảng Cộng sản Việt Nam",
          "Có lực lượng đại đoàn kết toàn dân tộc, có chính quyền cách mạng dân chủ nhân dân và hậu phương kháng chiến vững chắc",
          "Sự liên minh chiến đấu của 3 nước Đông Dương, sự giúp đỡ của các nước Trung Quốc, Liên Xô, các nước XHCN",
          "Cả 3 phương án trên"
        ],
        "answer": 3,
        "explanation": "Thắng lợi bắt nguồn từ sự lãnh đạo sáng suốt của Đảng và Chủ tịch Hồ Chí Minh, sức mạnh đại đoàn kết toàn dân, hậu phương vững chắc, liên minh chiến đấu ba nước Đông Dương và sự giúp đỡ của bạn bè quốc tế."
      },
      {
        "id": "party-history-215",
        "sourceNumber": 213,
        "prompt": "Ngay sau khi chiến dịch Điện Biên Phủ kết thúc, Hội nghị quốc tế về chấm dứt chiến tranh Đông Dương đã diễn ra tại:",
        "options": [
          "Pari",
          "Giơnevơ",
          "Postdam",
          "New York"
        ],
        "answer": 1,
        "explanation": "Ngày 8/5/1954 — đúng một ngày sau chiến thắng Điện Biên Phủ — Hội nghị quốc tế bàn về chấm dứt chiến tranh, lập lại hòa bình ở Đông Dương khai mạc tại Giơnevơ (Thụy Sĩ)."
      },
      {
        "id": "party-history-216",
        "sourceNumber": 214,
        "prompt": "Ngày 8-5-1954, Hội nghị Giơnevơ bàn về chấm dứt cuộc chiến tranh ở Đông Dương khai mạc và kết thúc ngày:",
        "options": [
          "19-7-1954",
          "20-7-1954",
          "21-7-1954",
          "22-7-1954"
        ],
        "answer": 2,
        "explanation": "Sau 75 ngày đàm phán căng thẳng, các văn kiện của Hiệp định Giơnevơ về Đông Dương được ký kết và hoàn tất vào ngày 21/7/1954 (bản Hiệp định đình chỉ chiến sự ở Việt Nam ký đêm 20 rạng sáng 21/7)."
      },
      {
        "id": "party-history-217",
        "sourceNumber": 215,
        "prompt": "Hiệp định Giơnevơ về chấm dứt chiến tranh, lập lại hoà bình ở Đông Dương đã quy định:",
        "options": [
          "Các nước tham dự Hội nghị cam kết tôn trọng các quyền dân tộc cơ bản là độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của nhân dân Việt Nam và nhân dân Lào, Campuchia",
          "Pháp rút quân ra khỏi 3 nước Đông Dương, vĩ tuyến 17 là giới tuyến quân sự tạm thời ở Việt Nam và sẽ tổng tuyển cử thống nhất đất nước vào tháng 7-1956",
          "Pháp tuyên bố công nhận Việt Nam là một nước tự do",
          "Cả hai phương án A và B"
        ],
        "answer": 3,
        "explanation": "Hiệp định Giơnevơ công nhận độc lập, chủ quyền, thống nhất và toàn vẹn lãnh thổ của Việt Nam, Lào, Campuchia; lấy vĩ tuyến 17 làm giới tuyến quân sự tạm thời và quy định tổng tuyển cử thống nhất vào tháng 7/1956."
      },
      {
        "id": "party-history-218",
        "sourceNumber": 216,
        "prompt": "Giải pháp ký kết hiệp định Giơnevơ, lập lại hoà bình ở Đông Dương (21-7-1954) đã thể hiện rằng:",
        "options": [
          "Tương quan so sánh lực lượng giữa ta và địch là chênh lệch lớn",
          "Việt Nam là một nước nhỏ, lại phải đương đầu với các nước đế quốc xâm lược lớn trong bối cảnh quan hệ quốc tế vô cùng phức tạp",
          "Cuộc đấu tranh giành độc lập dân tộc và tự do của Việt Nam là lâu dài, gian khổ, quanh co, giành thắng lợi từng bước là vấn đề có tính chất quy luật",
          "Cả hai phương án B và C"
        ],
        "answer": 3,
        "explanation": "Việc ký Hiệp định Giơnevơ phản ánh đúng tương quan lực lượng thực tế lúc bấy giờ và thể hiện quy luật đấu tranh cách mạng ở một nước nhỏ chống đế quốc lớn: giành thắng lợi từng bước tiến tới thắng lợi hoàn toàn."
      },
      {
        "id": "party-history-219",
        "sourceNumber": 217,
        "prompt": "Cuộc kháng chiến chống thực dân Pháp kéo dài bao nhiêu năm?",
        "options": [
          "7 năm",
          "8 năm",
          "9 năm",
          "10 năm"
        ],
        "answer": 2,
        "explanation": "Cuộc kháng chiến chống thực dân Pháp kéo dài gần 9 năm (từ ngày Nam Bộ kháng chiến 23/9/1945 đến Hiệp định Giơnevơ 21/7/1954)."
      },
      {
        "id": "party-history-220",
        "sourceNumber": 218,
        "prompt": "Trong chiến tranh xâm lược Việt Nam (1945 - 1954) quân đội Pháp ở Đông Dương đã mấy lần thay đổi Tổng chỉ huy?",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "answer": 1,
        "explanation": "Từ năm 1945 đến 1954, Pháp đã phải thay đổi 8 đời Tổng chỉ huy quân đội viễn chinh tại Đông Dương (Leclerc, Valluy, Blaizot, Carpentier, De Lattre de Tassigny, Salan, Navarre, Ely)."
      },
      {
        "id": "party-history-221",
        "sourceNumber": 219,
        "prompt": "Trong chiến tranh xâm lược Việt Nam (1945 - 1954) nước Pháp đã phải thay đổi bao nhiêu cao uỷ Pháp ở Đông Dương?",
        "options": [
          "7",
          "8",
          "9",
          "10"
        ],
        "answer": 0,
        "explanation": "Trong giai đoạn 1945–1954, Chính phủ Pháp đã phải thay đổi 7 Cao ủy Pháp tại Đông Dương (D'Argenlieu, Bollaert, Pignon, De Lattre, Letourneau, Dejean, Ely)."
      },
      {
        "id": "party-history-222",
        "sourceNumber": 220,
        "prompt": "Quân ta vào tiếp quản Thủ đô Hà Nội ngày nào?",
        "options": [
          "10-10-1954",
          "10-10-1955",
          "10-10-1956",
          "1-10-1954"
        ],
        "answer": 0,
        "explanation": "Ngày 10/10/1954, quân dân ta tiến vào tiếp quản Thủ đô Hà Nội trong rừng cờ hoa đón chào của hàng chục vạn nhân dân."
      },
      {
        "id": "party-history-223",
        "sourceNumber": 221,
        "prompt": "Quân viễn chinh Pháp rút hết khỏi miền Bắc nước ta vào thời gian nào? ở đâu?",
        "options": [
          "15/5/1954",
          "16/5/1955",
          "16/5/1956"
        ],
        "answer": 1,
        "explanation": "Ngày 16/5/1955, những tên lính viễn chinh Pháp cuối cùng rút khỏi đảo Cát Bà (Hải Phòng), miền Bắc nước ta hoàn toàn được giải phóng."
      },
      {
        "id": "party-history-224",
        "sourceNumber": 222,
        "prompt": "Nghị quyết về đường lối cách mạng miền Nam được thông qua tại Hội nghị TƯ, Đại hội nào?",
        "options": [
          "Đại hội II",
          "Hội nghị TƯ 15 khoá II",
          "Đại hội III",
          "Hội nghị TƯ 15 khoá III"
        ],
        "answer": 1,
        "explanation": "Tháng 1/1959, Hội nghị lần thứ 15 Ban Chấp hành Trung ương Đảng (khóa II) thông qua Nghị quyết lịch sử về đường lối cách mạng miền Nam, mở đường cho phong trào Đồng khởi bùng nổ."
      },
      {
        "id": "party-history-225",
        "sourceNumber": 223,
        "prompt": "Khi nào phong trào công nhân Việt Nam trở thành một phong trào tự giác?",
        "options": [
          "Năm 1920.",
          "Năm 1925.",
          "Năm 1929.",
          "Năm 1930."
        ],
        "answer": 3,
        "explanation": "Với sự ra đời của Đảng Cộng sản Việt Nam (2/1930), phong trào công nhân Việt Nam hoàn toàn bước sang giai đoạn đấu tranh tự giác."
      },
      {
        "id": "party-history-226",
        "sourceNumber": 224,
        "prompt": "Hội nghị Ban chấp hành Trung ương Đảng họp tháng 7 năm 1936 chủ trương thành lập mặt trận nào?",
        "options": [
          "Mặt trận thống nhất nhân dân phản đế Đông Dương.",
          "Mặt trận nhân dân phản đế Đông Dương.",
          "Mặt trận dân tộc thống nhất phản đế Đông Dương.",
          "Mặt trận phản đế đồng minh Đông Dương."
        ],
        "answer": 1,
        "explanation": "Hội nghị Trung ương tháng 7/1936 chủ trương lập Mặt trận Thống nhất Nhân dân Phản đế Đông Dương (gọi tắt là Mặt trận Nhân dân Phản đế Đông Dương)."
      },
      {
        "id": "party-history-227",
        "sourceNumber": 225,
        "prompt": "Những khó khăn, thách thức đối với cách mạng Việt Nam sau cách mạng Tháng Tám năm 1945 là gì?",
        "options": [
          "Các thế lực đế quốc, phản động bao vây, chống phá.",
          "Kinh tế, tài chính kiệt quệ và nạn đói hoành hành.",
          "Hơn 90% dân số không biết chữ.",
          "Cả ba trên."
        ],
        "answer": 3,
        "explanation": "Sau Cách mạng Tháng Tám 1945, Việt Nam đối mặt đồng thời với giặc ngoại xâm và nội phản, nạn đói cùng tài chính kiệt quệ, và nạn mù chữ trên 90% dân số."
      },
      {
        "id": "party-history-228",
        "sourceNumber": 226,
        "prompt": "Tiến Quân ca - Bài hát được sử dụng làm Quốc ca Việt Nam do nhạc sĩ nào sáng tác, vào năm nào?",
        "options": [
          "Nhạc sĩ Lưu Hữu Phước, năm 1942.",
          "Nhạc sĩ Đỗ Nhuận, năm 1943.",
          "Nhạc sĩ Văn Cao, năm 1944.",
          "Nhạc sĩ Trần Hoàn, năm 1945."
        ],
        "answer": 2,
        "explanation": "Ca khúc Tiến quân ca do nhạc sĩ Văn Cao sáng tác cuối năm 1944 và được Quốc dân Đại hội Tân Trào (8/1945) chọn làm Quốc ca của nước Việt Nam."
      },
      {
        "id": "party-history-229",
        "sourceNumber": 227,
        "prompt": "Hiến pháp đầu tiên của Nước Việt Nam Dân chủ Cộng hòa được Quốc hội khóa I thông qua vào ngày, tháng, năm nào?",
        "options": [
          "11/11/1945.",
          "02/3/1946.",
          "09/11/1946.",
          "19/12/1947."
        ],
        "answer": 2,
        "explanation": "Quốc hội khóa I thông qua bản Hiến pháp đầu tiên vào ngày 9/11/1946."
      },
      {
        "id": "party-history-230",
        "sourceNumber": 228,
        "prompt": "Chiến thắng nào đã căn bản đánh bại âm mưu “đánh nhanh, thắng nhanh” của thực dân Pháp?",
        "options": [
          "Việt Bắc Thu Đông 1947.",
          "Trung Du 1950.",
          "Biên Giới 1950.",
          "Hà Nam Ninh 1951."
        ],
        "answer": 0,
        "explanation": "Chiến thắng Việt Bắc Thu – Đông 1947 đã đánh bại hoàn toàn âm mưu “đánh nhanh, thắng nhanh” của thực dân Pháp."
      },
      {
        "id": "party-history-231",
        "sourceNumber": 229,
        "prompt": "Chiến dịch Điện Biên Phủ diễn ra trong khoảng thời gian nào?",
        "options": [
          "06/12/1953 - 25/1/1954.",
          "25/11/1953 - 15/3/1954.",
          "15/3/1954 - 21/7/1954.",
          "13/3/1954 - 07/5/1954."
        ],
        "answer": 3,
        "explanation": "Chiến dịch Điện Biên Phủ kéo dài 56 ngày đêm từ 13/3/1954 đến 7/5/1954."
      },
      {
        "id": "party-history-232",
        "sourceNumber": 230,
        "prompt": "Sau khi ký Hiệp định sơ bộ (06/3/1946), ngày 09 tháng 3 năm 1946, Ban Thường vụ Trung ương Đảng ra Chỉ thị nào?",
        "options": [
          "Chỉ thị Kháng chiến kiến quốc.",
          "Chỉ thị Hòa để tiến.",
          "Chỉ thị Toàn quốc kháng chiến.",
          "Chỉ thị Kháng chiến toàn dân."
        ],
        "answer": 1,
        "explanation": "Ngày 9/3/1946, Ban Thường vụ Trung ương Đảng ban hành Chỉ thị Hòa để tiến."
      },
      {
        "id": "party-history-233",
        "sourceNumber": 231,
        "prompt": "“Chỉ thị Toàn dân kháng chiến” của Ban Thường vụ Trung ương Đảng được ban hành ngày, tháng, năm nào?",
        "options": [
          "19/12/1945.",
          "12/12/1946.",
          "19/12/1946.",
          "22/12/1946."
        ],
        "answer": 1,
        "explanation": "Ngày 12/12/1946, Ban Thường vụ Trung ương Đảng ban hành Chỉ thị Toàn dân kháng chiến do Tổng Bí thư Trường Chinh soạn thảo, nêu rõ mục đích, tính chất và phương châm kháng chiến."
      },
      {
        "id": "party-history-234",
        "sourceNumber": 232,
        "prompt": "Hội nghị nào của Ban chấp hành Trung ương Đảng (khoá II) đã thông qua Nghị quyết Về Đường lối Cách mạng miền Nam?",
        "options": [
          "Hội nghị lần thứ 15.",
          "Hội nghị lần thứ 16.",
          "Hội nghị lần thứ 17.",
          "Hội nghị lần thứ 18."
        ],
        "answer": 0,
        "explanation": "Hội nghị Trung ương 15 khóa II (1/1959) thông qua Nghị quyết về đường lối cách mạng miền Nam, khẳng định con đường phát triển cơ bản là khởi nghĩa giành chính quyền về tay nhân dân."
      },
      {
        "id": "party-history-235",
        "sourceNumber": 233,
        "prompt": "Để đối phó với cuộc tấn công của thực dân Pháp lên căn cứ địa Việt Bắc, ngày 15 tháng 10 năm 1947, Ban thường vụ Trung ương Đảng đã đề ra?",
        "options": [
          "Chỉ thị kháng chiến, kiến quốc.",
          "Chỉ thị “Phá tan cuộc tấn công mùa Đông của giặc Pháp”.",
          "Chủ trương tiến công quân Pháp ở vùng sau lưng chúng.",
          "Lời kêu gọi đánh tan cuộc tấn công lên Việt Bắc của thực dân Pháp."
        ],
        "answer": 1,
        "explanation": "Ban Thường vụ Trung ương Đảng ban hành Chỉ thị này vào ngày 15/10/1947."
      },
      {
        "id": "party-history-236",
        "sourceNumber": 234,
        "prompt": "Để thúc đẩy cuộc kháng chiến tiến lên, theo sáng kiến của Chủ tịch Hồ Chí Minh, ngày 27 tháng 3 năm 1948, Ban Thường vụ Trung ương Đảng đã ra Chỉ thị nào?",
        "options": [
          "Chống lại âm mưu thâm độc dùng người Việt đánh người Việt.",
          "Phát động phong trào thi đua ái quốc.",
          "Tiến hành chiến tranh du kích trên cả nước.",
          "Cả ba phương án trên."
        ],
        "answer": 1,
        "explanation": "Ngày 27/3/1948, Ban Thường vụ Trung ương Đảng ra Chỉ thị phát động phong trào thi đua ái quốc."
      },
      {
        "id": "party-history-237",
        "sourceNumber": 235,
        "prompt": "Tính chất xã hội Việt Nam được nêu trong Chính cương của Đảng Lao Động Việt Nam (2/1951) là gì?",
        "options": [
          "Dân chủ nhân dân, một phần thuộc địa và nửa phong kiến.",
          "Dân chủ và dân tộc.",
          "Thuộc địa nửa phong kiến.",
          "Dân tộc và dân chủ mới."
        ],
        "answer": 0,
        "explanation": "Chính cương Đảng Lao động Việt Nam (2/1951) xác định xã hội Việt Nam có ba tính chất trên."
      },
      {
        "id": "party-history-238",
        "sourceNumber": 236,
        "prompt": "Đường lối tiến hành đồng thời hai chiến lược cách mạng: Cách mạng xã hội chủ nghĩa ở miền Bắc và cách mạng dân tộc dân chủ nhân dân ở miền Nam được xác định tại đại hội nào?",
        "options": [
          "Đại hội I, 1935.",
          "Đại hội II, 1951.",
          "Đại hội III, 1960.",
          "Đại hội IV, 1976."
        ],
        "answer": 2,
        "explanation": "Đại hội đại biểu toàn quốc lần thứ III của Đảng (9/1960) hoàn chỉnh đường lối chiến lược chung: tiến hành đồng thời hai chiến lược cách mạng ở hai miền Nam – Bắc nhằm mục tiêu chung là hòa bình, thống nhất Tổ quốc."
      },
      {
        "id": "party-history-239",
        "sourceNumber": 237,
        "prompt": "Ban Thường vụ Trung ương Đảng khóa I đã ra “Chỉ thị phát động phong trào thi đua ái quốc” vào thời gian nào?",
        "options": [
          "27/3/1946.",
          "23/7/1946.",
          "27/3/1948.",
          "23/7/1948."
        ],
        "answer": 2,
        "explanation": "Chỉ thị phát động phong trào thi đua ái quốc được ban hành ngày 27/3/1948."
      },
      {
        "id": "party-history-240",
        "sourceNumber": 238,
        "prompt": "Trong lịch sử báo chí Cách mạng Việt Nam, Báo Việt Nam Độc lập là cơ quan ngôn luận của tổ chức nào?",
        "options": [
          "Mặt trận dân chủ Đông Dương.",
          "Mặt trận dân tộc thống nhất phản đế Đông Dương.",
          "Mặt trận Việt Minh.",
          "Mặt trận Liên Việt."
        ],
        "answer": 2,
        "explanation": "Báo Việt Nam Độc lập do lãnh tụ Nguyễn Ái Quốc sáng lập ngày 1/8/1941 tại Cao Bằng, là cơ quan tuyên truyền của Mặt trận Việt Minh tỉnh Cao Bằng (sau là của Việt Minh)."
      },
      {
        "id": "party-history-241",
        "sourceNumber": 239,
        "prompt": "Đế quốc Mỹ đã đưa quân viễn chinh trực tiếp tham chiến ở miền Nam Việt Nam vào năm nào?",
        "options": [
          "1963.",
          "1964.",
          "1965.",
          "1966."
        ],
        "answer": 2,
        "explanation": "Tháng 3/1965, đế quốc Mỹ ồ ạt đưa quân viễn chinh Mỹ và quân chư hầu vào trực tiếp tham chiến ở miền Nam (đổ bộ vào Đà Nẵng), chuyển sang chiến lược “Chiến tranh cục bộ”."
      },
      {
        "id": "party-history-242",
        "sourceNumber": 240,
        "prompt": "Hội nghị nào của Đảng đã quyết định mở cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968?",
        "options": [
          "Hội nghị Ban Chấp hành Trung ương Đảng lần thứ 13, Khoá III (01/1967).",
          "Hội nghị Bộ Chính trị (5/1967).",
          "Hội nghị Bộ Chính trị (12/1967).",
          "Hội nghị Ban Chấp hành Trung ương Đảng lần thứ 14, Khóa III (01/1968)."
        ],
        "answer": 2,
        "explanation": "Tháng 12/1967, Bộ Chính trị họp ra Nghị quyết lịch sử quyết định chuyển cuộc chiến tranh cách mạng miền Nam sang thời kỳ mới: mở cuộc Tổng tiến công và nổi dậy Tết Mậu Thân 1968 (sau đó Hội nghị TƯ 14 tháng 1/1968 thông qua)."
      },
      {
        "id": "party-history-243",
        "sourceNumber": 241,
        "prompt": "Hội nghị nào của Đảng ra quyết định lịch sử: Giải phóng hoàn toàn miền Nam?",
        "options": [
          "Hội nghị Trung ương Đảng lần thứ 21, Khoá III (7/1973).",
          "Hội nghị Bộ Chính trị (10/1974).",
          "Hội nghị Trung ương Đảng lần thứ 23, Khoá III (12/1974).",
          "Hội nghị Bộ Chính trị (01/1975)."
        ],
        "answer": 3,
        "explanation": "Hội nghị Bộ Chính trị mở rộng (từ 18/12/1974 đến 8/1/1975) hạ quyết tâm chiến lược giải phóng hoàn toàn miền Nam trong hai năm 1975– 1976, và nếu thời cơ đến thì giải phóng ngay trong năm 1975."
      },
      {
        "id": "party-history-244",
        "sourceNumber": 242,
        "prompt": "Đại hội đại biểu toàn quốc lần thứ II của Đảng đã thông qua một văn kiện mang tính chất cương lĩnh. Đó là:",
        "options": [
          "Cương lĩnh Cách mạng Việt Nam.",
          "Chính Cương của Đảng Lao động Việt Nam.",
          "Luận cương về Cách mạng Việt Nam.",
          "Cương lĩnh của Đảng Lao động Việt Nam."
        ],
        "answer": 1,
        "explanation": "Văn kiện mang tính chất cương lĩnh thông qua tại Đại hội II (2/1951) là Chính cương của Đảng Lao động Việt Nam."
      },
      {
        "id": "party-history-245",
        "sourceNumber": 243,
        "prompt": "Hội nghị lần thứ 11 của Ban Chấp hành Quốc tế Cộng sản đã quyết định công nhận Đảng ta là một chi bộ độc lập thuộc Quốc tế Cộng sản vào thời gian nào?",
        "options": [
          "10/4/1930.",
          "11/11/1930.",
          "10/11/1931.",
          "11/4/1931."
        ],
        "answer": 3,
        "explanation": "Ngày 11/4/1931, Hội nghị toàn thể lần thứ 11 Ban Chấp hành Quốc tế Cộng sản ra Nghị quyết công nhận Đảng Cộng sản Đông Dương là một chi bộ độc lập trực thuộc Quốc tế Cộng sản."
      },
      {
        "id": "party-history-246",
        "sourceNumber": 244,
        "prompt": "Ban Chấp hành lãnh đạo của Đảng ở nước ngoài (Ban Chỉ huy Hái ngoại) được thành lập vào năm nào, Bí thư là ai?",
        "options": [
          "Năm 1933, Hà Huy Tập.",
          "Năm 1934, Lê Hồng Phong.",
          "Năm 1935, Nguyễn Văn Cừ.",
          "Năm 1936, Trường Chinh."
        ],
        "answer": 1,
        "explanation": "Trùng nội dung Câu 52 & 53] Ban Chỉ huy ở ngoài của Đảng thành lập ng 3/1934 tại Ma Cao do đồng chí Lê Hồng Phong làm Bí thư (người g đầu)."
      },
      {
        "id": "party-history-247",
        "sourceNumber": 245,
        "prompt": "Đại hội lần thứ nhất của Đảng ta họp ở đâu? Có bao nhiêu đại biểu tham dự?",
        "options": [
          "Hương Cảng, Trung Quốc; 10 đại biểu.",
          "Quảng Tây, Trung Quốc; 11 đại biểu.",
          "Quảng Đông, Trung Quốc; 12 đại biểu.",
          "Ma Cao, Trung Quốc, 13 đại biểu."
        ],
        "answer": 3,
        "explanation": "ại hội lần thứ I của Đảng diễn ra từ ngày 27 đến 31/3/1935 tại Ma Cao ung Quốc) với sự tham dự của 13 đại biểu thay mặt cho các đảng bộ ng nước và tổ chức Đảng ở nước ngoài."
      },
      {
        "id": "party-history-248",
        "sourceNumber": 246,
        "prompt": "Hội nghị Trung ương lần thứ 6, Khóa I của Đảng diễn ra ở đâu? Vào thời gian nào?",
        "options": [
          "Tháng 10 năm 1939, Tuyên Quang.",
          "Tháng 11 năm 1939, Bà Điểm (Hóc Môn, Gia Định).",
          "Tháng 11 năm 1940, Đình Bảng (Từ Sơn, Bắc Ninh).",
          "Tháng 5 năm 1941, Pắc Bó (Hà Quảng, Cao Bằng)."
        ],
        "answer": 1,
        "explanation": "Trùng nội dung Câu 67] Hội nghị Trung ương 6 họp từ ngày 6 đến 1/1939 tại Bà Điểm (Hóc Môn, Gia Định)."
      },
      {
        "id": "party-history-249",
        "sourceNumber": 247,
        "prompt": "Hội nghị Trung ương lần thứ 8 của Đảng họp vào thời gian nào? Ở đâu?",
        "options": [
          "Tháng 5 năm 1940; Định Hóa, Thái Nguyên.",
          "Tháng 11 năm 1949; Bà Điểm, Hóc Môn, Gia Định.",
          "Tháng 11 năm 1941; Đình Bảng, Từ Sơn, Bắc Ninh.",
          "Tháng 5 năm 1941; Pắc Bó, Hà Quảng, Cao Bằng."
        ],
        "answer": 3,
        "explanation": "rùng nội dung Câu 78] Hội nghị Trung ương 8 họp từ 10 đến 5/1941 tại Pắc Bó (Hà Quảng, Cao Bằng)."
      },
      {
        "id": "party-history-250",
        "sourceNumber": 248,
        "prompt": "Đại hội IV của Đảng (12/1976) đã đề ra đường lối gì?",
        "options": [
          "Đường lối cách mạng XHCN ở nước ta.",
          "Đường lối chung cách mạng XHCN ở nước ta.",
          "Đường lối công nghiệp hóa XHCN ở nước ta.",
          "Đường lối công nghiệp hóa, hiện đại hóa ở nước ta."
        ],
        "answer": 1,
        "explanation": "i hội đại biểu toàn quốc lần thứ IV của Đảng (12/1976) đã đề ra ng lối chung của cách mạng xã hội chủ nghĩa và đường lối xây dựng h tế XHCN trong cả nước."
      }
    ]
  },
  {
    "id": "lich-su-dang-bai-06",
    "title": "Lịch sử Đảng — Bài 6: Câu 251–265",
    "subject": "Lịch sử Đảng Cộng sản Việt Nam",
    "topic": "Lịch sử Đảng Cộng sản Việt Nam",
    "description": "Phần 6/6 · 15 câu theo thứ tự trong tài liệu được cung cấp.",
    "duration": 15,
    "level": "Trung bình",
    "accent": "green",
    "questions": [
      {
        "id": "party-history-251",
        "sourceNumber": 249,
        "prompt": "Đại hội IV xác định điều kiện nào quyết định trước tiên sự toàn thắng của chủ nghĩa xã hội ở nước ta?",
        "options": [
          "Nắm vững chuyên chính vô sản, phát huy quyền làm chủ tập thể của nhân dân lao động.",
          "Nền sản xuất lớn xã hội chủ nghĩa.",
          "Nền văn hóa mới xã hội chủ nghĩa.",
          "Con gười mới xã hội chủ nghĩa."
        ],
        "answer": 0,
        "explanation": "ng lối chung Đại hội IV xác định điều kiện quyết định trước tiên là: m vững chuyên chính vô sản, phát huy quyền làm chủ tập thể của n dân lao động”, tiến hành đồng thời ba cuộc cách mạng."
      },
      {
        "id": "party-history-252",
        "sourceNumber": 250,
        "prompt": "Tư tưởng nổi bật của Nghị quyết Trung ương 6 khóa IV (8/1979) là gì?",
        "options": [
          "Làm cho sản xuất bung ra.",
          "Cải tiến công tác phân phối lưu thông.",
          "Khoán sản phẩm đến nhóm và người lao động trong HTX nông nghiệp.",
          "Quyền chủ động sản xuất kinh doanh của các xí nghiệp quốc doanh."
        ],
        "answer": 0,
        "explanation": "ội nghị Trung ương 6 khóa IV (8/1979) được coi là bước đột phá đầu n về đổi mới kinh tế với tư tưởng nổi bật là khắc phục khuyết điểm ng quản lý kinh tế, cải tạo XHCN để “làm cho sản xuất bung ra”."
      },
      {
        "id": "party-history-253",
        "sourceNumber": 251,
        "prompt": "Chỉ thị 100 của Ban Bí thư (13/1/1981) quyết định vấn đề gì?",
        "options": [
          "Làm cho sản xuất bung ra.",
          "Cải tiến công tác phân phối lưu thông.",
          "Khoán sản phẩm đến nhóm và người lao động trong HTX nông nghiệp.",
          "Quyền chủ động sản xuất kinh doanh của các xí nghiệp quốc doanh."
        ],
        "answer": 2,
        "explanation": "13/1/1981, Ban Bí thư ban hành Chỉ thị số 100-CT/TW về cải tiến tác khoán, mở rộng “khoán sản phẩm đến nhóm và người lao động” ng hợp tác xã nông nghiệp (thường gọi là Khoán 100)."
      },
      {
        "id": "party-history-254",
        "sourceNumber": 252,
        "prompt": "Đại hội V xác định mặt trận hàng đầu của nền kinh tế nước ta trong chặng đường đầu tiên thời kỳ quá độ là gì?",
        "options": [
          "Công nghiệp.",
          "Công nghiệp nặng.",
          "Thủ công nghiệp.",
          "Nông nghiệp."
        ],
        "answer": 3,
        "explanation": "ại hội V của Đảng (3/1982) xác định: trong chặng đường đầu tiên của i kỳ quá độ phải lấy nông nghiệp là mặt trận hàng đầu, ra sức phát ển sản xuất hàng tiêu dùng."
      },
      {
        "id": "party-history-255",
        "sourceNumber": 31,
        "prompt": "Hội nghị nào của BCHTƯ khóa V đánh dấu bước đột phá xóa bỏ cơ chế quản lý quan liêu bao cấp ở nước ta?",
        "options": [
          "Hội nghị Trung ương 6 khóa V (7/1984).",
          "Hội nghị Trung ương 7 khóa V (12/1984).",
          "Hội nghị Trung ương 8 khóa V (6/1985).",
          "Hội nghị Trung ương 9 khóa V (12/1985)."
        ],
        "answer": 2,
        "explanation": "Câu đánh số 31 lặp sau câu 252] Hội nghị Trung ương 8 khóa V 1985) được coi là bước đột phá thứ hai, quyết định dứt khoát xóa bỏ chế tập trung quan liêu hành chính bao cấp, chuyển hẳn sang hạch n kinh doanh XHCN (giá – lương – tiền)."
      },
      {
        "id": "party-history-256",
        "sourceNumber": 253,
        "prompt": "Đại hội VI xác định nhiệm vụ chủ yếu của chặng đường đầu tiên của thời kỳ quá độ lên chủ nghĩa xã hội ở nước ta là gì?",
        "options": [
          "Xây dựng những tiền đề cần thiết cho công nghiệp hóa xã hội chủ nghĩa.",
          "Công nghiệp hóa xã hội chủ nghĩa.",
          "Phát triển công nghiệp nặng.",
          "Phát triển nền nông nghiệp sản xuất lớn xã hội chủ nghĩa."
        ],
        "answer": 0,
        "explanation": "ại hội VI (12/1986) xác định nhiệm vụ bao trùm, mục tiêu tổng quát ng những năm còn lại của chặng đường đầu tiên là ổn định mọi mặt h hình kinh tế – xã hội, tiếp tục xây dựng những tiền đề cần thiết cho c đẩy mạnh công nghiệp hóa XHCN ở chặng đường tiếp theo."
      },
      {
        "id": "party-history-257",
        "sourceNumber": 254,
        "prompt": "Thực chất của quan điểm: Đổi mới phải có hình thức, bước đi và cách làm phù hợp do Đại hội VI xác định là gì?",
        "options": [
          "Đổi mới trên các lĩnh vực như nhau.",
          "Tập trung sức làm tốt đổi mới kinh tế.",
          "Tập trung sức đổi mới chính trị.",
          "Giải quyết đúng đắn mối quan hệ đổi mới trên các lĩnh vực."
        ],
        "answer": 3,
        "explanation": "ổi mới phải toàn diện và đồng bộ nhưng có trọng tâm, trọng điểm, có c đi, hình thức và cách làm phù hợp; giải quyết đúng đắn mối quan hệ a đổi mới kinh tế và đổi mới chính trị."
      },
      {
        "id": "party-history-258",
        "sourceNumber": 255,
        "prompt": "Đại hội VI xác định lĩnh vực nào là trọng tâm trong quá trình đổi mới?",
        "options": [
          "Chính trị.",
          "Kinh tế.",
          "Văn hóa.",
          "Quốc phòng, an ninh."
        ],
        "answer": 1,
        "explanation": "ại hội VI xác định: đổi mới toàn diện trên mọi lĩnh vực nhưng phải lấy mới kinh tế làm trọng tâm, từng bước đổi mới tổ chức và phương c hoạt động của hệ thống chính trị."
      },
      {
        "id": "party-history-259",
        "sourceNumber": 256,
        "prompt": "Nội dung chủ trương đổi mới kinh tế của Đại hội VI bao gồm những vấn đề gì?",
        "options": [
          "Đổi mới cơ cấu kinh tế.",
          "Đổi mới trong cải tạo và xây dựng QHSX.",
          "Đổi mới cơ chế quản lý kinh tế",
          "Cả 3 phương án trên"
        ],
        "answer": 3,
        "explanation": "Nội dung đổi mới kinh tế của Đại hội VI bao gồm: đổi mới cơ cấu kinh tế (thực hiện 3 chương trình kinh tế lớn), phát triển kinh tế hàng hóa nhiều thành phần (đổi mới cải tạo và xây dựng quan hệ sản xuất) và xóa bỏ cơ chế tập trung quan liêu bao cấp."
      },
      {
        "id": "party-history-260",
        "sourceNumber": 257,
        "prompt": "Đại hội nào, lần đầu tiên Đảng ta quyết định lấy chủ nghĩa Mác- Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng của mình?",
        "options": [
          "Đại hội lần thứ VI.",
          "Đại hội lần thứ VII.",
          "Đại hội lần thứ VIII.",
          "Đại hội lần thứ IX."
        ],
        "answer": 1,
        "explanation": "Tại Đại hội đại biểu toàn quốc lần thứ VII (6/1991), lần đầu tiên Đảng ta khẳng định: “Đảng lấy chủ nghĩa Mác – Lênin và tư tưởng Hồ Chí Minh làm nền tảng tư tưởng, kim chỉ nam cho hành động”."
      },
      {
        "id": "party-history-261",
        "sourceNumber": 258,
        "prompt": "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội được thông qua ở Đại hội mấy của Đảng, Đại hội nào bổ sung phát triển?",
        "options": [
          "Thông qua ở Đại hội VI, bổ sung, phát triển ở Đại hội VII.",
          "Thông qua ở Đại hội VII, bổ sung, phát triển ở Đại hội VIII.",
          "Thông qua ở Đại hội VIII, bổ sung, phát triển ở Đại hội X.",
          "Thông qua ở Đại hội VII, bổ sung, phát triển ở Đại hội XI."
        ],
        "answer": 3,
        "explanation": "Cương lĩnh xây dựng đất nước trong thời kỳ quá độ lên chủ nghĩa xã hội được thông qua tại Đại hội VII (năm 1991) và được bổ sung, phát triển tại Đại hội XI (năm 2011)."
      },
      {
        "id": "party-history-262",
        "sourceNumber": 259,
        "prompt": "Lần đầu tiên Đảng ta xác định“tư tưởng chỉ đạo” công tác đối ngoại tại Hội nghị lần thứ mấy BCHTW khoá VII ?",
        "options": [
          "Hội nghị lần thứ ba BCHTW khóa VII (6/1992).",
          "Hội nghị lần thứ bốn BCHTW khóa VII (1/1993).",
          "Hội nghị lần thứ năm BCHTW khóa VII (7/1993).",
          "Hội nghị lần thứ sáu BCHTW khóa VII (12/1993)."
        ],
        "answer": 0,
        "explanation": "Hội nghị Trung ương 3 khóa VII (6/1992) lần đầu tiên xác định tư tưởng chỉ đạo công tác đối ngoại: giữ vững nguyên tắc vì độc lập, thống nhất và CNXH đồng thời sáng tạo, linh hoạt phù hợp vị trí, điều kiện của Việt Nam."
      },
      {
        "id": "party-history-263",
        "sourceNumber": 260,
        "prompt": "Đảng ta đưa ra khái niệm công nghiệp hóa, hiện đại hóa ở hội nghị trung ương nào?",
        "options": [
          "Hội nghị Trung ương bảy khóa VII.",
          "Hội nghị Trung ương tám khóa VII.",
          "Hội nghị Trung ương chín khóa VII.",
          "Hội nghị Trung ương mười khóa VII."
        ],
        "answer": 0,
        "explanation": "Hội nghị Trung ương 7 khóa VII (7/1994) lần đầu tiên đưa ra khái niệm gắn kết chặt chẽ “công nghiệp hóa, hiện đại hóa” và xác định con đường công nghiệp hóa, hiện đại hóa ở nước ta."
      },
      {
        "id": "party-history-264",
        "sourceNumber": 261,
        "prompt": "Quan điểm: Cùng với giáo dục - đào tạo, khoa học và công nghệ là quốc sách hàng đầu, do HNTW nào Khoá VIII của Đảng xác định?",
        "options": [
          "HNTW 2 khoá VIII (12/1996).",
          "HNTW 3 khoá VIII (6/1997).",
          "HNTW 4 khoá VIII (12/1997).",
          "HNTW 5 khoá VIII (7/1998)."
        ],
        "answer": 0,
        "explanation": "Hội nghị Trung ương 2 khóa VIII (12/1996) ban hành hai nghị quyết chuyên đề quan trọng, khẳng định cùng với giáo dục – đào tạo, khoa học và công nghệ là quốc sách hàng đầu, là động lực phát triển kinh tế – xã hội."
      },
      {
        "id": "party-history-265",
        "sourceNumber": 262,
        "prompt": "Đại hội lần thứ mấy của Đảng chủ trương sự nghiệp công nghiệp hóa, hiện đại hóa ở nước ta phải gắn với phát triển kinh tế tri thức?",
        "options": [
          "Đại hội lần thứ VIII.",
          "Đại hội lần thứ IX.",
          "Đại hội lần thứ X.",
          "Đại hội lần thứ XI"
        ],
        "answer": 1,
        "explanation": "Đại hội đại biểu toàn quốc lần thứ IX của Đảng (4/2001) chủ trương đẩy mạnh công nghiệp hóa, hiện đại hóa đất nước gắn với từng bước phát triển kinh tế tri thức."
      }
    ]
  }
];
