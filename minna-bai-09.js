/* Bài 9 — chép từ PDF (trang 76–81). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', NA = 'tính từ đuôi な', A = 'trạng từ', G = 'mẫu giao tiếp';
  LESSONS.push({
    n: 9,
    title: 'Thật đáng tiếc',
    topic: 'Âm nhạc, thể thao & điện ảnh',
    vocab: [
      V('わかります', '分かります', 'hiểu, nắm được', D), V('あります', '', 'có (sở hữu)', D),
      V('すき[な]', '好き[な]', 'thích', NA), V('きらい[な]', '嫌い[な]', 'ghét, không thích', NA), V('じょうず[な]', '上手[な]', 'giỏi, khéo', NA), V('へた[な]', '下手[な]', 'kém', NA),
      V('りょうり', '料理', 'món ăn, việc nấu ăn', N), V('のみもの', '飲み物', 'đồ uống', N), V('スポーツ', '', 'thể thao (～を します: chơi thể thao)', N),
      V('やきゅう', '野球', 'bóng chày (～を します: chơi bóng chày)', N), V('ダンス', '', 'nhảy, khiêu vũ (～を します: nhảy, khiêu vũ)', N),
      V('おんがく', '音楽', 'âm nhạc', N), V('うた', '歌', 'bài hát', N), V('クラシック', '', 'nhạc cổ điển', N), V('ジャズ', '', 'nhạc jazz', N),
      V('コンサート', '', 'buổi hòa nhạc', N), V('カラオケ', '', 'karaoke', N), V('かぶき', '歌舞伎', 'Kabuki (một thể loại ca kịch truyền thống của Nhật)', N),
      V('え', '絵', 'tranh, hội họa', N), V('じ', '字', 'chữ', N), V('かんじ', '漢字', 'chữ Hán', N), V('ひらがな', '', 'chữ Hiragana', N), V('かたかな', '', 'chữ Katakana', N), V('ローマじ', 'ローマ字', 'chữ La Mã', N),
      V('こまかい おかね', '細かい お金', 'tiền lẻ', N), V('チケット', '', 'vé (xem hòa nhạc, xem phim)', N),
      V('じかん', '時間', 'thời gian', N), V('ようじ', '用事', 'việc bận, công chuyện', N), V('やくそく', '約束', 'cuộc hẹn, lời hứa', N),
      V('ごしゅじん', 'ご主人', 'chồng (dùng khi nói về chồng người khác)', N), V('おっと／しゅじん', '夫／主人', 'chồng (dùng khi nói về chồng mình)', N),
      V('おくさん', '奥さん', 'vợ (dùng khi nói về vợ người khác)', N), V('つま／かない', '妻／家内', 'vợ (dùng khi nói về vợ mình)', N), V('こども', '子ども', 'con cái', N),
      V('よく', '', 'tốt, rõ (chỉ mức độ)', A), V('だいたい', '', 'đại khái, đại thể', A), V('たくさん', '', 'nhiều', A), V('すこし', '少し', 'ít, một ít', A),
      V('ぜんぜん', '全然', 'hoàn toàn ~ không', A), V('はやく', '早く、速く', 'sớm, nhanh', A),
      V('～から', '', 'vì ~', 'trợ từ'), V('どうして', '', 'tại sao', 'nghi vấn từ'),
      V('ざんねんです[ね]。', '残念です[ね]。', 'Thật đáng tiếc nhỉ. / Buồn nhỉ.', G), V('すみません。', '', 'Xin lỗi.', G),
      V('もしもし', '', 'a-lô', G), V('ああ', '', 'a (cách nói khi đã gặp được đúng người trên điện thoại)', G),
      V('いっしょに いかがですか。', '', 'Anh/Chị cùng ~ (làm cái gì đó) với chúng tôi có được không?', G),
      V('[～は] ちょっと……。', '', '[~ thì] có lẽ không được rồi. (cách từ chối khéo khi nhận được một lời mời nào đó)', G),
      V('だめですか。', '', 'Không được à?', G), V('また こんど おねがいします。', 'また 今度 お願いします。', 'Hẹn anh/chị lần sau vậy.', G),
      V('おざわせいじ', '小沢征爾', 'Ozawa Seiji (1935~), một nhạc trưởng nổi tiếng của Nhật', 'tên riêng')
    ],
    patterns: [
      { id: '9-1', formula: 'N が あります／わかります; N が すきです／きらいです／じょうずです／へたです', vi: 'Dùng 「が」 chỉ đối tượng (bổ ngữ)',
        explain: 'Đối với những ngoại động từ có bổ ngữ thì nguyên tắc là đặt trợ từ 「を」. Nhưng với 「あります」 và 「わかります」 thì dùng trợ từ 「が」 để biểu thị bổ ngữ. Các tính từ như 「すきです」「きらいです」「じょうずです」「へたです」 cũng cần đối tượng và dùng 「が」. Những động từ và tính từ dùng 「が」 thường là những từ chỉ sở thích, ham muốn, năng lực, sở hữu v.v.',
        examples: [{ jp: 'わたしは イタリアりょうりが すきです。', vi: 'Tôi thích món ăn Ý.' }, { jp: 'わたしは にほんごが わかります。', vi: 'Tôi hiểu tiếng Nhật.' }, { jp: 'わたしは くるまが あります。', vi: 'Tôi có một cái xe ô-tô.' }] },
      { id: '9-2', formula: 'どんな N', vi: 'N như thế nào / loại N nào',
        explain: 'Ngoài cách dùng như đã học ở Bài 8, 「どんな」 còn có thể dùng để hỏi về tên cụ thể của một vật hay một việc nào đó trong một phạm trù rộng hơn.',
        examples: [{ jp: 'どんな スポーツが すきですか。', vi: 'Anh/Chị thích môn thể thao nào?' }, { jp: 'サッカーが すきです。', vi: 'Tôi thích môn bóng đá.' }] },
      { id: '9-3', formula: 'よく／だいたい／たくさん／すこし／あまり／ぜんぜん', vi: 'Các phó từ chỉ mức độ, số lượng',
        explain: 'Đây là những phó từ đặt trước động từ để bổ nghĩa cho động từ. 「あまり」 và 「ぜんぜん」 dùng với dạng phủ định; 「すこし」「ぜんぜん」 còn có thể bổ nghĩa cho tính từ.',
        examples: [{ jp: 'えいごが よく わかります。', vi: 'Tôi hiểu tiếng Anh tốt.' }, { jp: 'えいごが あまり わかりません。', vi: 'Tôi không hiểu tiếng Anh lắm.' }, { jp: 'おかねが たくさん あります。', vi: 'Tôi có nhiều tiền.' }, { jp: 'おかねが ぜんぜん ありません。', vi: 'Tôi không có đồng nào cả.' }, { jp: 'ここは すこし さむいです。', vi: 'Ở đây hơi lạnh.' }] },
      { id: '9-4', formula: 'Câu1 から、Câu2', vi: 'Vì Câu1 nên Câu2',
        explain: '「から」 được dùng để nối hai câu thành một câu. Câu1 biểu thị lý do cho Câu2. Cũng có thể nói Câu2 trước, sau đó nói Câu1 kèm theo 「から」.',
        examples: [{ jp: 'じかんが ありませんから、しんぶんを よみません。', vi: 'Vì không có thời gian nên tôi không đọc báo.' }, { jp: 'まいあさ しんぶんを よみますか。', vi: 'Hàng sáng anh/chị có đọc báo không?' }, { jp: 'いいえ、よみません。じかんが ありませんから。', vi: 'Không, tôi không đọc. Vì tôi không có thời gian.' }] },
      { id: '9-5', formula: 'どうして', vi: 'Tại sao',
        explain: 'Từ nghi vấn 「どうして」 được dùng để hỏi lý do. Khi trả lời chúng ta thêm 「から」 vào cuối câu. Khi muốn hỏi lý do về điều người nghe nói trước đó, có thể dùng 「どうしてですか」.',
        examples: [{ jp: 'どうして あさ しんぶんを よみませんか。', vi: 'Tại sao anh/chị không đọc báo vào buổi sáng?' }, { jp: 'きょうは はやく かえります。', vi: 'Hôm nay tôi sẽ về sớm.' }, { jp: 'どうしてですか。', vi: 'Tại sao?' }, { jp: 'こどもの たんじょうびですから。', vi: 'Vì hôm nay là sinh nhật con tôi.' }] }
    ],
    models: [
      { jp: 'わたしは イタリアりょうりが すきです。', vi: 'Tôi thích món ăn Ý.' },
      { jp: 'わたしは にほんごが すこし わかります。', vi: 'Tôi hiểu tiếng Nhật một chút.' },
      { jp: 'きょうは こどもの たんじょうびですから、はやく かえります。', vi: 'Hôm nay là sinh nhật con nên tôi sẽ về sớm.' }
    ],
    examples: [
      { jp: 'おさけが すきですか。\n…いいえ、あまり すきじゃ ありません。', vi: 'Anh/Chị có thích rượu không?\n…Không, tôi không thích lắm.' },
      { jp: 'どんな スポーツが すきですか。\n…サッカーが すきです。', vi: 'Anh/Chị thích môn thể thao nào?\n…Tôi thích môn bóng đá.' },
      { jp: 'カリナさんは えが すきですか。\n…はい、とても すきです。', vi: 'Chị Karina có thích hội họa không?\n…Có, tôi rất thích.' },
      { jp: 'インドネシアごが わかりますか。\n…いいえ、ぜんぜん わかりません。', vi: 'Anh/Chị có hiểu tiếng Indonesia không?\n…Không, tôi không biết chút nào cả.' },
      { jp: 'こまかい おかねが ありますか。\n…いいえ、ありません。', vi: 'Anh/Chị có tiền lẻ không?\n…Không, tôi không có.' },
      { jp: 'どうして きのう はやく かえりましたか。\n…ようじが ありましたから。', vi: 'Tại sao hôm qua anh/chị về sớm?\n…Vì tôi có việc bận.' }
    ],
    dialogue: {
      title: 'Thật đáng tiếc',
      lines: [
        { who: 'Miller', jp: 'もしもし、ミラーです。', vi: 'A-lô, tôi là Miller đây.' },
        { who: 'Kimura Izumi', jp: 'ああ、ミラーさん。こんにちは。おげんきですか。', vi: 'A, anh Miller. Chào anh. Anh có khỏe không?' },
        { who: 'Miller', jp: 'ええ、げんきです。あのう、きむらさん、おざわせいじの コンサートに いっしょに いきませんか。', vi: 'Vâng, tôi khỏe. À, chị Kimura này, chị có đi xem buổi hòa nhạc của Ozawa Seiji với tôi không?' },
        { who: 'Kimura Izumi', jp: 'いいですね。いつですか。', vi: 'Hay quá nhỉ. Bao giờ ạ?' },
        { who: 'Miller', jp: 'らいしゅうの きんようびです。', vi: 'Tối thứ sáu tuần sau.' },
        { who: 'Kimura Izumi', jp: 'きんようびですか。きんようびは ちょっと…。', vi: 'Thứ sáu à? Tối thứ sáu thì có lẽ không được rồi.' },
        { who: 'Miller', jp: 'だめですか。', vi: 'Không được hả chị?' },
        { who: 'Kimura Izumi', jp: 'ええ、ともだちと やくそくが ありますから。', vi: 'Vâng, tôi có cái hẹn với người bạn.' },
        { who: 'Miller', jp: 'そうですか。ざんねんですね。', vi: 'Thế à. Tiếc quá nhỉ.' },
        { who: 'Kimura Izumi', jp: 'ええ。また こんど おねがいします。', vi: 'Vâng. Hẹn anh dịp khác.' }
      ]
    },
    reference: {
      title: 'Âm nhạc, thể thao & điện ảnh (音楽・スポーツ・映画)',
      text: 'Âm nhạc: ポップス nhạc pop · ロック nhạc rốc · ジャズ nhạc jazz · ラテン nhạc châu Mỹ Latin · クラシック nhạc cổ điển · 民謡 dân ca · 演歌 enka (thể loại ba-lát của Nhật) · ミュージカル ca kịch · オペラ ô-pê-ra\nĐiện ảnh: SF phim khoa học viễn tưởng · ホラー phim kinh dị · アニメ phim hoạt hình · ドキュメンタリー phim tài liệu · 恋愛 phim tình yêu · ミステリー phim ly kỳ, bí ẩn · 文芸 phim văn nghệ · 戦争 phim chiến tranh · アクション phim hành động · 喜劇 phim hài\nThể thao: ソフトボール soft-ball · 野球 bóng chày · サッカー bóng đá · 卓球／ピンポン bóng bàn · ラグビー bóng bầu dục · 相撲 vật Sumo · バレーボール bóng chuyền · 柔道 võ Judo · バスケットボール bóng rổ · 剣道 đấu kiếm · テニス quần vợt · 水泳 bơi lội · ボーリング bowling · スキー trượt tuyết · スケート trượt băng'
    }
  });
})();
