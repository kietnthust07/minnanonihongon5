/* Bài 4 — chép từ PDF (trang 46–51). Nạp sau script chính, cùng chỗ với minna-bai-02.js / 03.js. */
(function () {
  const V = (jp, kanji, vi, type) => ({ jp, kanji, vi, type, check: false });
  const N = 'danh từ', D = 'động từ', T = 'từ chỉ thời gian', G = 'mẫu giao tiếp', P = 'tên riêng';
  LESSONS.push({
    n: 4,
    title: 'Chỗ của chị mở cửa từ lúc mấy giờ đến lúc mấy giờ ạ?',
    topic: 'Điện thoại & thư tín',
    vocab: [
      V('おきます', '起きます', 'dậy, thức dậy', D),
      V('ねます', '寝ます', 'ngủ, đi ngủ', D),
      V('はたらきます', '働きます', 'làm việc', D),
      V('やすみます', '休みます', 'nghỉ, nghỉ ngơi', D),
      V('べんきょうします', '勉強します', 'học', D),
      V('おわります', '終わります', 'hết, kết thúc, xong', D),
      V('デパート', '', 'bách hóa', N),
      V('ぎんこう', '銀行', 'ngân hàng', N),
      V('ゆうびんきょく', '郵便局', 'bưu điện', N),
      V('としょかん', '図書館', 'thư viện', N),
      V('びじゅつかん', '美術館', 'bảo tàng mỹ thuật', N),
      V('いま', '今', 'bây giờ', T),
      V('―じ', '―時', '― giờ', 'hậu tố'),
      V('―ふん(―ぷん)', '―分', '― phút', 'hậu tố'),
      V('はん', '半', 'rưỡi, nửa', T),
      V('なんじ', '何時', 'mấy giờ', 'nghi vấn từ'),
      V('なんぷん', '何分', 'mấy phút', 'nghi vấn từ'),
      V('ごぜん', '午前', 'trước mười hai giờ trưa, sáng', T),
      V('ごご', '午後', 'sau mười hai giờ trưa, chiều', T),
      V('あさ', '朝', 'buổi sáng, sáng', T),
      V('ひる', '昼', 'buổi trưa, trưa', T),
      V('ばん', '晩', 'buổi tối, tối', T),
      V('よる', '夜', 'buổi tối, tối', T),
      V('おととい', '', 'hôm kia', T),
      V('きのう', '', 'hôm qua', T),
      V('きょう', '', 'hôm nay', T),
      V('あした', '', 'ngày mai', T),
      V('あさって', '', 'ngày kia', T),
      V('けさ', '', 'sáng nay', T),
      V('こんばん', '今晩', 'tối nay', T),
      V('やすみ', '休み', 'nghỉ, nghỉ phép, ngày nghỉ', N),
      V('ひるやすみ', '昼休み', 'nghỉ trưa', N),
      V('まいあさ', '毎朝', 'hàng sáng, mỗi sáng', T),
      V('まいばん', '毎晩', 'hàng tối, mỗi tối', T),
      V('まいにち', '毎日', 'hàng ngày, mỗi ngày', T),
      V('げつようび', '月曜日', 'thứ hai', T),
      V('かようび', '火曜日', 'thứ ba', T),
      V('すいようび', '水曜日', 'thứ tư', T),
      V('もくようび', '木曜日', 'thứ năm', T),
      V('きんようび', '金曜日', 'thứ sáu', T),
      V('どようび', '土曜日', 'thứ bảy', T),
      V('にちようび', '日曜日', 'chủ nhật', T),
      V('なんようび', '何曜日', 'thứ mấy', 'nghi vấn từ'),
      V('ばんごう', '番号', 'số (số điện thoại, số phòng)', N),
      V('なんばん', '何番', 'số bao nhiêu, số mấy', 'nghi vấn từ'),
      V('～から', '', '~ từ', 'trợ từ'),
      V('～まで', '', '~ đến', 'trợ từ'),
      V('～と～', '', '~ và (dùng để nối hai danh từ)', 'trợ từ'),
      V('そちら', '', 'ông/bà, phía ông/phía bà', 'đại từ'),
      V('たいへんですね。', '大変ですね。', 'Anh/Chị vất vả quá. (dùng để bày tỏ sự thông cảm)', G),
      V('えーと', '', 'ừ, à (từ đệm trong hội thoại khi đang nghĩ điều muốn nói)', G),
      V('104', '', 'số điện thoại của dịch vụ hướng dẫn số điện thoại', G),
      V('おねがいします。', 'お願いします。', 'Nhờ anh/chị. Phiền anh/chị. Xin vui lòng giúp đỡ.', G),
      V('かしこまりました。', '', 'Tôi hiểu rồi ạ. / Vâng, được rồi ạ.', G),
      V('おといあわせの ばんごう', 'お問い合わせの 番号', 'số điện thoại mà ông/bà muốn hỏi', G),
      V('[どうも] ありがとう ございました。', '', 'Xin cảm ơn ông/bà.', G),
      V('ニューヨーク', '', 'New York', P),
      V('ペキン', '北京', 'Bắc Kinh', P),
      V('ロンドン', '', 'Luân Đôn', P),
      V('バンコク', '', 'Băng Cốc', P),
      V('ロサンゼルス', '', 'Los Angeles', P),
      V('やまとびじゅつかん', '', 'tên một bảo tàng mỹ thuật (giả tưởng)', P),
      V('おおさかデパート', '', 'tên một bách hóa (giả tưởng)', P),
      V('みどりとしょかん', '', 'tên một thư viện (giả tưởng)', P),
      V('アップルぎんこう', '', 'tên một ngân hàng (giả tưởng)', P)
    ],
    patterns: [
      {
        id: '4-1', formula: 'いま ―じ ―ふんです', vi: 'Bây giờ là ― giờ ― phút',
        explain: 'Để biểu thị thời gian, thêm số đếm vào trước danh từ chỉ thời gian 「じ」 (giờ) và 「ふん/ぷん」 (phút). 「ふん」 đọc là 「ぷん」 với các số 1, 3, 4, 6, 8 và 10 (「いっ」「ろっ」「はっ」「じゅっ」…). Để hỏi thời gian, đặt 「なん」 trước danh từ chỉ thời gian (なんじ: mấy giờ, なんぷん: mấy phút).',
        examples: [
          { jp: 'いま なんじですか。', vi: 'Bây giờ là mấy giờ?' },
          { jp: '7じ10ぷんです。', vi: '7 giờ 10 phút.' },
          { jp: 'ニューヨークは いま なんじですか。', vi: 'Ở New York bây giờ là mấy giờ?' },
          { jp: 'ごぜん 4じです。', vi: '4 giờ sáng.' }
        ],
        tips: 'Ở ví dụ ニューヨークは…, 「は」 đặt sau danh từ chỉ địa điểm để biểu thị chủ đề của câu.'
      },
      {
        id: '4-2', formula: 'Động từ ます', vi: 'Thể lịch sự của động từ',
        explain: '「Động từ ます」 cấu thành vị ngữ của câu và thể hiện thái độ lịch sự của người nói đối với người nghe.',
        examples: [{ jp: 'わたしは まいにち べんきょうします。', vi: 'Tôi học hàng ngày.' }],
        tips: 'Câu động từ không cần 「です」 ở cuối.'
      },
      {
        id: '4-3', formula: 'Động từ ます／ません／ました／ませんでした', vi: 'Hiện tại - tương lai / quá khứ, khẳng định - phủ định',
        explain: '「Động từ ます」 dùng để nói về thói quen hoặc sự thật nào đó, đồng thời cũng dùng để nói về một sự việc sẽ xảy ra trong tương lai. Khẳng định: ます (hiện tại/tương lai), ました (quá khứ). Phủ định: ません (hiện tại/tương lai), ませんでした (quá khứ). Câu nghi vấn thêm 「か」 vào cuối câu, và khi trả lời nhắc lại động từ, không dùng 「そうです」 hay 「そうじゃ ありません」.',
        examples: [
          { jp: 'まいあさ 6じに おきます。', vi: 'Hàng sáng tôi dậy vào lúc 6 giờ.' },
          { jp: 'あした 6じに おきます。', vi: 'Ngày mai tôi (sẽ) dậy vào lúc 6 giờ.' },
          { jp: 'けさ 6じに おきました。', vi: 'Sáng nay tôi (đã) dậy vào lúc 6 giờ.' },
          { jp: 'きのう べんきょうしましたか。', vi: 'Hôm qua anh/chị có học không?' },
          { jp: 'はい、べんきょうしました。', vi: 'Có, hôm qua tôi có học.' },
          { jp: 'いいえ、べんきょうしませんでした。', vi: 'Không, hôm qua tôi không học.' },
          { jp: 'まいあさ なんじに おきますか。', vi: 'Hàng ngày anh/chị dậy vào lúc mấy giờ?' }
        ],
        tips: 'Hôm qua có học không? → trả lời bằng chính động từ: べんきょうしました / べんきょうしませんでした.'
      },
      {
        id: '4-4', formula: 'N(thời gian) に Động từ', vi: 'Làm gì vào lúc nào',
        explain: 'Để nói về thời điểm mà một hành động nào đó xảy ra, thêm trợ từ 「に」 vào sau danh từ chỉ thời gian. 「に」 được dùng với danh từ chỉ thời gian có con số đi kèm; không dùng trong trường hợp không có con số đi kèm. Tuy nhiên, đối với tên thứ trong tuần thì có thể dùng hoặc không dùng 「に」.',
        examples: [
          { jp: '6じはんに おきます。', vi: 'Tôi dậy vào lúc 6 giờ rưỡi.' },
          { jp: '7がつ2かに にほんへ きました。', vi: 'Tôi (đã) đến Nhật Bản ngày mồng 2 tháng 7.' },
          { jp: 'にちようびに ならへ いきます。', vi: 'Chủ nhật tôi (sẽ) đi Nara.' },
          { jp: 'きのう べんきょうしました。', vi: 'Hôm qua tôi (đã) học.' }
        ],
        tips: 'きのう, きょう, あした, けさ, まいあさ… không có con số nên không dùng 「に」.'
      },
      {
        id: '4-5', formula: 'N1 から N2 まで', vi: 'Từ N1 đến N2',
        explain: '「から」 biểu thị điểm bắt đầu của thời gian hoặc địa điểm, còn 「まで」 biểu thị điểm kết thúc của thời gian và địa điểm. 「から」 và 「まで」 không nhất thiết phải đi kèm với nhau, mà có thể được dùng riêng biệt. Có thể dùng 「です」 với 「～から」, 「～まで」 và 「～から ～までです」.',
        examples: [
          { jp: '9じから 5じまで はたらきます。', vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.' },
          { jp: 'おおさかから とうきょうまで 3じかん かかります。', vi: 'Từ Osaka đến Tokyo mất 3 tiếng.' },
          { jp: '9じから はたらきます。', vi: 'Tôi làm việc từ 9 giờ.' },
          { jp: 'ぎんこうは 9じから 3じまでです。', vi: 'Ngân hàng mở cửa từ 9 giờ đến 3 giờ.' },
          { jp: 'ひるやすみは 12じからです。', vi: 'Giờ nghỉ trưa bắt đầu từ 12 giờ.' }
        ],
        tips: 'Thời gian: 「から」 = bắt đầu, 「まで」 = kết thúc.'
      },
      {
        id: '4-6', formula: 'N1 と N2', vi: 'N1 và N2',
        explain: 'Khi nối hai danh từ với nhau thì dùng trợ từ 「と」.',
        examples: [{ jp: 'ぎんこうの やすみは どようびと にちようびです。', vi: 'Ngân hàng đóng cửa vào thứ bảy và chủ nhật.' }],
        tips: '「と」 nối danh từ với danh từ, không nối câu hay động từ.'
      },
      {
        id: '4-7', formula: 'Câu ね', vi: 'Nhỉ / nhé (đồng tình, xác nhận)',
        explain: 'Từ 「ね」 được thêm vào ở cuối câu để biểu thị sự thông cảm, đồng tình của người nói đối với người nghe. Cũng có khi 「ね」 thể hiện sự kỳ vọng của người nói vào sự đồng ý của người nghe, trong trường hợp này 「ね」 mang chức năng xác nhận (ý kiến, thái độ của người nghe).',
        examples: [
          { jp: 'まいにち 10じごろ べんきょうします。', vi: 'Hàng ngày tôi học đến khoảng 10 giờ.' },
          { jp: 'たいへんですね。', vi: 'Vất vả quá!' },
          { jp: 'やまださんの でんわばんごうは 871の 6813です。', vi: 'Số điện thoại của anh Yamada là 871-6813.' },
          { jp: '871の 6813ですね。', vi: 'Số 871-6813 nhỉ.' }
        ],
        tips: 'Dùng 「ね」 để xác nhận lại thông tin vừa nghe.'
      }
    ],
    models: [
      { jp: 'いま 4じ5ふんです。', vi: 'Bây giờ là 4 giờ 5 phút.' },
      { jp: 'わたしは 9じから 5じまで はたらきます。', vi: 'Tôi làm việc từ 9 giờ đến 5 giờ.' },
      { jp: 'あさ 6じに おきます。', vi: 'Buổi sáng tôi thức dậy vào lúc 6 giờ.' },
      { jp: 'きのう べんきょうしました。', vi: 'Tôi (đã) học hôm qua.' }
    ],
    examples: [
      { jp: 'いま なんじですか。\n…2じ10ぷんです。', vi: 'Bây giờ là mấy giờ?\n…2 giờ 10 phút.' },
      { jp: 'ぎんこうは なんじから なんじまでですか。\n…9じから 3じまでです。', vi: 'Ngân hàng mở cửa từ mấy giờ đến mấy giờ?\n…Từ 9 giờ đến 3 giờ.' },
      { jp: 'まいばん なんじに ねますか。\n…11じに ねます。', vi: 'Hàng tối anh/chị đi ngủ lúc mấy giờ?\n…Tôi đi ngủ lúc 11 giờ.' },
      { jp: 'どようびに はたらきますか。\n…いいえ、はたらきません。', vi: 'Thứ bảy anh/chị có làm việc không?\n…Không, tôi không làm việc.' },
      { jp: 'きのう べんきょうしましたか。\n…いいえ、べんきょうしませんでした。', vi: 'Hôm qua anh/chị có học không?\n…Không, tôi không học.' },
      { jp: 'IMCの でんわばんごうは なんばんですか。\n…341の 2597です。', vi: 'Số điện thoại của Công ty IMC là bao nhiêu?\n…Là 341-2597.' }
    ],
    dialogue: {
      title: 'Chỗ của chị mở cửa từ lúc mấy giờ đến lúc mấy giờ ạ?',
      lines: [
        { who: 'Nhân viên 104', jp: 'はい、104の イシダです。', vi: 'Vâng, tôi là Ishida, dịch vụ 104 đây ạ.' },
        { who: 'Karina', jp: 'すみません。やまとびじゅつかんの でんわばんごうを おねがいします。', vi: 'Xin cho tôi biết số điện thoại của Bảo tàng mỹ thuật Yamato.' },
        { who: 'Nhân viên 104', jp: 'やまとびじゅつかんですね。かしこまりました。', vi: 'Bảo tàng mỹ thuật Yamato đúng không ạ. Được rồi ạ.' },
        { who: 'Nhân viên bảo tàng', jp: 'はい、やまとびじゅつかんです。', vi: 'Vâng, Bảo tàng mỹ thuật nghe đây.' },
        { who: 'Karina', jp: 'すみません。そちらは なんじから なんじまでですか。', vi: 'Xin lỗi, chỗ của chị mở cửa từ lúc mấy giờ đến lúc mấy giờ ạ?' },
        { who: 'Nhân viên bảo tàng', jp: '9じから 4じまでです。', vi: 'Từ 9 giờ đến 4 giờ ạ.' },
        { who: 'Karina', jp: 'やすみは なんようびですか。', vi: 'Ngày nghỉ là thứ mấy ạ?' },
        { who: 'Nhân viên bảo tàng', jp: 'げつようびです。', vi: 'Thứ hai ạ.' },
        { who: 'Karina', jp: 'どうも ありがとう ございました。', vi: 'Xin cảm ơn chị.' }
      ]
    },
    reference: {
      title: 'Điện thoại & thư tín (電話・手紙)',
      text: 'Cách gọi điện thoại công cộng: ① Nhấc ống nghe. ② Đút tiền hoặc thẻ điện thoại vào. ③ Ấn số. ④ Dập máy ống nghe. ⑤ Lấy lại tiền thừa (nếu có) hoặc thẻ điện thoại.\nMáy điện thoại công cộng chỉ dùng được thẻ, hoặc các đồng xu 10 yên và 100 yên. Nếu cho đồng 100 yên vào thì máy sẽ không trả lại tiền thừa.\n\nCác số điện thoại đặc biệt:\n110 (警察署): gọi cảnh sát\n119 (消防署): gọi cứu hỏa\n117 (時報): dịch vụ hỏi giờ\n177 (天気予報): dịch vụ thông báo thời tiết\n104 (電話番号案内): dịch vụ hướng dẫn số điện thoại\n\nCách viết địa chỉ (ví dụ): 〒658-0063 兵庫県 神戸市 中央区 三宮 1-23 コウベハイツ 405号 — theo thứ tự: mã số bưu điện, tỉnh, thành phố, quận, khu phố, tên tòa nhà, số phòng.'
    }
  });
})();
