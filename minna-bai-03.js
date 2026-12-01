/* Bài 3 — chép từ PDF (trang 39–45). Nạp sau script chính, cùng chỗ với minna-bai-02.js. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ';
  LESSONS.push({
    n: 3,
    title: 'Chị cho tôi chai này',
    topic: 'Cửa hàng bách hóa',
    vocab: [
      V('ここ', '', 'chỗ này, đây', 'đại từ chỉ nơi chốn'),
      V('そこ', '', 'chỗ đó, đó', 'đại từ chỉ nơi chốn'),
      V('あそこ', '', 'chỗ kia, kia', 'đại từ chỉ nơi chốn'),
      V('どこ', '', 'chỗ nào, đâu', 'nghi vấn từ'),
      V('こちら', '', 'phía này, đằng này, chỗ này, đây (cách nói lịch sự của 「ここ」)', 'đại từ chỉ nơi chốn'),
      V('そちら', '', 'phía đó, đằng đó, chỗ đó, đó (cách nói lịch sự của 「そこ」)', 'đại từ chỉ nơi chốn'),
      V('あちら', '', 'phía kia, đằng kia, chỗ kia, kia (cách nói lịch sự của 「あそこ」)', 'đại từ chỉ nơi chốn'),
      V('どちら', '', 'phía nào, đằng nào, chỗ nào, đâu (cách nói lịch sự của 「どこ」)', 'nghi vấn từ'),
      V('きょうしつ', '教室', 'lớp học, phòng học', N),
      V('しょくどう', '食堂', 'nhà ăn', N),
      V('じむしょ', '事務所', 'văn phòng', N),
      V('かいぎしつ', '会議室', 'phòng họp', N),
      V('うけつけ', '受付', 'bộ phận tiếp tân, phòng thường trực', N),
      V('ロビー', '', 'hành lang, đại sảnh', N),
      V('へや', '部屋', 'căn phòng', N),
      V('トイレ', '', 'nhà vệ sinh, phòng vệ sinh, toa-lét', N),
      V('おてあらい', 'お手洗い', 'nhà vệ sinh, phòng vệ sinh, toa-lét', N),
      V('かいだん', '階段', 'cầu thang', N),
      V('エレベーター', '', 'thang máy', N),
      V('エスカレーター', '', 'thang cuốn', N),
      V('[お]くに', '[お]国', 'đất nước (của anh/chị)', N),
      V('かいしゃ', '会社', 'công ty', N),
      V('うち', '', 'nhà', N),
      V('でんわ', '電話', 'máy điện thoại, điện thoại', N),
      V('くつ', '靴', 'giày', N),
      V('ネクタイ', '', 'cà-vạt', N),
      V('ワイン', '', 'rượu vang', N),
      V('たばこ', '', 'thuốc lá', N),
      V('うりば', '売り場', 'quầy bán (trong một bách hóa)', N),
      V('ちか', '地下', 'tầng hầm, dưới mặt đất', N),
      V('―かい(―がい)', '―階', 'tầng thứ ―', 'hậu tố'),
      V('なんがい', '何階', 'tầng mấy', 'nghi vấn từ'),
      V('―えん', '―円', '― yên', 'hậu tố'),
      V('いくら', '', 'bao nhiêu tiền', 'nghi vấn từ'),
      V('ひゃく', '百', 'trăm', 'số đếm'),
      V('せん', '千', 'nghìn', 'số đếm'),
      V('まん', '万', 'mười nghìn, vạn', 'số đếm'),
      V('すみません。', '', 'Xin lỗi.', 'mẫu giao tiếp'),
      V('～で ございます。', '', '(cách nói lịch sự của 「です」)', 'mẫu giao tiếp'),
      V('[～を] みせて ください。', '[～を] 見せて ください。', 'Cho tôi xem [~].', 'mẫu giao tiếp'),
      V('じゃ', '', 'thế thì, vậy thì', 'liên từ'),
      V('[～を] ください。', '', 'Cho tôi [~].', 'mẫu giao tiếp'),
      V('しんおおさか', '新大阪', 'tên một nhà ga ở Osaka', 'tên riêng'),
      V('イタリア', '', 'Ý', 'tên riêng'),
      V('スイス', '', 'Thụy Sĩ', 'tên riêng')
    ],
    patterns: [
      {
        id: '3-1', formula: 'ここ／そこ／あそこ／こちら／そちら／あちら', vi: 'Chỗ này / chỗ đó / chỗ kia',
        explain: 'Ở Bài 2 đã học 「これ／それ／あれ」 chỉ đồ vật. Bài này học 「ここ／そこ／あそこ」 chỉ địa điểm: 「ここ」 là vị trí người nói đang ở, 「そこ」 là vị trí người nghe đang ở, 「あそこ」 là vị trí xa cả người nói và người nghe. 「こちら／そちら／あちら」 là đại từ chỉ phương hướng nhưng cũng dùng thay cho ここ／そこ／あそこ với sắc thái lịch sự hơn.',
        examples: [{ jp: 'ここは しょくどうです。', vi: 'Đây là nhà ăn.' }],
        tips: 'Khi người nói cho rằng người nghe cũng ở trong phạm vi vị trí của mình thì dùng 「ここ」 để chỉ vị trí của cả hai, dùng 「そこ」 chỉ vị trí hơi xa hai người, và 「あそこ」 chỉ vị trí tương đối xa hai người.'
      },
      {
        id: '3-2', formula: 'N1 は N2(địa điểm)です', vi: 'N1 ở N2',
        explain: 'Mẫu câu này dùng để diễn đạt một vật, một người hay một địa điểm nào đó ở đâu.',
        examples: [
          { jp: 'おてあらいは あそこです。', vi: 'Nhà vệ sinh ở đằng kia.' },
          { jp: 'でんわは 2かいです。', vi: 'Điện thoại ở tầng hai.' },
          { jp: 'やまださんは じむしょです。', vi: 'Anh Yamada ở văn phòng.' }
        ],
        tips: 'Ở đây 「です」 mang nghĩa "ở", không chỉ là "là".'
      },
      {
        id: '3-3', formula: 'どこ／どちら', vi: 'Ở đâu / ở phía nào',
        explain: '「どこ」 là nghi vấn từ hỏi địa điểm, còn 「どちら」 là nghi vấn từ hỏi về phương hướng. Tuy nhiên 「どちら」 cũng có thể dùng để hỏi về địa điểm, trong trường hợp này thì 「どちら」 mang sắc thái lịch sự hơn 「どこ」. Khi hỏi tên quốc gia, công ty, trường học, cơ quan hay tổ chức trực thuộc thì cũng dùng nghi vấn từ 「どこ」 hay 「どちら」 chứ không phải 「なん」.',
        examples: [
          { jp: 'おてあらいは どこですか。', vi: 'Nhà vệ sinh ở đâu?' },
          { jp: 'あそこです。', vi: 'Ở chỗ kia.' },
          { jp: 'エレベーターは どちらですか。', vi: 'Thang máy ở chỗ nào ạ?' },
          { jp: 'あちらです。', vi: 'Ở chỗ kia ạ.' },
          { jp: 'がっこうは どこですか。', vi: 'Anh học ở trường nào?' },
          { jp: 'かいしゃは どちらですか。', vi: 'Chị làm việc ở công ty nào ạ?' }
        ],
        tips: 'Hỏi nơi làm việc, trường học: dùng どこ／どちら, không dùng なん.'
      },
      {
        id: '3-4', formula: 'N1 の N2', vi: 'N2 của (nước / công ty) N1',
        explain: 'Trong mẫu này N1 là tên quốc gia hoặc công ty, còn N2 là tên của sản phẩm. Mẫu này dùng để diễn đạt một sản phẩm nào đó được sản xuất ở một nước hoặc một công ty nào đó. Đối với mẫu này, khi hỏi thì dùng nghi vấn từ 「どこ」.',
        examples: [
          { jp: 'これは どこの コンピューターですか。', vi: 'Đây là máy vi tính của hãng nào?' },
          { jp: 'にほんの コンピューターです。', vi: 'Đây là máy vi tính của Nhật Bản.' },
          { jp: 'IMCの コンピューターです。', vi: 'Đây là máy vi tính của Công ty IMC.' }
        ],
        tips: 'Hỏi xuất xứ sản phẩm dùng 「どこの N」.'
      },
      {
        id: '3-5', formula: 'こ／そ／あ／ど', vi: 'Bảng đại từ chỉ thị và tính từ chỉ thị tương ứng',
        explain: 'Đồ vật: これ／それ／あれ／どれ (Bài 8). Đồ vật hoặc người: この N／その N／あの N／どの N (Bài 16). Địa điểm: ここ／そこ／あそこ／どこ. Phương hướng, địa điểm (lịch sự): こちら／そちら／あちら／どちら.',
        examples: [{ jp: 'どこですか。', vi: 'Ở đâu vậy?' }],
        tips: 'Nhóm 「こ」 gần người nói, 「そ」 gần người nghe, 「あ」 xa cả hai, 「ど」 là nghi vấn.'
      },
      {
        id: '3-6', formula: 'お国', vi: 'Tiền tố 「お」 thể hiện sự kính trọng',
        explain: 'Tiền tố 「お」 được thêm vào trước một từ có liên quan đến người nghe hoặc người thứ ba để bày tỏ sự kính trọng của người nói.',
        examples: [{ jp: 'おくには どちらですか。', vi: 'Anh/Chị là người nước nào?' }],
        tips: 'Không dùng 「お」 với từ chỉ bản thân mình.'
      }
    ],
    models: [
      { jp: 'ここは しょくどうです。', vi: 'Đây là nhà ăn.' },
      { jp: 'でんわは あそこです。', vi: 'Điện thoại ở chỗ kia.' }
    ],
    examples: [
      { jp: 'ここは しんおおさかですか。\n…はい、そうです。', vi: 'Đây có phải là ga Shin-Osaka không?\n…Vâng, đúng rồi.' },
      { jp: 'おてあらいは どこですか。\n…あそこです。', vi: 'Phòng vệ sinh ở đâu?\n…Ở chỗ kia.' },
      { jp: 'エレベーターは どこですか。\n…あちらです。', vi: 'Thang máy ở đâu?\n…Ở đó ạ.' },
      { jp: 'おくには どちらですか。\n…アメリカです。', vi: 'Anh là người nước nào ạ?\n…Tôi là người Mỹ.' },
      { jp: 'それは どこの くつですか。\n…イタリアの くつです。', vi: 'Đó là giày nước nào?\n…Đây là giày Ý.' },
      { jp: 'この とけいは いくらですか。\n…18,600えんです。', vi: 'Đồng hồ này bao nhiêu tiền?\n…18,600 yên.' }
    ],
    dialogue: {
      title: 'Chị cho tôi chai này',
      lines: [
        { who: 'Maria Santos', jp: 'すみません。ワインうりばは どこですか。', vi: 'Xin lỗi, chỗ bán rượu vang ở đâu ạ?' },
        { who: 'Nhân viên A', jp: 'ちか1かいで ございます。', vi: 'Ở dưới tầng hầm thứ nhất.' },
        { who: 'Maria Santos', jp: 'どうも ありがとう ございました。', vi: 'Cảm ơn chị.' },
        { who: 'Maria Santos', jp: 'すみません。その ワインを みせて ください。', vi: 'Xin lỗi, cho tôi xem chai rượu vang đó.' },
        { who: 'Nhân viên B', jp: 'はい、どうぞ。', vi: 'Vâng, xin mời chị.' },
        { who: 'Maria Santos', jp: 'これは フランスの ワインですか。', vi: 'Đây có phải là rượu vang Pháp không?' },
        { who: 'Nhân viên B', jp: 'いいえ、イタリアの ワインです。', vi: 'Không ạ. Rượu vang Ý ạ.' },
        { who: 'Maria Santos', jp: 'いくらですか。', vi: 'Giá bao nhiêu ạ?' },
        { who: 'Nhân viên B', jp: '2,500えんです。', vi: '2,500 yên.' },
        { who: 'Maria Santos', jp: 'じゃ、これを ください。', vi: 'Vậy thì chị cho tôi chai này.' }
      ]
    },
    reference: {
      title: 'Cửa hàng bách hóa (デパート)',
      text: 'Sân thượng (屋上): công viên giải trí (遊園地)\n8階: nhà ăn, phòng tổ chức sự kiện (食堂・催し物会場)\n7階: đồng hồ, kính mắt, máy ảnh (時計・眼鏡・カメラ)\n6階: dụng cụ thể thao, đồ du lịch (スポーツ用品・旅行用品)\n5階: quần áo trẻ em, đồ chơi, sách, văn phòng phẩm (子ども服・おもちゃ・本・文房具)\n4階: dụng cụ gia đình, bát đũa, đồ điện (家具・食器・電気製品)\n3階: quần áo nam (紳士服)\n2階: quần áo nữ (婦人服)\n1階: giày, cặp sách, đồ trang sức, mỹ phẩm (靴・かばん・アクセサリー・化粧品)\nB1階: lương thực-thực phẩm (食料品)\nB2階: bãi đỗ xe (駐車場)'
    }
  });
})();
