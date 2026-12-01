/* Bài 2 — chép từ PDF (trang 35–38). Nạp SAU script chính, TRƯỚC hoặc SAU minna-patch.js đều được. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  LESSONS.push({
    n: 2,
    title: 'Gọi là chút lòng thành thôi',
    topic: 'Họ (cách gọi tên người Nhật)',
    vocab: [
      V('これ', '', 'cái này, đây (vật ở gần người nói)', 'đại từ chỉ thị'),
      V('それ', '', 'cái đó, đó (vật ở gần người nghe)', 'đại từ chỉ thị'),
      V('あれ', '', 'cái kia, kia (vật ở xa cả người nói và người nghe)', 'đại từ chỉ thị'),
      V('この～', '', '~ này', 'liên thể từ'),
      V('その～', '', '~ đó', 'liên thể từ'),
      V('あの～', '', '~ kia', 'liên thể từ'),
      V('ほん', '本', 'sách', 'danh từ'),
      V('じしょ', '辞書', 'từ điển', 'danh từ'),
      V('ざっし', '雑誌', 'tạp chí', 'danh từ'),
      V('しんぶん', '新聞', 'báo', 'danh từ'),
      V('ノート', '', 'vở', 'danh từ'),
      V('てちょう', '手帳', 'sổ tay', 'danh từ'),
      V('めいし', '名刺', 'danh thiếp', 'danh từ'),
      V('カード', '', 'thẻ, các, cạc', 'danh từ'),
      V('テレホンカード', '', 'thẻ điện thoại', 'danh từ'),
      V('えんぴつ', '鉛筆', 'bút chì', 'danh từ'),
      V('ボールペン', '', 'bút bi', 'danh từ'),
      V('シャープペンシル', '', 'bút chì kim, bút chì bấm', 'danh từ'),
      V('かぎ', '', 'chìa khóa', 'danh từ'),
      V('とけい', '時計', 'đồng hồ', 'danh từ'),
      V('かさ', '傘', 'ô, dù', 'danh từ'),
      V('かばん', '', 'cặp sách, túi sách', 'danh từ'),
      V('[カセット]テープ', '', 'băng [cát-xét]', 'danh từ'),
      V('テープレコーダー', '', 'máy ghi âm', 'danh từ'),
      V('テレビ', '', 'tivi', 'danh từ'),
      V('ラジオ', '', 'radio', 'danh từ'),
      V('カメラ', '', 'máy ảnh', 'danh từ'),
      V('コンピューター', '', 'máy vi tính', 'danh từ'),
      V('じどうしゃ', '自動車', 'ô tô, xe hơi', 'danh từ')
    ],
    patterns: [
      {
        id: '2-1', formula: 'これ／それ／あれ', vi: 'Cái này / cái đó / cái kia',
        explain: '「これ」「それ」「あれ」 là đại từ chỉ thị, về mặt ngữ pháp được dùng như danh từ. 「これ」 chỉ vật ở gần người nói, 「それ」 chỉ vật ở gần người nghe, 「あれ」 chỉ vật ở xa cả người nói và người nghe.',
        examples: [{ jp: 'それは じしょですか。', vi: 'Đó có phải là quyển từ điển không?' }],
        tips: 'Ba từ này đứng một mình như danh từ, không đi kèm danh từ phía sau.'
      },
      {
        id: '2-2', formula: 'この N／その N／あの N', vi: 'N này / N đó / N kia',
        explain: '「この」「その」「あの」 bổ nghĩa cho danh từ. 「この N」 nói tới vật hay người ở gần người nói, 「その N」 ở gần người nghe, 「あの N」 ở xa cả người nói và người nghe.',
        examples: [
          { jp: 'この ほんは わたしのです。', vi: 'Quyển sách này là của tôi.' },
          { jp: 'あの かたは どなたですか。', vi: 'Vị kia là ai?' }
        ],
        tips: 'Khác với これ／それ／あれ, この／その／あの luôn phải có danh từ đi sau.'
      },
      {
        id: '2-3', formula: 'そうです／そうじゃ ありません', vi: 'Vâng, phải / Không, không phải',
        explain: 'Dùng trong câu nghi vấn danh từ để xác nhận nội dung đó đúng hay sai. Khi đúng thì trả lời 「はい、そうです」, khi sai thì 「いいえ、そうじゃ ありません」. Đôi khi dùng động từ 「ちがいます」 (sai, nhầm, không phải) với nghĩa tương đương.',
        examples: [
          { jp: 'それは テレホンカードですか。', vi: 'Đó có phải là thẻ điện thoại không?' },
          { jp: 'はい、そうです。', vi: 'Vâng, phải.' },
          { jp: 'いいえ、そうじゃ ありません。', vi: 'Không, không phải.' },
          { jp: 'いいえ、ちがいます。', vi: 'Không, không phải.' }
        ],
        tips: '「ちがいます」 nghe tự nhiên và dứt khoát hơn 「そうじゃ ありません」.'
      },
      {
        id: '2-4', formula: 'Câu1 か、Câu2 か', vi: 'Câu hỏi lựa chọn: A hay B?',
        explain: 'Mẫu câu nghi vấn dùng để hỏi về sự lựa chọn của người nghe. Người nghe sẽ chọn Câu1 hoặc Câu2. Với loại câu hỏi này, khi trả lời không dùng 「はい」 hay 「いいえ」 mà để nguyên câu lựa chọn.',
        examples: [{ jp: 'これは 9ですか、7ですか。', vi: 'Đây là "9" hay "7"?' }],
        tips: 'Trả lời trực tiếp phần được chọn, ví dụ: 「9です。」.'
      },
      {
        id: '2-5', formula: 'N1 の N2', vi: 'N2 về N1 / N2 của N1',
        explain: 'Ở Bài 1 「の」 nối hai danh từ khi N1 bổ nghĩa cho N2. Bài này học hai cách dùng khác: (1) N1 giải thích N2 nói về cái gì; (2) N1 giải thích N2 thuộc sở hữu của ai. N2 thường được lược bỏ khi đã rõ nghĩa, nhưng nếu N2 là danh từ chỉ người thì không lược bỏ được.',
        examples: [
          { jp: 'これは コンピューターの ほんです。', vi: 'Đây là quyển sách về máy vi tính.' },
          { jp: 'これは わたしの ほんです。', vi: 'Đây là quyển sách của tôi.' },
          { jp: 'あれは だれの かばんですか。', vi: 'Kia là cái cặp sách của ai?' },
          { jp: 'この かばんは あなたのですか。', vi: 'Cái cặp sách này có phải là của chị không?' },
          { jp: 'ミラーさんは IMCの しゃいんですか。', vi: 'Anh Miller có phải là nhân viên Công ty IMC không?' }
        ],
        tips: 'Lược N2 được: 「わたしのです」. Không lược được khi N2 chỉ người: 「IMCの しゃいん」.'
      },
      {
        id: '2-6', formula: 'そうですか', vi: 'Thế à / Vậy à',
        explain: '「そうですか」 dùng khi người nói tiếp nhận được thông tin mới nào đó và muốn bày tỏ thái độ tiếp nhận của mình đối với thông tin đó.',
        examples: [
          { jp: 'この かさは あなたのですか。', vi: 'Cái ô này có phải là của anh không?' },
          { jp: 'そうですか。', vi: 'Thế à.' }
        ],
        tips: 'Đọc xuống giọng ở cuối câu để thể hiện đã hiểu thông tin; lên giọng sẽ thành câu hỏi.'
      }
    ],
    models: [
      { jp: 'それは じしょですか。', vi: 'Đó có phải là quyển từ điển không?' },
      { jp: 'はい、そうです。', vi: 'Vâng, phải.' },
      { jp: 'いいえ、そうじゃ ありません。', vi: 'Không, không phải.' },
      { jp: 'この ほんは わたしのです。', vi: 'Quyển sách này là của tôi.' }
    ],
    examples: [
      { jp: 'それは テレホンカードですか。\n…はい、そうです。', vi: 'Đó có phải là thẻ điện thoại không?\n…Vâng, phải.' },
      { jp: 'あれは だれの かばんですか。\n…さとうさんのです。', vi: 'Kia là cái cặp sách của ai?\n…Đó là cái cặp sách của chị Sato.' },
      { jp: 'この かばんは あなたのですか。\n…いいえ、わたしのじゃ ありません。', vi: 'Cái cặp sách này có phải là của chị không?\n…Không, không phải là của tôi.' },
      { jp: 'ミラーさんは IMCの しゃいんですか。\n…はい、IMCの しゃいんです。', vi: 'Anh Miller có phải là nhân viên Công ty IMC không?\n…Vâng, anh ấy là nhân viên Công ty IMC.' }
    ],
    dialogue: {
      title: 'Hội thoại mẫu (ghép từ các ví dụ ngữ pháp)',
      lines: [
        { who: 'A', jp: 'この かさは あなたのですか。', vi: 'Cái ô này có phải là của anh không?' },
        { who: 'B', jp: 'いいえ、ちがいます。\nシュミットさんのです。', vi: 'Không, không phải.\nCủa anh Schmidt.' },
        { who: 'A', jp: 'そうですか。', vi: 'Thế à.' }
      ]
    },
    reference: {
      title: 'Họ (cách gọi tên người Nhật)',
      text: 'Những họ thường gặp nhất của người Nhật:\n1. 佐藤 (さとう) · 2. 鈴木 (すずき) · 3. 高橋 (たかはし) · 4. 田中 (たなか) · 5. 渡辺 (わたなべ)\n6. 伊藤 (いとう) · 7. 中村 (なかむら) · 8. 山本 (やまもと) · 9. 小林 (こばやし) · 10. 斎藤 (さいとう)\n11. 加藤 (かとう) · 12. 吉田 (よしだ) · 13. 山田 (やまだ) · 14. 佐々木 (ささき) · 15. 松本 (まつもと)\n16. 山口 (やまぐち) · 17. 木村 (きむら) · 18. 井上 (いのうえ) · 19. 阿部 (あべ) · 20. 林 (はやし)\n\nChào hỏi: Trong công việc, khi lần đầu gặp nhau người Nhật thường trao đổi danh thiếp (初めまして). Khi chuyển nhà đến địa điểm mới, người Nhật thường đến chào hàng xóm và mang theo một món quà nhỏ như khăn tắm, xà phòng, bánh kẹo v.v. với câu 「ほんの きもちです」.'
    }
  });
})();
