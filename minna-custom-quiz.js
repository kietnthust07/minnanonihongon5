/* Móc nối: trộn câu hỏi tự soạn (lesson.quiz) vào Luyện tập / Kiểm tra. Nạp SAU minna-patch.js và các file bài. */
(function () {
  const _g = generatePracticeQuestions;
  generatePracticeQuestions = function (max, count = 8, focus = null, only = false) {
    const qs = _g(max, count, focus, only);
    if (focus) return qs;
    const extra = LESSONS.filter(l => (only ? l.n === max : l.n <= max)).flatMap(l => l.quiz || []);
    if (!extra.length) return qs;
    const k = Math.min(extra.length, Math.max(2, Math.floor(count / 3)));
    const picked = shuffleArray(extra).slice(0, k).map(q => ({ ...q, options: shuffleArray(q.options) }));
    return shuffleArray([...qs.slice(0, Math.max(0, qs.length - k)), ...picked]);
  };
})();
