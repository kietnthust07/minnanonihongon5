/* Bài 10 — chép từ PDF (trang 82–87). Nạp sau script chính. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', L = 'danh từ chỉ vị trí', G = 'mẫu giao tiếp', P = 'tên riêng';
  LESSONS.push({
    n: 10,
    title: 'Có tương ớt không ạ?',
    topic: 'Trong nhà',
    vocab: [
      V('います', '', 'có, ở (tồn tại, dùng cho người và động vật)', D), V('あります', '', 'có (tồn tại, dùng cho đồ vật)', D),
      V('いろいろ[な]', '', 'nhiều, đa dạng', 'tính từ đuôi な'),
      V('おとこの ひと', '男の 人', 'người đàn ông', N), V('おんなの ひと', '女の 人', 'người đàn bà', N), V('おとこの こ', '男の 子', 'cậu con trai', N), V('おんなの こ', '女の 子', 'cô con gái', N),
      V('いぬ', '犬', 'chó', N), V('ねこ', '猫', 'mèo', N), V('き', '木', 'cây, gỗ', N), V('もの', '物', 'vật, đồ vật', N),
      V('フィルム', '', 'phim', N), V('でんち', '電池', 'pin', N), V('はこ', '箱', 'hộp', N), V('スイッチ', '', 'công tắc', N), V('れいぞうこ', '冷蔵庫', 'tủ lạnh', N),
      V('テーブル', '', 'bàn', N), V('ベッド', '', 'giường', N), V('たな', '棚', 'giá sách', N), V('ドア', '', 'cửa', N), V('まど', '窓', 'cửa sổ', N),
      V('ポスト', '', 'hộp thư, hòm thư', N), V('ビル', '', 'tòa nhà', N), V('こうえん', '公園', 'công viên', N), V('きっさてん', '喫茶店', 'quán giải khát, quán cà-phê', N),
      V('ほんや', '本屋', 'hiệu sách', N), V('～や', '～屋', 'hiệu ~, cửa hàng ~', N), V('のりば', '乗り場', 'bến xe, điểm lên xuống xe', N), V('けん', '県', 'tỉnh', N),
      V('うえ', '上', 'trên', L), V('した', '下', 'dưới', L), V('まえ', '前', 'trước', L), V('うしろ', '', 'sau', L), V('みぎ', '右', 'phải', L), V('ひだり', '左', 'trái', L),
      V('なか', '中', 'trong, giữa', L), V('そと', '外', 'ngoài', L), V('となり', '隣', 'bên cạnh', L), V('ちかく', '近く', 'gần', L), V('あいだ', '間', 'giữa', L),
      V('～や ～[など]', '', '~ và ~, [v.v.]', 'trợ từ'), V('いちばん ～', '', '~ nhất (いちばん うえ: vị trí cao nhất)', 'trạng từ'),
      V('―だんめ', '―段目', 'giá thứ ―, tầng thứ ― (「だん」 được dùng cho giá sách v.v.)', 'hậu tố'),
      V('[どうも] すみません。', '', 'Cám ơn.', G), V('チリソース', '', 'tương ớt (chili sauce)', N), V('おく', '奥', 'bên trong cùng, phía sâu bên trong', L), V('スパイス・コーナー', '', 'góc gia vị (spice corner)', N),
      V('とうきょうディズニーランド', '東京ディズニーランド', 'Công viên Tokyo Disneyland', P), V('ユニューヤ・ストア', '', 'tên một siêu thị (giả tưởng)', P)
    ],
    patterns: [
      { id: '10-1', formula: 'N が あります／います', vi: 'Có N',
        explain: 'Mẫu câu này dùng để nói về nơi ở, sự hiện hữu của đồ vật hoặc người; vật hoặc người là chủ ngữ, được biểu thị bằng 「が」. 「あります」 dùng cho đối tượng không chuyển động được như đồ vật, cây cối; 「います」 dùng cho đối tượng có thể chuyển động được như người, động vật.',
        examples: [{ jp: 'コンピューターが あります。', vi: 'Có máy tính.' }, { jp: 'さくらが あります。', vi: 'Có cây anh đào.' }, { jp: 'おとこの ひとが います。', vi: 'Có người đàn ông.' }, { jp: 'いぬが います。', vi: 'Có con chó.' }] },
      { id: '10-2', formula: 'N1(địa điểm) に N2 が あります／います', vi: 'Ở N1 có N2',
        explain: 'Địa điểm, nơi chốn mà danh từ N2 ở được biểu thị bằng trợ từ 「に」. Có thể dùng mẫu câu này để hỏi xem ở một địa điểm nào đó có cái gì hay ai: khi đối tượng là vật thì dùng 「なに」, khi là người thì dùng 「だれ」.',
        examples: [{ jp: 'わたしの へやに つくえが あります。', vi: 'Ở phòng của tôi có cái bàn.' }, { jp: 'じむしょに ミラーさんが います。', vi: 'Ở văn phòng có anh Miller.' }, { jp: 'ちかに なにが ありますか。', vi: 'Ở dưới tầng hầm có cái gì?' }, { jp: 'うけつけに だれが いますか。', vi: 'Ở quầy tiếp tân có ai?' }] },
      { id: '10-3', formula: 'N1 は N2(địa điểm) に あります／います', vi: 'N1 ở N2',
        explain: 'Trong mẫu câu này, người nói dùng N1 với tư cách là chủ đề và biểu thị đối tượng ở đâu. Cả người nói và người nghe đều phải biết về đối tượng này nên N1 làm chủ đề của câu và dùng trợ từ 「は」. Khi muốn hỏi xem đối tượng ở đâu thì dùng mẫu câu này với 「どこ」.',
        examples: [{ jp: 'とうきょうディズニーランドは ちばけんに あります。', vi: 'Công viên Tokyo Disneyland ở tỉnh Chiba.' }, { jp: 'ミラーさんは じむしょに います。', vi: 'Anh Miller ở văn phòng.' }, { jp: 'ミラーさんは どこに いますか。', vi: 'Anh Miller ở đâu?' }] },
      { id: '10-4', formula: 'N1(vật/người/địa điểm) の N2(vị trí)', vi: 'N2 (vị trí) của N1',
        explain: 'Các từ 「うえ、した、まえ、うしろ、みぎ、ひだり、なか、そと、となり、ちかく、あいだ」 là những danh từ chỉ vị trí. Vì đây là những danh từ chỉ địa điểm nên có thể dùng trợ từ 「で」 trước chúng.',
        examples: [{ jp: 'つくえの うえに しゃしんが あります。', vi: 'Ở trên bàn có bức ảnh.' }, { jp: 'ゆうびんきょくは ぎんこうの となりに あります。', vi: 'Bưu điện ở bên cạnh ngân hàng.' }, { jp: 'えきの ちかくで ともだちに あいました。', vi: 'Tôi gặp bạn ở gần ga.' }] },
      { id: '10-5', formula: 'N1 や N2', vi: 'N1 và N2 (liệt kê, v.v.)',
        explain: 'Trợ từ 「や」 dùng khi muốn liệt kê các danh từ. Nếu trợ từ 「と」 dùng để liệt kê hết tất cả đối tượng, thì 「や」 dùng để liệt kê một số đối tượng tiêu biểu. Có thể thêm 「など」 ở cuối danh từ để biểu thị rõ còn có những đối tượng khác được nêu.',
        examples: [{ jp: 'はこの なかに てがみや しゃしんが あります。', vi: 'Trong hộp có những thứ như thư và ảnh.' }, { jp: 'はこの なかに てがみや しゃしんなどが あります。', vi: 'Trong hộp có những thứ như thư, ảnh.' }] },
      { id: '10-6', formula: 'Từ/cụm từ ですか', vi: 'Xác nhận lại bằng 「か」',
        explain: 'Trợ từ 「か」 mang chức năng xác nhận. Người nói nêu rõ đối tượng cần xác nhận và dùng mẫu câu này để xác nhận.',
        examples: [{ jp: 'すみません。ユニューヤ・ストアは どこですか。', vi: 'Xin lỗi, Siêu thị Yunyu-ya ở đâu?' }, { jp: 'ユニューヤ・ストアですか。あの ビルの なかです。', vi: 'Siêu thị Yunyu-ya à? Ở tòa nhà kia.' }] },
      { id: '10-7', formula: 'チリソースは ありませんか', vi: 'Có ... không ạ? (hỏi nhã nhặn)',
        explain: 'Cách hỏi không phải là 「ありますか」 mà là 「ありませんか」, là cách hỏi tế nhị có tính đến câu trả lời "không có (chili sauce)", qua đó thể hiện thái độ lịch sự của người nói.',
        examples: [{ jp: 'チリソースは ありませんか。', vi: 'Ở đây có tương ớt không ạ?' }] }
    ],
    models: [
      { jp: 'あそこに さとうさんが います。', vi: 'Ở chỗ kia có chị Sato.' },
      { jp: 'つくえの うえに しゃしんが あります。', vi: 'Ở trên bàn có bức ảnh.' },
      { jp: 'かぞくは ニューヨークに います。', vi: 'Gia đình tôi ở New York.' },
      { jp: 'とうきょうディズニーランドは ちばけんに あります。', vi: 'Công viên Tokyo Disneyland ở tỉnh Chiba.' }
    ],
    examples: [
      { jp: 'あそこに おとこの ひとが いますね。あの ひとは だれですか。\n…マツモトさんです。IMCの しゃいんです。', vi: 'Ở chỗ kia có một người đàn ông, đúng không? Anh ấy là ai?\n…Là anh Matsumoto, nhân viên của Công ty IMC.' },
      { jp: 'この ちかくに でんわが ありますか。\n…ええ、あそこに あります。', vi: 'Ở gần đây có điện thoại không?\n…Có, ở chỗ kia.' },
      { jp: 'にわに だれが いますか。\n…だれも いません。ねこが います。', vi: 'Ở vườn có ai thế?\n…Không có ai cả. Chỉ có con mèo.' },
      { jp: 'はこの なかに なにが ありますか。\n…てがみや ふるい しゃしんが あります。', vi: 'Ở trong hộp có cái gì?\n…Có những thứ như thư và ảnh cũ.' },
      { jp: 'ミラーさんは どこに いますか。\n…かいぎしつに います。', vi: 'Anh Miller ở đâu?\n…Ở phòng họp.' },
      { jp: 'ゆうびんきょくは どこですか。\n…えきの ちかくです。ぎんこうの まえです。', vi: 'Bưu điện ở đâu?\n…Ở gần ga, trước ngân hàng.' }
    ],
    dialogue: {
      title: 'Có tương ớt không ạ?',
      lines: [
        { who: 'Miller', jp: 'すみません。ユニューヤ・ストアは どこですか。', vi: 'Xin lỗi, Siêu thị Yunyu-ya ở đâu ạ?' },
        { who: 'Bà phụ nữ', jp: 'ユニューヤ・ストアですか。\nあの しろい ビルが ありますね。ユニューヤ・ストアは あの ビルの なかです。', vi: 'Siêu thị Yunyu-ya ấy à?\nAnh có thấy tòa nhà màu trắng ở đằng kia không? Siêu thị Yunyu-ya ở trong đó.' },
        { who: 'Miller', jp: 'そうですか。どうも すみません。', vi: 'Thế ạ. Cám ơn bà.' },
        { who: 'Bà phụ nữ', jp: 'いいえ。', vi: 'Không có gì.' },
        { who: 'Miller', jp: 'すみません。チリソースは ありませんか。', vi: 'Xin hỏi, ở đây có tương ớt không ạ?' },
        { who: 'Nhân viên', jp: 'はい、ありますよ。\nおくの みぎに スパイス・コーナーが あります。チリソースは した から 2だんめです。', vi: 'Có ạ. Ở bên phải, phía trong có góc gia vị. Tương ớt ở giá số 2 từ dưới lên.' },
        { who: 'Miller', jp: 'そうですか。どうも ありがとう ございました。', vi: 'Thế à. Cám ơn chị.' }
      ]
    },
    reference: {
      title: 'Trong nhà (うちの中)',
      text: '① 玄関 (げんかん) cửa ra vào · ② トイレ toa-lét, phòng vệ sinh · ③ 風呂場 (ふろば) phòng tắm · ④ 洗面所 (せんめんじょ) bồn rửa · ⑤ 台所 (だいどころ) bếp · ⑥ 食堂 (しょくどう) nhà ăn, phòng ăn · ⑦ 居間 (いま) phòng khách, phòng sinh hoạt chung · ⑧ 寝室 (しんしつ) phòng ngủ · ⑨ 廊下 (ろうか) hành lang · ⑩ ベランダ ban-công\n\nCách sử dụng phòng tắm ở Nhật: ① Tắm sạch người trước khi vào bồn. ② Không dùng xà phòng hoặc khăn tắm trong bồn; bồn tắm dùng để ngâm mình và thư giãn. ③ Khi ngâm xong thì không xả nước đi mà đậy nắp bồn lại để cho người sau còn dùng.'
    }
  });
})();
