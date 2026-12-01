/* Bài 7 — chép từ PDF (trang 64–69). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', G = 'mẫu giao tiếp', A = 'trạng từ', P = 'tên riêng';
  LESSONS.push({
    n: 7,
    title: 'Xin lỗi, tôi có thể vào được không?',
    topic: 'Gia đình',
    vocab: [
      V('きります', '切ります', 'cắt', D), V('おくります', '送ります', 'gửi', D), V('あげます', '', 'cho, tặng', D), V('もらいます', '', 'nhận', D),
      V('かします', '貸します', 'cho mượn, cho vay', D), V('かります', '借ります', 'mượn, vay', D), V('おしえます', '教えます', 'dạy', D),
      V('ならいます', '習います', 'học, tập', D), V('かけます', '', 'gọi [điện thoại]', D),
      V('て', '手', 'tay', N), V('はし', '', 'đũa', N), V('スプーン', '', 'thìa', N), V('ナイフ', '', 'dao', N), V('フォーク', '', 'dĩa', N), V('はさみ', '', 'kéo', N),
      V('ファクス', '', 'fax', N), V('ワープロ', '', 'máy đánh chữ', N), V('パソコン', '', 'máy vi tính cá nhân', N),
      V('パンチ', '', 'cái đục lỗ', N), V('ホッチキス', '', 'cái dập ghim', N), V('セロテープ', '', 'băng dính', N), V('けしゴム', '消しゴム', 'cái tẩy', N), V('かみ', '紙', 'giấy', N),
      V('はな', '花', 'hoa', N), V('シャツ', '', 'áo sơ mi', N), V('プレゼント', '', 'quà tặng, tặng phẩm', N), V('にもつ', '荷物', 'đồ đạc, hành lý', N),
      V('おかね', 'お金', 'tiền', N), V('きっぷ', '切符', 'vé', N), V('クリスマス', '', 'Giáng sinh', N),
      V('ちち', '父', 'bố (dùng khi nói về bố mình)', N), V('はは', '母', 'mẹ (dùng khi nói về mẹ mình)', N),
      V('おとうさん', 'お父さん', 'bố (nói về bố người khác, hoặc xưng hô với bố mình)', N), V('おかあさん', 'お母さん', 'mẹ (nói về mẹ người khác, hoặc xưng hô với mẹ mình)', N),
      V('もう', '', 'đã, rồi', A), V('まだ', '', 'chưa', A), V('これから', '', 'từ bây giờ, sau đây', A),
      V('[～、] すてきですね。', '', '[~] hay nhỉ. / đẹp nhỉ.', G), V('ごめんください。', '', 'Xin lỗi, có ai ở nhà không? / Tôi có thể vào được chứ?', G),
      V('いらっしゃい。', '', 'Rất hoan nghênh anh/chị đã đến chơi. / Chào mừng anh/chị đã đến chơi.', G),
      V('どうぞ おあがり ください。', 'どうぞ お上がり ください。', 'Mời anh/chị vào.', G), V('しつれいします。', '失礼します。', 'Xin phép tôi vào. / Xin phép ~.', G),
      V('[～は] いかがですか。', '', 'Anh/Chị dùng [~] có được không? (dùng khi mời ai đó cái gì)', G),
      V('いただきます。', '', 'Mời anh/chị dùng ~. (cách nói dùng trước khi ăn hoặc uống)', G),
      V('りょこう', '旅行', 'du lịch, chuyến du lịch (～を します: đi du lịch)', N), V('おみやげ', 'お土産', 'quà (mua khi đi xa về hoặc mang đi khi thăm nhà người nào đó)', N),
      V('ヨーロッパ', '', 'châu Âu', P), V('スペイン', '', 'Tây Ban Nha', P)
    ],
    patterns: [
      { id: '7-1', formula: 'N(công cụ/phương tiện) で Động từ', vi: 'Làm gì bằng (công cụ, ngôn ngữ)',
        explain: 'Trợ từ 「で」 biểu thị phương tiện hay cách thức tiến hành một việc gì đó.',
        examples: [{ jp: 'はしで たべます。', vi: 'Tôi ăn cơm bằng đũa.' }, { jp: 'にほんごで レポートを かきます。', vi: 'Tôi viết báo cáo bằng tiếng Nhật.' }] },
      { id: '7-2', formula: '"Từ/câu" は ～ごで なんですか', vi: '"..." tiếng ~ nói thế nào?',
        explain: 'Mẫu câu này dùng để hỏi một từ, một ngữ hoặc một câu được nói như thế nào bằng một ngôn ngữ khác.',
        examples: [{ jp: '「ありがとう」は えいごで なんですか。', vi: '"ありがとう" tiếng Anh nói thế nào?' }, { jp: '「Thank you」は にほんごで なんですか。', vi: '"Thank you" tiếng Nhật nói thế nào?' }] },
      { id: '7-3', formula: 'N(người) に あげます, v.v.', vi: 'Cho/tặng/mượn/dạy ai cái gì',
        explain: 'Những động từ như 「あげます」「かします」「おしえます」 cần người đối tượng, đặt trợ từ 「に」 sau danh từ chỉ đối tượng này. Với 「おくります」「でんわを かけます」 mà đối tượng là địa điểm thì ngoài 「に」 còn có thể dùng 「へ」.',
        examples: [{ jp: 'やまださんは きむらさんに はなを あげました。', vi: 'Ông Yamada tặng hoa cho chị Kimura.' }, { jp: 'イーさんに ほんを かしました。', vi: 'Tôi cho chị Lee mượn sách.' }, { jp: 'たろうくんに えいごを おしえます。', vi: 'Tôi dạy tiếng Anh cho cậu Taro.' }, { jp: 'かいしゃに でんわを かけます。', vi: 'Tôi gọi điện thoại đến công ty.' }] },
      { id: '7-4', formula: 'N(người) に もらいます, v.v.', vi: 'Nhận/mượn/học từ ai',
        explain: 'Các động từ như 「もらいます」「かります」「ならいます」 biểu thị hành động từ phía người tiếp nhận. Thêm 「に」 sau danh từ chỉ đối tác. Có thể dùng 「から」 thay cho 「に」, đặc biệt khi đối tác không phải là người mà là tổ chức (công ty, trường học) thì không dùng 「に」 mà dùng 「から」.',
        examples: [{ jp: 'きむらさんは やまださんに はなを もらいました。', vi: 'Chị Kimura đã nhận hoa từ ông Yamada.' }, { jp: 'カリナさんに CDを かりました。', vi: 'Tôi đã mượn đĩa CD từ chị Karina.' }, { jp: 'ワンさんに ちゅうごくごを ならいます。', vi: 'Tôi học tiếng Trung từ ông Wang.' }, { jp: 'ぎんこうから おかねを かりました。', vi: 'Tôi đã vay tiền từ ngân hàng.' }] },
      { id: '7-5', formula: 'もう Động từ ました', vi: 'Đã ... rồi',
        explain: '「もう」 có nghĩa là "đã/rồi", dùng với động từ ở thì quá khứ 「Động từ ました」 biểu thị hành động đã kết thúc. Câu hỏi 「もう Động từ ましたか」 trả lời 「はい、もう Động từ ました」 (khẳng định) và 「いいえ、まだです」 (phủ định). Không dùng 「Động từ ませんでした」 để trả lời phủ định vì nó có nghĩa là đã không làm trong quá khứ chứ không phải là chưa làm.',
        examples: [{ jp: 'もう にもつを おくりましたか。', vi: 'Anh/Chị đã gửi đồ chưa?' }, { jp: 'はい、もう おくりました。', vi: 'Rồi, tôi đã gửi rồi.' }, { jp: 'いいえ、まだです。', vi: 'Chưa, tôi chưa gửi.' }] }
    ],
    models: [
      { jp: 'わたしは ワープロで てがみを かきます。', vi: 'Tôi viết thư bằng máy đánh chữ.' },
      { jp: 'わたしは きむらさんに はなを あげます。', vi: 'Tôi tặng hoa cho chị Kimura.' },
      { jp: 'わたしは カリナさんに チョコレートを もらいました。', vi: 'Tôi đã nhận sôcôla từ chị Karina.' }
    ],
    examples: [
      { jp: 'にほんごを テレビで べんきょうしましたか。\n…いいえ、ラジオで べんきょうしました。', vi: 'Anh/Chị đã học tiếng Nhật trên ti-vi phải không?\n…Không, tôi học trên radio.' },
      { jp: 'レポートを にほんごで かきますか。\n…いいえ、えいごで かきます。', vi: 'Anh/Chị sẽ viết báo cáo bằng tiếng Nhật?\n…Không, tôi sẽ viết bằng tiếng Anh.' },
      { jp: '「Good bye」は にほんごで なんですか。\n…「さようなら」です。', vi: '"Good bye" tiếng Nhật nói thế nào?\n…Tiếng Nhật nói là "Sayonara".' },
      { jp: 'それは なんですか。\n…てちょうです。やまださんに もらいました。', vi: 'Cái đó là cái gì?\n…Là quyển sổ tay. Tôi được anh Yamada tặng.' },
      { jp: 'もう しんかんせんの きっぷを かいましたか。\n…はい、もう かいました。', vi: 'Anh/Chị đã mua vé tàu Shinkansen chưa?\n…Rồi, tôi đã mua rồi.' },
      { jp: 'もう ひるごはんを たべましたか。\n…いいえ、まだです。これから たべます。', vi: 'Anh/Chị đã ăn cơm trưa chưa?\n…Chưa, tôi chưa ăn. Bây giờ tôi sẽ ăn.' }
    ],
    dialogue: {
      title: 'Xin lỗi, tôi có thể vào được chứ?',
      lines: [
        { who: 'Hose Santos', jp: 'ごめんください。', vi: 'Xin lỗi, tôi có thể vào được chứ?' },
        { who: 'Yamada Ichiro', jp: 'いらっしゃい。どうぞ おあがり ください。', vi: 'Xin chào. Mời ông vào.' },
        { who: 'Hose Santos', jp: 'しつれいします。', vi: 'Xin phép anh.' },
        { who: 'Yamada Tomoko', jp: 'コーヒーは いかがですか。', vi: 'Chị dùng cà-phê có được không?' },
        { who: 'Maria Santos', jp: 'ありがとう ございます。', vi: 'Vâng, cám ơn chị.' },
        { who: 'Yamada Tomoko', jp: 'どうぞ。', vi: 'Xin mời chị.' },
        { who: 'Maria Santos', jp: 'いただきます。\nすてきな スプーンですね。', vi: 'Mời chị nhé.\nCái thìa này đẹp quá nhỉ.' },
        { who: 'Yamada Tomoko', jp: 'ええ、かいしゃの ひとに もらいました。\nヨーロッパりょこうの おみやげです。', vi: 'À, đồng nghiệp trong công ty tôi tặng đấy.\nQuà từ chuyến du lịch châu Âu ấy mà.' }
      ]
    },
    reference: {
      title: 'Gia đình (家族)',
      text: 'Gia đình tôi (nói về gia đình mình): 祖父 (そふ) ông · 祖母 (そぼ) bà · 父 (ちち) bố · 母 (はは) mẹ · 両親 (りょうしん) bố mẹ · 兄 (あに) anh trai · 姉 (あね) chị gái · 弟 (おとうと) em trai · 妹 (いもうと) em gái · 兄弟 (きょうだい) anh em · 夫 (おっと) chồng · 妻 (つま) vợ · 夫婦 (ふうふ) vợ chồng · 息子 (むすこ) con trai · 娘 (むすめ) con gái · 子ども (こども) con cái\n\nGia đình người khác (kính ngữ): おじいさん ông · おばあさん bà · お父さん bố · お母さん mẹ · ご両親 bố mẹ · お兄さん anh trai · お姉さん chị gái · 弟さん em trai · 妹さん em gái · ご兄弟 anh em · ご主人 chồng · 奥さん vợ · ご夫婦 vợ chồng · 息子さん con trai · 娘さん con gái · お子さん con cái'
    }
  });
})();
