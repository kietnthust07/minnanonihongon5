/* Bài 8 — chép từ PDF (trang 70–75). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', NA = 'tính từ đuôi な', I = 'tính từ đuôi い', G = 'mẫu giao tiếp', P = 'tên riêng';
  LESSONS.push({
    n: 8,
    title: 'Đã đến lúc tôi phải về',
    topic: 'Màu & vị',
    vocab: [
      V('ハンサム[な]', '', 'đẹp trai', NA), V('きれい[な]', '', 'đẹp, sạch', NA), V('しずか[な]', '静か[な]', 'yên tĩnh', NA),
      V('にぎやか[な]', '', 'náo nhiệt', NA), V('ゆうめい[な]', '有名[な]', 'nổi tiếng', NA), V('しんせつ[な]', '親切[な]', 'tốt bụng, thân thiện', NA),
      V('げんき[な]', '元気[な]', 'khỏe', NA), V('ひま[な]', '暇[な]', 'rảnh rỗi', NA), V('べんり[な]', '便利[な]', 'tiện lợi', NA), V('すてき[な]', '', 'đẹp, hay', NA),
      V('おおきい', '大きい', 'lớn, to', I), V('ちいさい', '小さい', 'bé, nhỏ', I), V('あたらしい', '新しい', 'mới', I), V('ふるい', '古い', 'cũ', I),
      V('いい(よい)', '', 'tốt', I), V('わるい', '悪い', 'xấu', I), V('あつい', '暑い、熱い', 'nóng', I), V('さむい', '寒い', 'lạnh, rét (dùng cho thời tiết)', I),
      V('つめたい', '冷たい', 'lạnh, buốt (dùng cho cảm giác)', I), V('むずかしい', '難しい', 'khó', I), V('やさしい', '易しい', 'dễ', I),
      V('たかい', '高い', 'đắt, cao', I), V('やすい', '安い', 'rẻ', I), V('ひくい', '低い', 'thấp', I), V('おもしろい', '', 'thú vị, hay', I),
      V('おいしい', '', 'ngon', I), V('いそがしい', '忙しい', 'bận', I), V('たのしい', '楽しい', 'vui', I),
      V('しろい', '白い', 'trắng', I), V('くろい', '黒い', 'đen', I), V('あかい', '赤い', 'đỏ', I), V('あおい', '青い', 'xanh da trời', I),
      V('さくら', '桜', 'anh đào (hoa, cây)', N), V('やま', '山', 'núi', N), V('まち', '町', 'thị trấn, thị xã, thành phố', N),
      V('たべもの', '食べ物', 'đồ ăn', N), V('くるま', '車', 'xe ô-tô', N), V('ところ', '所', 'nơi, chỗ', N), V('りょう', '寮', 'kí túc xá', N),
      V('べんきょう', '勉強', 'học', N), V('せいかつ', '生活', 'cuộc sống, sinh hoạt', N), V('[お]しごと', '[お]仕事', 'công việc (～を します: làm việc)', N),
      V('どう', '', 'thế nào', 'nghi vấn từ'), V('どんな～', '', '~ như thế nào', 'nghi vấn từ'), V('どれ', '', 'cái nào', 'nghi vấn từ'),
      V('とても', '', 'rất, lắm', 'trạng từ'), V('あまり', '', 'không ~ lắm', 'trạng từ'), V('そして', '', 'và, thêm nữa (dùng để nối hai câu)', 'liên từ'),
      V('～が、～', '', '~, nhưng ~', 'liên từ'),
      V('おげんきですか。', 'お元気ですか。', 'Anh/Chị có khỏe không?', G), V('そうですね。', '', 'Thế à. / Để tôi xem. (cách nói trong lúc suy nghĩ câu trả lời)', G),
      V('にほんの せいかつに なれましたか。', '日本の 生活に 慣れましたか。', 'Anh/Chị đã quen với cuộc sống ở Nhật chưa?', G),
      V('[～、] もう いっぱい いかがですか。', '[～、] もう 一杯 いかがですか。', 'Anh/Chị dùng thêm một chén [~] nữa được không ạ?', G),
      V('いいえ、けっこうです。', '', 'Không, đủ rồi ạ.', G), V('もう ～です[ね]。', '', 'Đã ~ rồi nhỉ. / Đã ~ rồi, đúng không ạ?', G),
      V('そろそろ しつれいします。', 'そろそろ 失礼します。', 'Sắp đến lúc tôi phải xin phép rồi. / Đã đến lúc tôi phải về.', G),
      V('また いらっしゃって ください。', '', 'Lần sau anh/chị lại đến chơi nhé.', G),
      V('ふじさん', '富士山', 'Núi Phú Sĩ (ngọn núi cao nhất Nhật Bản)', P), V('びわこ', '琵琶湖', 'Hồ Biwa', P), V('シャンハイ', '上海', 'Thượng Hải', P),
      V('しちにんの さむらい', '七人の 侍', '"Bảy chàng võ sĩ Samurai" (tên một bộ phim kinh điển của đạo diễn Kurosawa Akira)', P), V('きんかくじ', '金閣寺', 'Chùa Kinkaku-ji (Chùa Vàng)', P)
    ],
    patterns: [
      { id: '8-1', formula: 'Tính từ', vi: 'Hai nhóm tính từ: đuôi い và đuôi な',
        explain: 'Tính từ dùng làm vị ngữ hoặc bổ nghĩa cho danh từ. Trong tiếng Nhật, tính từ được biến đổi tùy thuộc đặc điểm (thể và thời). Căn cứ vào cách biến đổi, tính từ chia thành hai nhóm: tính từ đuôi い và tính từ đuôi な.',
        examples: [{ jp: 'ふじさんは たかいです。', vi: 'Núi Phú Sĩ cao.' }] },
      { id: '8-2', formula: 'N は Tính từ đuôi な[な] です／Tính từ đuôi い(～い) です', vi: 'N thì ...(tính chất)',
        explain: '「です」 đặt ở cuối câu để biểu thị thái độ lịch sự với người nghe. Với tính từ đuôi な thì bỏ 「な」 đi; với tính từ đuôi い thì để nguyên. Phủ định: tính từ đuôi な → 「～じゃ ありません」; tính từ đuôi い → bỏ 「い」 thêm 「～くないです」 (いい → よくないです). Câu nghi vấn thêm 「か」, trả lời bằng chính tính từ, không dùng 「そうです」.',
        examples: [
          { jp: 'ワットせんせいは しんせつです。', vi: 'Thầy Watt tốt bụng.' }, { jp: 'あそこは しずかじゃ ありません。', vi: 'Chỗ kia không yên tĩnh.' },
          { jp: 'この ほんは おもしろくないです。', vi: 'Quyển sách này không hay.' }, { jp: 'ペキンは さむいですか。', vi: 'Bắc Kinh có lạnh không?' },
          { jp: 'はい、さむいです。', vi: 'Có, có lạnh.' }, { jp: 'いいえ、きれいじゃ ありません。', vi: 'Không, không sạch.' }
        ] },
      { id: '8-3', formula: 'Tính từ đuôi な な N／Tính từ đuôi い(～い) N', vi: 'N có tính chất ...',
        explain: 'Tính từ được đặt trước danh từ để bổ nghĩa cho danh từ. Đối với tính từ đuôi な thì để ở dạng có 「な」 trước danh từ.',
        examples: [{ jp: 'ワットせんせいは しんせつな せんせいです。', vi: 'Thầy Watt là thầy giáo tốt bụng.' }, { jp: 'ふじさんは たかい やまです。', vi: 'Núi Phú Sĩ là núi cao.' }] },
      { id: '8-4', formula: 'とても／あまり', vi: 'Rất / không ... lắm',
        explain: '「とても」 và 「あまり」 là phó từ biểu thị mức độ, đặt trước tính từ. 「とても」 nghĩa là "rất", dùng trong câu khẳng định. 「あまり」 dùng trong câu phủ định và có nghĩa là "không ~ lắm".',
        examples: [{ jp: 'ペキンは とても さむいです。', vi: 'Bắc Kinh rất lạnh.' }, { jp: 'これは とても ゆうめいな えいがです。', vi: 'Đây là bộ phim rất nổi tiếng.' }, { jp: 'シャンハイは あまり さむくないです。', vi: 'Thượng Hải không lạnh lắm.' }, { jp: 'さくらだいがくは あまり ゆうめいな だいがくじゃ ありません。', vi: 'Trường Đại học Sakura không phải là trường nổi tiếng lắm.' }] },
      { id: '8-5', formula: 'N は どうですか', vi: 'N thì thế nào?',
        explain: 'Mẫu câu này dùng để hỏi về ấn tượng, ý kiến hoặc cảm tưởng của một ai đó về một việc gì đã làm, về một địa điểm đã đến thăm hay về một người đã gặp.',
        examples: [{ jp: 'にほんの せいかつは どうですか。', vi: 'Cuộc sống của anh/chị ở Nhật thế nào?' }, { jp: 'たのしいです。', vi: 'Vui.' }] },
      { id: '8-6', formula: 'N1 は どんな N2 ですか', vi: 'N1 là N2 như thế nào?',
        explain: 'Mẫu câu này dùng khi người nói muốn người nghe mô tả hoặc giải thích về đối tượng trong N2. N2 chỉ phạm trù mà N1 thuộc về. 「どんな」 luôn đặt trước danh từ.',
        examples: [{ jp: 'ならは どんな まちですか。', vi: 'Nara là thành phố như thế nào?' }, { jp: 'ふるい まちです。', vi: 'Là thành phố cổ.' }] },
      { id: '8-7', formula: 'Câu1 が、Câu2', vi: '..., nhưng ...',
        explain: '「が」 là trợ từ nối tiếp và có nghĩa là "nhưng". Khi dùng 「が」 để nối hai câu (mệnh đề) thì chúng ta đặt được một câu.',
        examples: [{ jp: 'にほんの たべものは おいしいですが、たかいです。', vi: 'Món ăn Nhật ngon nhưng đắt.' }] },
      { id: '8-8', formula: 'どれ', vi: 'Cái nào',
        explain: 'Mẫu câu này dùng khi người nói muốn yêu cầu người nghe xác định một vật nào đó trong một nhóm từ hai vật trở lên.',
        examples: [{ jp: 'ミラーさんの かさは どれですか。', vi: 'Cái ô của anh Miller là cái nào?' }, { jp: 'あの あおい かさです。', vi: 'Là cái màu xanh da trời kia.' }] }
    ],
    models: [
      { jp: 'さくらは きれいです。', vi: 'Hoa anh đào đẹp.' },
      { jp: 'ふじさんは たかいです。', vi: 'Núi Phú Sĩ cao.' },
      { jp: 'さくらは きれいな はなです。', vi: 'Hoa anh đào là loài hoa đẹp.' },
      { jp: 'ふじさんは たかい やまです。', vi: 'Núi Phú Sĩ là núi cao.' }
    ],
    examples: [
      { jp: 'おおさかは にぎやかですか。\n…はい、にぎやかです。', vi: 'Osaka có náo nhiệt không?\n…Có, có náo nhiệt.' },
      { jp: 'びわこの みずは きれいですか。\n…いいえ、きれいじゃ ありません。', vi: 'Nước của Hồ Biwa có sạch không?\n…Không, không sạch.' },
      { jp: 'ペキンは いま さむいですか。\n…はい、とても さむいです。', vi: 'Bắc Kinh bây giờ có lạnh không?\n…Có, rất lạnh.' },
      { jp: 'その じしょは いいですか。\n…いいえ、あまり よくないです。', vi: 'Quyển từ điển đó có tốt không?\n…Không, không tốt lắm.' },
      { jp: 'とうきょうの ちかてつは どうですか。\n…きれいで べんりです。', vi: 'Tàu điện ngầm ở Tokyo thế nào?\n…Sạch và tiện lợi.' },
      { jp: 'ミラーさんの かさは どれですか。\n…あの あおい かさです。', vi: 'Cái ô của anh Miller là cái nào?\n…Là cái ô màu xanh da trời kia.' }
    ],
    dialogue: {
      title: 'Đã đến lúc tôi phải về',
      lines: [
        { who: 'Yamada Ichiro', jp: 'マリアさん、にほんの せいかつに なれましたか。', vi: 'Chị Maria đã quen với cuộc sống ở Nhật chưa?' },
        { who: 'Maria Santos', jp: 'ええ。まいにち とても たのしいです。', vi: 'Rồi anh ạ. Hàng ngày tôi thấy rất vui.' },
        { who: 'Yamada Ichiro', jp: 'そうですか。サントスさん、おしごとは どうですか。', vi: 'Thế à. Anh Santos, công việc của anh thế nào?' },
        { who: 'Hose Santos', jp: 'いそがしいですが、おもしろいです。', vi: 'Vâng, bận rộn nhưng thú vị.' },
        { who: 'Yamada Tomoko', jp: 'もう いっぱい コーヒーは いかがですか。', vi: 'Chị dùng thêm một ly cà-phê nữa nhé.' },
        { who: 'Maria Santos', jp: 'いいえ、けっこうです。', vi: 'Không, tôi đủ rồi ạ.' },
        { who: 'Hose Santos', jp: 'あ、もう 8じですね。そろそろ しつれいします。', vi: 'Ồ, đã 8 giờ rồi nhỉ. Đã đến lúc tôi phải về.' },
        { who: 'Yamada Ichiro', jp: 'そうですか。', vi: 'Thế à.' },
        { who: 'Maria Santos', jp: 'きょうは どうも ありがとう ございました。', vi: 'Hôm nay rất cám ơn anh chị.' },
        { who: 'Yamada Tomoko', jp: 'いいえ。また いらっしゃって ください。', vi: 'Không có gì đâu. Anh chị lại đến chơi nữa nhé.' }
      ]
    },
    reference: {
      title: 'Màu & vị (色・味)',
      text: 'Màu (色): 白 trắng (白い) · 黒 đen (黒い) · 赤 đỏ (赤い) · 青 xanh da trời (青い) · 緑 xanh lá cây · 紫 tím · 黄色 vàng (黄色い) · 茶色 nâu (茶色い) · ピンク hồng · オレンジ da cam · グレー xám · ベージュ (màu) be\nVị (味): 甘い ngọt · 辛い cay · 苦い đắng · 塩辛い mặn · 酸っぱい chua · 濃い đậm · 薄い nhạt\n\nBốn mùa (春・夏・秋・冬): xuân (tháng 3, 4, 5), hạ (tháng 6, 7, 8), thu (tháng 9, 10, 11), đông (tháng 12, 1, 2). Nóng nhất là tháng 8 và lạnh nhất là tháng 1, 2.'
    }
  });
})();
