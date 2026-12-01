/* Bài 5 — chép từ PDF (trang 52–57). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', T = 'từ chỉ thời gian', G = 'mẫu giao tiếp', P = 'tên riêng', DAY = 'ngày trong tháng';
  LESSONS.push({
    n: 5,
    title: 'Tàu này có đi Koshien không ạ?',
    topic: 'Ngày nghỉ quốc gia',
    vocab: [
      V('いきます', '行きます', 'đi', D), V('きます', '来ます', 'đến', D), V('かえります', '帰ります', 'về', D),
      V('がっこう', '学校', 'trường học', N), V('スーパー', '', 'siêu thị', N), V('えき', '駅', 'ga, nhà ga', N),
      V('ひこうき', '飛行機', 'máy bay', N), V('ふね', '船', 'thuyền, tàu thủy', N), V('でんしゃ', '電車', 'tàu điện', N),
      V('ちかてつ', '地下鉄', 'tàu điện ngầm', N), V('しんかんせん', '新幹線', 'tàu Shinkansen (tàu điện siêu tốc của Nhật)', N),
      V('バス', '', 'xe buýt', N), V('タクシー', '', 'tắc-xi', N), V('じてんしゃ', '自転車', 'xe đạp', N),
      V('あるいて', '歩いて', 'đi bộ', 'trạng từ'),
      V('ひと', '人', 'người', N), V('ともだち', '友達', 'bạn, bạn bè', N), V('かれ', '彼', 'anh ấy, bạn trai', N),
      V('かのじょ', '彼女', 'chị ấy, bạn gái', N), V('かぞく', '家族', 'gia đình', N), V('ひとりで', '一人で', 'một mình', 'trạng từ'),
      V('せんしゅう', '先週', 'tuần trước', T), V('こんしゅう', '今週', 'tuần này', T), V('らいしゅう', '来週', 'tuần sau', T),
      V('せんげつ', '先月', 'tháng trước', T), V('こんげつ', '今月', 'tháng này', T), V('らいげつ', '来月', 'tháng sau', T),
      V('きょねん', '去年', 'năm ngoái', T), V('ことし', '', 'năm nay', T), V('らいねん', '来年', 'sang năm', T),
      V('―がつ', '―月', 'tháng ―', 'hậu tố'), V('なんがつ', '何月', 'tháng mấy', 'nghi vấn từ'),
      V('ついたち', '1日', 'ngày mồng 1', DAY), V('ふつか', '2日', 'ngày mồng 2, 2 ngày', DAY), V('みっか', '3日', 'ngày mồng 3, 3 ngày', DAY),
      V('よっか', '4日', 'ngày mồng 4, 4 ngày', DAY), V('いつか', '5日', 'ngày mồng 5, 5 ngày', DAY), V('むいか', '6日', 'ngày mồng 6, 6 ngày', DAY),
      V('なのか', '7日', 'ngày mồng 7, 7 ngày', DAY), V('ようか', '8日', 'ngày mồng 8, 8 ngày', DAY), V('ここのか', '9日', 'ngày mồng 9, 9 ngày', DAY),
      V('とおか', '10日', 'ngày mồng 10, 10 ngày', DAY), V('じゅうよっか', '14日', 'ngày 14, 14 ngày', DAY), V('はつか', '20日', 'ngày 20, 20 ngày', DAY),
      V('にじゅうよっか', '24日', 'ngày 24, 24 ngày', DAY), V('―にち', '―日', 'ngày ―, ― ngày', 'hậu tố'), V('なんにち', '何日', 'ngày mấy, mấy ngày, bao nhiêu ngày', 'nghi vấn từ'),
      V('いつ', '', 'bao giờ, khi nào', 'nghi vấn từ'), V('たんじょうび', '誕生日', 'sinh nhật', N),
      V('ふつう', '普通', 'tàu thường (dừng cả ở các ga lẻ)', N), V('きゅうこう', '急行', 'tàu tốc hành', N), V('とっきゅう', '特急', 'tàu tốc hành đặc biệt', N),
      V('つぎの', '次の', 'tiếp theo', 'liên thể từ'),
      V('どう いたしまして。', '', 'Không có gì.', G), V('―ばんせん', '―番線', 'sân ga số ―', 'hậu tố'),
      V('はかた', '博多', 'tên một khu phố ở Kyushu', P), V('ふしみ', '伏見', 'tên một khu phố ở Kyoto', P),
      V('こうしえん', '甲子園', 'tên một khu phố ở gần Osaka', P), V('おおさかじょう', '大阪城', 'Lâu đài Osaka, một lâu đài nổi tiếng ở Osaka', P)
    ],
    patterns: [
      { id: '5-1', formula: 'N(địa điểm) へ いきます／きます／かえります', vi: 'Đi / đến / về (địa điểm)',
        explain: 'Khi động từ chỉ sự di chuyển, trợ từ 「へ」 được dùng sau danh từ chỉ phương hướng hoặc địa điểm. Trợ từ 「へ」 phát âm là 「え」.',
        examples: [{ jp: 'きょうとへ いきます。', vi: 'Tôi đi Kyoto.' }, { jp: 'にほんへ きました。', vi: 'Tôi đã đến Nhật Bản.' }, { jp: 'うちへ かえります。', vi: 'Tôi về nhà.' }] },
      { id: '5-2', formula: 'どこ[へ]も いきません／いきませんでした', vi: 'Không đi đâu cả',
        explain: 'Khi muốn phủ định hoàn toàn đối tượng (hoặc phạm vi) của từ nghi vấn thì dùng trợ từ 「も」. Trong mẫu câu này thì động từ ở dạng phủ định.',
        examples: [{ jp: 'どこも いきません。', vi: 'Tôi không đi đâu cả.' }, { jp: 'なにも たべません。', vi: 'Tôi không ăn gì cả.' }, { jp: 'だれも いません。', vi: 'Không có ai cả.' }] },
      { id: '5-3', formula: 'N(phương tiện giao thông) で いきます／きます／かえります', vi: 'Đi bằng (phương tiện)',
        explain: 'Trợ từ 「で」 biểu thị phương tiện hay cách thức tiến hành một việc gì đó. Dùng sau danh từ chỉ phương tiện giao thông và kèm với động từ di chuyển. Trường hợp đi bộ thì dùng 「あるいて」 mà không kèm trợ từ 「で」.',
        examples: [{ jp: 'でんしゃで いきます。', vi: 'Tôi đi bằng tàu điện.' }, { jp: 'タクシーで きました。', vi: 'Tôi đã đến bằng tắc-xi.' }, { jp: 'えきから あるいて かえりました。', vi: 'Tôi đã đi bộ từ ga về nhà.' }] },
      { id: '5-4', formula: 'N(người/động vật) と Động từ', vi: 'Cùng với (ai) làm gì',
        explain: 'Dùng trợ từ 「と」 để biểu thị một đối tượng nào đó (người hoặc động vật) cùng thực hiện hành động. Khi thực hiện hành động một mình thì dùng 「ひとりで」, không dùng 「と」.',
        examples: [{ jp: 'かぞくと にほんへ きました。', vi: 'Tôi đã đến Nhật Bản cùng với gia đình.' }, { jp: 'ひとりで とうきょうへ いきます。', vi: 'Tôi đi Tokyo một mình.' }] },
      { id: '5-5', formula: 'いつ', vi: 'Khi nào / bao giờ',
        explain: 'Khi muốn hỏi thời điểm thực hiện một hành động thì ngoài các nghi vấn từ 「なんじ」「なんようび」「なんがつなんにち」 còn có thể dùng 「いつ」 (khi nào). Đối với 「いつ」 thì không dùng trợ từ 「に」 ở sau.',
        examples: [{ jp: 'いつ にほんへ きましたか。', vi: 'Bạn đến Nhật bao giờ?' }, { jp: '3がつ25にちに きました。', vi: 'Tôi đến Nhật vào ngày 25 tháng 3.' }, { jp: 'いつ ひろしまへ いきますか。', vi: 'Bao giờ bạn sẽ đi Hiroshima?' }, { jp: 'らいしゅう いきます。', vi: 'Tuần sau tôi sẽ đi.' }] },
      { id: '5-6', formula: 'Câu よ', vi: 'Đấy / đó (nhấn mạnh thông tin)',
        explain: 'Từ 「よ」 được đặt ở cuối câu để nhấn mạnh một thông tin nào đó mà người nghe chưa biết, hoặc để nhấn mạnh ý kiến hoặc sự phán đoán của người nói đối với người nghe.',
        examples: [{ jp: 'この でんしゃは こうしえんへ いきますか。', vi: 'Tàu điện này có đi đến Koshien không?' }, { jp: 'いいえ、いきません。つぎの ふつうですよ。', vi: 'Không, không đi. Chuyến tàu thường tiếp theo mới đi cơ.' }, { jp: 'むりな ダイエットは からだに よくないですよ。', vi: 'Chế độ giảm cân không hợp lý sẽ có hại cho sức khỏe đấy.' }] }
    ],
    models: [
      { jp: 'きょうとへ いきます。', vi: 'Tôi đi Kyoto.' },
      { jp: 'タクシーで うちへ かえります。', vi: 'Tôi về nhà bằng tắc-xi.' },
      { jp: 'かぞくと にほんへ きました。', vi: 'Tôi đến Nhật cùng với gia đình.' }
    ],
    examples: [
      { jp: 'あした どこへ いきますか。\n…ならへ いきます。', vi: 'Ngày mai anh/chị đi đâu?\n…Tôi đi Nara.' },
      { jp: 'にちようびは どこへ いきましたか。\n…どこも いきませんでした。', vi: 'Chủ nhật anh/chị đã đi đâu?\n…Tôi không đi đâu cả.' },
      { jp: 'とうきょうへ なにで いきますか。\n…しんかんせんで いきます。', vi: 'Anh/Chị đi Tokyo bằng phương tiện gì?\n…Tôi đi bằng Shinkansen.' },
      { jp: 'だれと とうきょうへ いきますか。\n…やまださんと いきます。', vi: 'Anh/Chị đi Tokyo cùng với ai?\n…Tôi đi cùng với ông/bà Yamada.' },
      { jp: 'いつ にほんへ きましたか。\n…3がつ25にちに きました。', vi: 'Anh/Chị đến Nhật bao giờ?\n…Tôi đến vào ngày 25 tháng 3.' },
      { jp: 'たんじょうびは いつですか。\n…6がつ13にちです。', vi: 'Sinh nhật của anh/chị là ngày nào?\n…Ngày 13 tháng 6.' }
    ],
    dialogue: {
      title: 'Tàu này có đi Koshien không ạ?',
      lines: [
        { who: 'Santos', jp: 'すみません。こうしえんまで いくらですか。', vi: 'Xin lỗi, vé đi Koshien là bao nhiêu ạ?' },
        { who: 'Chị phụ nữ', jp: '350えんです。', vi: 'Là 350 yên.' },
        { who: 'Santos', jp: '350えんですね。どうも ありがとう ございました。', vi: '350 yên ạ. Cám ơn chị.' },
        { who: 'Chị phụ nữ', jp: 'どう いたしまして。', vi: 'Không có gì.' },
        { who: 'Santos', jp: 'すみません。こうしえんは なんばんせんですか。', vi: 'Xin lỗi, tàu đi Koshien là sân ga số mấy ạ?' },
        { who: 'Nhân viên ga', jp: '5ばんせんです。', vi: 'Sân ga số 5 ạ.' },
        { who: 'Santos', jp: 'どうも ありがとう ございました。', vi: 'Xin cám ơn.' },
        { who: 'Santos', jp: 'あのう、この でんしゃは こうしえんへ いきますか。', vi: 'Xin hỏi, tàu này có đi Koshien không ạ?' },
        { who: 'Anh đàn ông', jp: 'いいえ、つぎの ふつうですよ。', vi: 'Không, chuyến tàu thường tiếp theo mới đi cơ.' },
        { who: 'Santos', jp: 'あ、そうですか。どうも ありがとう ございました。', vi: 'Ồ thế à. Cám ơn anh.' }
      ]
    },
    reference: {
      title: 'Ngày nghỉ quốc gia (祝祭日)',
      text: '1/1: Ngày mồng 1 Tết (元日)\nThứ hai tuần thứ hai của tháng 1: Ngày Trưởng thành (成人の日)\n11/2: Ngày Quốc khánh (建国記念の日)\n20/3 hoặc 21/3: Ngày Xuân phân (春分の日)\n29/4: Ngày Kỷ niệm Thiên Hoàng Showa (昭和の日)\n3/5: Ngày Kỷ niệm Hiến pháp (憲法記念日)\n4/5: Ngày Màu xanh (みどりの日)\n5/5: Ngày Trẻ em (こどもの日)\nThứ hai tuần thứ ba của tháng 7: Ngày Biển (海の日)\nThứ hai tuần thứ ba của tháng 9: Ngày Kính lão (敬老の日)\n23/9: Ngày Thu phân (秋分の日)\nThứ hai tuần thứ hai của tháng 10: Ngày Thể thao (体育の日)\n3/11: Ngày Văn hóa (文化の日)\n23/11: Ngày Cảm tạ lao động (勤労感謝の日)\n23/12: Sinh nhật của Thiên hoàng (天皇誕生日)\n\nNếu một ngày nghỉ quốc gia rơi vào chủ nhật thì ngày thứ hai liền sau sẽ được nghỉ bù. Có một kỳ nghỉ liền từ ngày 29 tháng 4 đến mồng 5 tháng 5, gọi là 「ゴールデンウィーク」 (Tuần lễ vàng).'
    }
  });
})();
