/* Bài 6 — chép từ PDF (trang 58–63). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', G = 'mẫu giao tiếp', A = 'trạng từ', P = 'tên riêng';
  LESSONS.push({
    n: 6,
    title: 'Anh có đi cùng với tôi không?',
    topic: 'Thức ăn',
    vocab: [
      V('たべます', '食べます', 'ăn', D), V('のみます', '飲みます', 'uống', D), V('すいます', '吸います', 'hút [thuốc lá]', D),
      V('みます', '見ます', 'xem, nhìn, trông', D), V('ききます', '聞きます', 'nghe', D), V('よみます', '読みます', 'đọc', D),
      V('かきます', '書きます', 'viết, vẽ', D), V('かいます', '買います', 'mua', D), V('とります', '撮ります', 'chụp [ảnh]', D),
      V('します', '', 'làm', D), V('あいます', '会います', 'gặp [bạn]', D),
      V('ごはん', '', 'cơm, bữa ăn', N), V('あさごはん', '朝ごはん', 'cơm sáng', N), V('ひるごはん', '昼ごはん', 'cơm trưa', N), V('ばんごはん', '晩ごはん', 'cơm tối', N),
      V('パン', '', 'bánh mì', N), V('たまご', '卵', 'trứng', N), V('にく', '肉', 'thịt', N), V('さかな', '魚', 'cá', N),
      V('やさい', '野菜', 'rau', N), V('くだもの', '果物', 'hoa quả, trái cây', N),
      V('みず', '水', 'nước', N), V('おちゃ', 'お茶', 'trà (nói chung)', N), V('こうちゃ', '紅茶', 'trà đen', N),
      V('ぎゅうにゅう', '牛乳', 'sữa bò', N), V('ミルク', '', 'sữa bò', N), V('ジュース', '', 'nước hoa quả', N),
      V('ビール', '', 'bia', N), V('[お]さけ', '[お]酒', 'rượu, rượu sake', N),
      V('ビデオ', '', 'video, băng video, đầu video', N), V('えいが', '映画', 'phim, điện ảnh', N), V('CD', '', 'đĩa CD', N),
      V('てがみ', '手紙', 'thư', N), V('レポート', '', 'báo cáo', N), V('しゃしん', '写真', 'ảnh', N),
      V('みせ', '店', 'cửa hàng, tiệm', N), V('レストラン', '', 'nhà hàng', N), V('にわ', '庭', 'vườn', N),
      V('しゅくだい', '宿題', 'bài tập về nhà (～を します: làm bài tập)', N), V('テニス', '', 'quần vợt (～を します: đánh quần vợt)', N),
      V('サッカー', '', 'bóng đá (～を します: chơi bóng đá)', N), V('[お]はなみ', '[お]花見', 'việc ngắm hoa anh đào (～を します: ngắm hoa anh đào)', N),
      V('なに', '何', 'cái gì, gì', 'nghi vấn từ'),
      V('いっしょに', '', 'cùng, cùng nhau', A), V('ちょっと', '', 'một chút', A), V('いつも', '', 'luôn luôn, lúc nào cũng', A), V('ときどき', '時々', 'thỉnh thoảng', A),
      V('それから', '', 'sau đó, tiếp theo', 'liên từ'), V('ええ', '', 'vâng/được (cách nói thân mật của 「はい」)', G),
      V('いいですね。', '', 'Được đấy nhỉ. / Hay quá.', G), V('わかりました。', '', 'Tôi hiểu rồi. / Vâng ạ.', G),
      V('なんですか。', '何ですか。', 'Có gì đấy ạ? / Cái gì vậy? / Vâng có tôi. (câu trả lời khi ai đó gọi tên mình)', G),
      V('じゃ、また [あした]。', '', 'Hẹn gặp lại [ngày mai].', G),
      V('メキシコ', '', 'Mexico', P), V('おおさかじょうこうえん', '大阪城公園', 'Công viên lâu đài Osaka', P)
    ],
    patterns: [
      { id: '6-1', formula: 'N を Động từ (ngoại động từ)', vi: 'Làm gì đó với N',
        explain: 'Trợ từ 「を」 dùng để biểu thị bổ ngữ trực tiếp của ngoại động từ. Phát âm của 「を」 giống 「お」; chữ 「を」 chỉ được dùng duy nhất làm trợ từ.',
        examples: [{ jp: 'ジュースを のみます。', vi: 'Tôi uống nước hoa quả.' }] },
      { id: '6-2', formula: 'N を します', vi: 'Làm / chơi / tổ chức N',
        explain: 'Nhiều danh từ được dùng làm bổ ngữ của động từ 「します」, biểu thị hành động có nội dung được diễn đạt ở danh từ. Ví dụ: chơi thể thao, trò chơi (サッカー, トランプ); tổ chức một sự kiện (パーティー, かいぎ); các ví dụ khác (しゅくだい, しごと).',
        examples: [{ jp: 'サッカーを します。', vi: 'Chơi bóng đá.' }, { jp: 'しゅくだいを します。', vi: 'Làm bài tập về nhà.' }] },
      { id: '6-3', formula: 'なにを しますか', vi: 'Làm cái gì?',
        explain: 'Mẫu câu này để hỏi làm cái gì. Có thể thêm 「は」 sau danh từ chỉ thời điểm để làm rõ đó là chủ đề của câu.',
        examples: [
          { jp: 'げつようびは なにを しますか。', vi: 'Thứ hai anh/chị làm gì?' }, { jp: 'きょうとへ いきます。', vi: 'Tôi đi Kyoto.' },
          { jp: 'きのう なにを しましたか。', vi: 'Hôm qua anh/chị đã làm gì?' }, { jp: 'サッカーを しました。', vi: 'Tôi chơi bóng đá.' }
        ] },
      { id: '6-4', formula: 'なん và なに', vi: 'Cái gì',
        explain: '「なん」 và 「なに」 đều có cùng nghĩa là gì, cái gì. 「なん」 dùng khi từ liền sau có âm đầu ở hàng 「た」, 「だ」, 「な」, hoặc khi đứng trước hậu tố chỉ cách đếm. Ngoài ra thì dùng 「なに」.',
        examples: [{ jp: 'それは なんですか。', vi: 'Đó là cái gì?' }, { jp: 'なんの ほんですか。', vi: '(Đây/Đó) là quyển sách gì?' }, { jp: 'テレサちゃんは なんさいですか。', vi: 'Em Teresa mấy tuổi?' }, { jp: 'なにを かいますか。', vi: 'Anh/Chị mua gì?' }] },
      { id: '6-5', formula: 'N(địa điểm) で Động từ', vi: 'Làm gì ở đâu',
        explain: 'Trợ từ 「で」 được dùng sau danh từ chỉ địa điểm để biểu thị địa điểm mà hành động xảy ra.',
        examples: [{ jp: 'えきで しんぶんを かいます。', vi: 'Tôi mua báo ở ga.' }] },
      { id: '6-6', formula: 'Động từ ませんか', vi: 'Anh/Chị có ... không? (mời rủ)',
        explain: 'Mẫu câu này dùng để mời hoặc đề nghị người nghe làm một việc gì đó.',
        examples: [{ jp: 'いっしょに きょうとへ いきませんか。', vi: 'Anh/Chị có cùng đi Kyoto với tôi không?' }, { jp: 'ええ、いいですね。', vi: 'Vâng, hay quá.' }] },
      { id: '6-7', formula: 'Động từ ましょう', vi: 'Chúng ta cùng ... nhé',
        explain: 'Mẫu câu này dùng để mời hay đề nghị người nghe cùng làm một việc gì đó với người nói. Nó thể hiện thái độ chủ động của người nói. So với 「ましょう」, 「ませんか」 thể hiện ít sự rụt rè, giữ ý của người nói đối với người nghe.',
        examples: [{ jp: 'ちょっと やすみましょう。', vi: 'Chúng ta cùng nghỉ một lát đi.' }, { jp: 'いっしょに ひるごはんを たべませんか。', vi: 'Anh/Chị có cùng ăn cơm trưa với tôi không?' }, { jp: 'ええ、たべましょう。', vi: 'Được, chúng ta cùng ăn nhé.' }] },
      { id: '6-8', formula: 'お～', vi: 'Tiền tố 「お」',
        explain: 'Ở Bài 3 đã học 「お」 thể hiện sự kính trọng với người nghe (おくに). 「お」 còn đặt trước nhiều từ để thể hiện thái độ lịch sự của người nói (おさけ, おはなみ), và có trường hợp chỉ mang sắc thái bình thường (おちゃ, おかね).',
        examples: [{ jp: 'おさけを のみます。', vi: 'Tôi uống rượu.' }] }
    ],
    models: [
      { jp: 'ジュースを のみます。', vi: 'Tôi uống nước hoa quả.' },
      { jp: 'えきで しんぶんを かいます。', vi: 'Tôi mua báo ở ga.' },
      { jp: 'いっしょに きょうとへ いきませんか。', vi: 'Anh/Chị có cùng đi Kyoto với tôi không?' },
      { jp: 'ちょっと やすみましょう。', vi: 'Chúng ta cùng nghỉ một lát đi.' }
    ],
    examples: [
      { jp: 'たばこを すいますか。\n…いいえ、すいません。', vi: 'Anh/Chị có hút thuốc lá không?\n…Không, tôi không hút.' },
      { jp: 'まいあさ なにを たべますか。\n…パンと たまごを たべます。', vi: 'Hàng ngày anh/chị ăn gì?\n…Tôi ăn bánh mì và trứng.' },
      { jp: 'けさ なにを たべましたか。\n…なにも たべませんでした。', vi: 'Sáng nay anh/chị đã ăn gì?\n…Tôi không ăn gì cả.' },
      { jp: 'どようびに なにを しましたか。\n…にほんごを べんきょうしました。それから えいがを みました。', vi: 'Thứ bảy anh/chị đã làm gì?\n…Tôi (đã) học tiếng Nhật. Sau đó đi xem phim.' },
      { jp: 'その かばんは どこで かいましたか。\n…メキシコで かいました。', vi: 'Anh/Chị (đã) mua cái cặp đó ở đâu?\n…Tôi (đã) mua ở Mexico.' },
      { jp: 'いっしょに ビールを のみませんか。\n…ええ、のみましょう。', vi: 'Anh/Chị có cùng uống bia với tôi không?\n…Vâng, chúng ta cùng uống nhé.' }
    ],
    dialogue: {
      title: 'Anh có đi cùng với tôi không?',
      lines: [
        { who: 'Sato', jp: 'ミラーさん！', vi: 'Anh Miller!' },
        { who: 'Miller', jp: 'なんですか。', vi: 'Có gì đấy?' },
        { who: 'Sato', jp: 'あした ともだちと はなみを します。ミラーさんも いっしょに いきませんか。', vi: 'Ngày mai tôi sẽ đi ngắm hoa anh đào với bạn. Anh có đi cùng với tôi không?' },
        { who: 'Miller', jp: 'いいですね。どこへ いきますか。', vi: 'Hay quá nhỉ. Đi chỗ nào?' },
        { who: 'Sato', jp: 'おおさかじょうこうえんです。', vi: 'Đi Công viên lâu đài Osaka.' },
        { who: 'Miller', jp: 'なんじですか。', vi: 'Mấy giờ thế?' },
        { who: 'Sato', jp: '10じです。おおさかじょうこうえんで あいましょう。', vi: '10 giờ. Chúng ta gặp nhau ở Công viên lâu đài Osaka nhé.' },
        { who: 'Miller', jp: 'ええ、わかりました。', vi: 'Vâng, được rồi.' },
        { who: 'Sato', jp: 'じゃ、また あした。', vi: 'Thế thì hẹn gặp lại ngày mai nhé.' }
      ]
    },
    reference: {
      title: 'Thức ăn (食べ物)',
      text: 'Rau (野菜): きゅうり dưa chuột · トマト cà chua · なす cà · キャベツ bắp cải · ねぎ hành · はくさい rau cải bẹ trắng · ほうれんそう rau bina · レタス rau diếp · じゃがいも khoai tây · だいこん củ cải · たまねぎ củ hành · にんじん cà rốt\nHoa quả (果物): いちご dâu tây · もも đào · すいか dưa hấu · ぶどう nho · なし lê · かき hồng · みかん quýt · りんご táo · バナナ chuối\nThịt (肉): ぎゅうにく thịt bò · とりにく thịt gà · ぶたにく thịt lợn · ソーセージ xúc xích · ハム giò, giăm bông · こめ gạo · たまご trứng\nCá (魚): あじ cá sòng · いわし cá trích · さば cá thu · さんま cá thu đao · さけ cá hồi · まぐろ cá ngừ · たい cá tráp · たら cá tuyết · えび tôm · かに cua · いか mực · たこ bạch tuộc · かい sò, ngao'
    }
  });
})();
