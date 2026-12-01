/* Bài 11 — chép từ PDF (trang 88–93) + bộ câu hỏi tự soạn (quiz). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', C = 'đếm đồ vật / lượng từ', G = 'mẫu giao tiếp', F = 'gia đình';
  const Q = (prompt, answer, wrong, explain) => ({ type: 'choice', prompt, options: [answer, ...wrong], answer, explain });
  const counts = [['ひとつ', '1つ', 'một cái'], ['ふたつ', '2つ', 'hai cái'], ['みっつ', '3つ', 'ba cái'], ['よっつ', '4つ', 'bốn cái'], ['いつつ', '5つ', 'năm cái'],
    ['むっつ', '6つ', 'sáu cái'], ['ななつ', '7つ', 'bảy cái'], ['やっつ', '8つ', 'tám cái'], ['ここのつ', '9つ', 'chín cái'], ['とお', '10', 'mười cái']];
  LESSONS.push({
    n: 11,
    title: 'Cái này, cho tôi gửi bằng đường biển',
    topic: 'Thực đơn',
    vocab: [
      V('います', '', 'có [con] ([こどもが～])', D), V('います', '', 'ở [Nhật] ([にほんに～])', D), V('かかります', '', 'mất, tốn (thời gian, tiền bạc)', D), V('やすみます', '休みます', 'nghỉ [làm việc] ([かいしゃを～])', D),
      ...counts.map(c => V(c[0], c[1], c[2], C)),
      V('いくつ', '', 'mấy cái, bao nhiêu cái', 'nghi vấn từ'),
      V('ひとり', '1人', 'một người', C), V('ふたり', '2人', 'hai người', C), V('―にん', '―人', '― người', C),
      V('―だい', '―台', '― cái (dùng để đếm máy móc, xe cộ v.v.)', C), V('―まい', '―枚', '― tờ, tấm (dùng để đếm những vật mỏng như tờ giấy, con tem v.v.)', C), V('―かい', '―回', '― lần', C),
      V('りんご', '', 'táo', N), V('みかん', '', 'quýt', N), V('サンドイッチ', '', 'bánh san-uých', N), V('カレー[ライス]', '', 'món [cơm] ca-ri', N), V('アイスクリーム', '', 'kem', N),
      V('きって', '切手', 'tem', N), V('はがき', '', 'bưu thiếp', N), V('ふうとう', '封筒', 'phong bì', N), V('そくたつ', '速達', '(bưu phẩm) gửi nhanh', N), V('かきとめ', '書留', '(bưu phẩm) gửi bảo đảm', N),
      V('エアメール', '(航空便)', 'gửi bằng đường hàng không', N), V('ふなびん', '船便', 'gửi bằng đường biển', N),
      V('りょうしん', '両親', 'bố mẹ', F), V('きょうだい', '兄弟', 'anh chị em', F), V('あに', '兄', 'anh trai', F), V('おにいさん', 'お兄さん', 'anh trai (dùng cho người khác)', F),
      V('あね', '姉', 'chị gái', F), V('おねえさん', 'お姉さん', 'chị gái (dùng cho người khác)', F), V('おとうと', '弟', 'em trai', F), V('おとうとさん', '弟さん', 'em trai (dùng cho người khác)', F),
      V('いもうと', '妹', 'em gái', F), V('いもうとさん', '妹さん', 'em gái (dùng cho người khác)', F),
      V('がいこく', '外国', 'nước ngoài', N),
      V('―じかん', '―時間', '― tiếng', C), V('―しゅうかん', '―週間', '― tuần', C), V('―かげつ', '―か月', '― tháng', C), V('―ねん', '―年', '― năm', C),
      V('～ぐらい', '', 'khoảng ~', 'trợ từ'), V('どのくらい', '', 'bao lâu', 'nghi vấn từ'), V('ぜんぶで', '全部で', 'tổng cộng', 'trạng từ'), V('みんな', '', 'tất cả', 'trạng từ'), V('～だけ', '', 'chỉ ~', 'trợ từ'),
      V('いらっしゃいませ。', '', 'Xin mời vào. / Xin chào quý khách. (lời chào của người bán hàng đối với khách hàng)', G),
      V('いい[お]てんきですね。', 'いい[お]天気ですね。', 'Trời đẹp nhỉ.', G), V('おでかけですか。', 'お出かけですか。', 'Anh/Chị đi ra ngoài đấy à?', G),
      V('ちょっと ～まで。', '', 'Tôi đi ~ một chút.', G), V('いって いらっしゃい。', '行って いらっしゃい。', 'Anh/Chị đi nhé. (nguyên nghĩa: Anh/Chị đi rồi lại về nhé.)', G),
      V('いって まいります。', '行って まいります。', 'Tôi đi đây. (nguyên nghĩa: Tôi đi rồi sẽ về.)', G), V('それから', '', 'sau đó, tiếp nữa', 'liên từ'), V('オーストラリア', '', 'Úc', 'tên riêng')
    ],
    patterns: [
      { id: '11-1', formula: 'Cách đếm đồ vật và các hậu tố chỉ đơn vị', vi: 'ひとつ, ふたつ…とお; ―にん, ―だい, ―まい, ―かい',
        explain: 'Từ 1 đến 10 dùng cách đếm ひとつ, ふたつ……とお; từ 11 trở lên chỉ đếm số thôi. Hậu tố chỉ đơn vị đặt ngay sau số từ và thay đổi theo đối tượng: 「―人」 đếm người (một người là 「ひとり」, hai người là 「ふたり」, từ ba người là 「さんにん」…, bốn người là 「よにん」); 「―台」 đếm máy móc, xe cộ; 「―枚」 đếm vật mỏng, phẳng như giấy, áo sơ mi, đĩa CD; 「―回」 đếm số lần; 「―分」 phút; 「―時間」 tiếng; 「―日」 ngày; 「―週間」 tuần; 「―か月」 tháng; 「―年」 năm. Khi chữ số đi kèm hậu tố thì gọi là lượng từ, thường đặt trước động từ mà nó bổ nghĩa, trừ trường hợp lượng từ chỉ thời gian.',
        examples: [{ jp: 'りんごを 4つ かいました。', vi: 'Tôi (đã) mua 4 quả táo.' }, { jp: 'がいこくじんの がくせいが 2にん います。', vi: 'Có hai sinh viên người nước ngoài.' }, { jp: 'くにで 2かげつ にほんごを べんきょうしました。', vi: 'Tôi đã học tiếng Nhật 2 tháng ở trong nước.' }] },
      { id: '11-2', formula: 'Từ nghi vấn hỏi số lượng: いくつ／なんにん／なん＋hậu tố', vi: 'Bao nhiêu cái / mấy người',
        explain: 'Đối với vật khi đếm là 「ひとつ、ふたつ、……」 thì dùng 「いくつ」 để hỏi. Đối với những chữ số có hậu tố chỉ đơn vị đi kèm thì dùng 「なん」 để hỏi (なんにん, なんじかん, なんかい…).',
        examples: [{ jp: 'みかんを いくつ かいましたか。', vi: 'Anh/Chị đã mua mấy quả quýt?' }, { jp: 'やっつ かいました。', vi: 'Tôi đã mua 8 quả.' }, { jp: 'この かいしゃに がいこくじんが なんにん いますか。', vi: 'Ở công ty này có mấy người nước ngoài?' }, { jp: 'まいばん なんじかん にほんごを べんきょうしますか。', vi: 'Hàng tối anh/chị học tiếng Nhật mấy tiếng?' }] },
      { id: '11-3', formula: 'どのくらい／～ぐらい', vi: 'Bao lâu / khoảng ~',
        explain: 'Dùng 「どのくらい」 để hỏi về khoảng thời gian; có nhiều cách nói đơn vị của thời gian. 「ぐらい」 được thêm vào sau lượng từ để biểu thị nghĩa là "khoảng".',
        examples: [{ jp: 'どのくらい にほんごを べんきょうしましたか。', vi: 'Anh/Chị đã học tiếng Nhật được bao lâu?' }, { jp: 'おおさかから とうきょうまで どのくらい かかりますか。', vi: 'Từ Osaka đến Tokyo mất bao lâu?' }, { jp: 'しんかんせんで 2じかんはん かかります。', vi: 'Mất 2 tiếng rưỡi đi bằng tàu Shinkansen.' }, { jp: 'がっこうに せんせいが 30にんぐらい います。', vi: 'Ở trường học có khoảng 30 giáo viên.' }] },
      { id: '11-4', formula: 'Lượng từ (chỉ khoảng thời gian) に ―かい Động từ', vi: 'Trong ... làm ... lần',
        explain: 'Cách nói này dùng để biểu thị tần số khi làm một việc gì đó.',
        examples: [{ jp: '1か月に 2かい えいがを みます。', vi: 'Một tháng tôi xem phim 2 lần.' }, { jp: 'いっしゅうかんに なんかい テニスを しますか。', vi: 'Một tuần anh/chị chơi quần vợt mấy lần?' }] },
      { id: '11-5', formula: 'Lượng từ だけ／Danh từ だけ', vi: 'Chỉ ~ thôi',
        explain: '「だけ」 (chỉ, thôi) được đặt sau lượng từ hoặc danh từ để biểu thị ý nghĩa là "không nhiều hơn thế" hoặc "ngoài ra không có cái nào khác".',
        examples: [{ jp: 'パワーでんきに がいこくじんの しゃいんが 1にんだけ います。', vi: 'Công ty Điện Power chỉ có một nhân viên người nước ngoài.' }, { jp: 'やすみは にちようびだけです。', vi: 'Ngày nghỉ của tôi chỉ có chủ nhật thôi.' }] }
    ],
    models: [
      { jp: 'かいぎしつに つくえが ななつ あります。', vi: 'Ở phòng họp có 7 cái bàn.' },
      { jp: 'わたしは にほんに 1ねん います。', vi: 'Tôi ở Nhật 1 năm.' }
    ],
    examples: [
      { jp: 'りんごを いくつ かいましたか。\n…よっつ かいました。', vi: 'Anh/Chị (đã) mua mấy quả táo?\n…Tôi mua 4 quả.' },
      { jp: '80えんの きってを 5まいと はがきを 2まい ください。\n…はい。ぜんぶで 500えんです。', vi: 'Cho tôi 5 con tem 80 yên và 2 cái bưu thiếp.\n…Vâng. Tổng cộng là 500 yên.' },
      { jp: 'ふじだいがくに がいこくじんの せんせいが いますか。\n…はい、3にん います。みんな アメリカじんです。', vi: 'Ở Trường Đại học Fuji có giảng viên người nước ngoài không?\n…Có, có 3 người. Tất cả đều là người Mỹ.' },
      { jp: 'かぞくは なんにんですか。\n…5にんです。りょうしんと あねと あにが います。', vi: 'Gia đình anh/chị có mấy người?\n…Có 5 người. Bố mẹ, chị gái và anh trai.' },
      { jp: 'いっしゅうかんに なんかい テニスを しますか。\n…2かい します。', vi: 'Một tuần anh/chị chơi quần vợt mấy lần?\n…Tôi chơi 2 lần.' },
      { jp: 'タナカさんは どのくらい スペインごを べんきょうしましたか。\n…3かげつ べんきょうしました。', vi: 'Anh/Chị Tanaka đã học tiếng Tây Ban Nha được bao lâu rồi?\n…Tôi đã học được 3 tháng.' },
      { jp: 'おおさかから とうきょうまで しんかんせんで どのくらい かかりますか。\n…2じかんはん かかります。', vi: 'Từ Osaka đến Tokyo đi bằng tàu Shinkansen mất bao lâu?\n…Mất 2 tiếng rưỡi.' }
    ],
    dialogue: {
      title: 'Cái này, cho tôi gửi bằng đường biển',
      lines: [
        { who: 'Người quản lý', jp: 'きょうは いい てんきですね。おでかけですか。', vi: 'Hôm nay trời đẹp nhỉ. Anh đi ra ngoài đấy à?' },
        { who: 'Wang', jp: 'ええ、ちょっと ゆうびんきょくまで。', vi: 'Vâng, tôi ra bưu điện một chút.' },
        { who: 'Người quản lý', jp: 'そうですか。いって いらっしゃい。', vi: 'Thế à. Anh đi nhé.' },
        { who: 'Wang', jp: 'いって まいります。', vi: 'Vâng ạ (tôi đi đây).' },
        { who: 'Wang', jp: 'これを そくたつで おねがいします。', vi: 'Cái này, cho tôi gửi bằng dịch vụ gửi nhanh.' },
        { who: 'Nhân viên bưu điện', jp: 'はい。オーストラリアですね。370えんです。', vi: 'Vâng. Anh gửi đến Úc phải không ạ. Giá là 370 yên.' },
        { who: 'Wang', jp: 'それから、この にもつも おねがいします。', vi: 'Cho tôi gửi cả hộp đồ này nữa ạ.' },
        { who: 'Nhân viên bưu điện', jp: 'エアメールですか、ふなびんですか。', vi: 'Anh muốn gửi bằng đường hàng không hay đường biển ạ?' },
        { who: 'Wang', jp: 'ふなびんは いくらですか。', vi: 'Đường biển là bao nhiêu tiền?' },
        { who: 'Nhân viên bưu điện', jp: '500えんです。', vi: '500 yên.' },
        { who: 'Wang', jp: 'どのくらい かかりますか。', vi: 'Mất khoảng bao lâu?' },
        { who: 'Nhân viên bưu điện', jp: '1かげつぐらいです。', vi: 'Khoảng 1 tháng.' },
        { who: 'Wang', jp: 'じゃ、ふなびんで おねがいします。', vi: 'Vậy thì cho tôi gửi bằng đường biển.' }
      ]
    },
    reference: {
      title: 'Thực đơn (メニュー)',
      text: 'Cơm suất: 定食 (ていしょく) cơm suất · ランチ cơm trưa · 天どん cơm và tôm chiên tẩm bột · 親子どん cơm với thịt gà và trứng · 牛どん cơm với thịt bò · カレーライス cơm ca-ri\nMón nướng, xào, chiên: 焼肉 thịt nướng · 野菜いため rau xào · ハンバーグ bánh thịt rán · コロッケ khoai tây bột chiên · えびフライ tôm chiên · フライドチキン thịt gà chiên · てんぷら tôm chiên tẩm bột\nMón nhẹ: 漬物 dưa muối · みそ汁 súp miso · おにぎり cơm nắm · すし sushi · サラダ sa-lát · スープ súp\nMì: うどん mì làm từ bột lúa mạch · そば mì làm từ bột kiều mạch · ラーメン mì Tàu · 焼きそば mì soba xào với rau và thịt · お好み焼き okonomiyaki (món xào gồm bắp cải, trứng, thịt lợn v.v.) · スパゲティー mì Ý\nBánh: ピザ bánh pi-za · ハンバーガー bánh hăm-bơ-gơ · サンドウィッチ bánh san-uých · トースト bánh mì nướng\nĐồ uống: コーヒー cà-phê · 紅茶 trà đen · ココア ca-cao · ジュース nước hoa quả · コーラ cô-ca cô-la'
    },
    quiz: [
      Q('Bạn mua 4 quả táo. Điền vào chỗ trống:\n「りんごを ＿＿ かいました。」', 'よっつ', ['よんつ', 'よにん', 'よんまい'], '4 vật nhỏ đếm bằng cách đếm riêng: ひとつ, ふたつ, みっつ, よっつ…; 「よんつ」 không tồn tại.'),
      Q('Câu nào đúng cho "Có hai sinh viên người nước ngoài"?', 'がいこくじんの がくせいが ふたり います。', ['がいこくじんの がくせいが ふたつ います。', 'がいこくじんの がくせいが にまい います。', 'がいこくじんの がくせいが ふたり あります。'], 'Người dùng ふたり và động từ います (あります dùng cho đồ vật).'),
      Q('Bạn nhờ bưu điện bán 5 con tem 80 yên. Chọn lượng từ đúng:\n「80えんの きってを ＿＿ ください。」', '5まい', ['5だい', '5にん', '5かい'], 'Vật mỏng, phẳng (tem, giấy, CD…) đếm bằng ―まい.'),
      Q('Từ nào KHÔNG thuộc nhóm đếm người?', 'よっつ', ['ひとり', 'ふたり', 'さんにん'], 'よっつ = 4 cái (đồ vật); 4 người là よにん.'),
      Q('Muốn hỏi "Anh đã học tiếng Nhật được bao lâu rồi?", chọn từ nghi vấn đúng:\n「＿＿ にほんごを べんきょうしましたか。」', 'どのくらい', ['いくつ', 'なんにん', 'どうして'], '「どのくらい」 hỏi khoảng thời gian.'),
      Q('Từ Osaka đến Tokyo đi Shinkansen mất 2 tiếng rưỡi. Chọn câu đúng:', 'しんかんせんで 2じかんはん かかります。', ['しんかんせんで 2じはん かかります。', 'しんかんせんで 2かいはん かかります。', 'しんかんせんが 2じかんはん あります。'], '2じ = 2 giờ (đồng hồ), 2じかん = 2 tiếng (khoảng thời gian).'),
      Q('Câu nào có nghĩa "Ngày nghỉ của tôi chỉ có chủ nhật thôi"?', 'やすみは にちようびだけです。', ['やすみは にちようびも です。', 'やすみは にちようびから です。', 'やすみは にちようびと です。'], '「だけ」 = chỉ ~ thôi.'),
      Q('Bạn muốn gửi bưu kiện tới Úc với giá rẻ nhất nhưng mất khoảng 1 tháng. Bạn nói với nhân viên bưu điện:', 'ふなびんで おねがいします。', ['そくたつで おねがいします。', 'エアメールで おねがいします。', 'かきとめで おねがいします。'], 'ふなびん = gửi đường biển (rẻ, chậm); エアメール = đường hàng không; そくたつ = gửi nhanh.'),
      Q('Hãy sắp xếp theo thứ tự tăng dần: ひとつ → ふたつ → ? → よっつ', 'みっつ', ['みつ', 'さんつ', 'みっこ'], '3 cái là みっつ.'),
      Q('Người quản lý nói 「おでかけですか。」 Wang đang đi ra bưu điện, nên trả lời:', 'ええ、ちょっと ゆうびんきょくまで。', ['ええ、ゆうびんきょくから です。', 'ええ、ゆうびんきょくは ありません。', 'いいえ、ゆうびんきょくが います。'], '「ちょっと ～まで」 = đi ~ một chút.')
    ]
  });
})();
