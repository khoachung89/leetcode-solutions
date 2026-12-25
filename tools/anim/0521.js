const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 521, Longest Uncommon Subsequence I. A whole string can never hide inside a different string that is not longer, so the longer length is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random pairs. It reads like a proof by picture.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aba", "cdc"] },
    longer: { name: ["Khác độ dài", "Different lengths"], input: ["abc", "abcde"] },
    same: { name: ["Giống hệt nhau", "Identical"], input: ["aaa", "aaa"] },
  },
  random() { const f = () => Array.from({ length: 1 + Math.floor(Math.random() * 6) }, () => "ab"[Math.floor(Math.random() * 2)]).join(""), a = f(); return [a, Math.random() < .2 ? a : f()]; },
  code: [
    "if a == b:",
    "    return -1",
    "return max(len(a), len(b))",
  ],

  record([a, b]) {
    const inside = (s, t) => { let k = 0; for (const c of t) if (c === s[k]) k++; return k === s.length; }, steps = [];
    // Reference answer: try every subsequence of both strings when they are short enough.
    let plain = -1;
    if (a.length + b.length <= 16) [[a, b], [b, a]].forEach(([s, t]) => { for (let m = 1; m < 1 << s.length; m++) { const sub = [...s].filter((_, k) => m >> k & 1).join(""); if (sub.length > plain && !inside(sub, t)) plain = sub.length; } });
    else plain = a === b ? -1 : Math.max(a.length, b.length);
    const same = a === b, win = a.length >= b.length ? "a" : "b", W1 = win === "a" ? a : b, W2 = win === "a" ? b : a, push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    let hit = 0;
    const links = [];
    [...W2].forEach((c, k) => { if (hit < W1.length && c === W1[hit]) { links.push([hit, k]); hit++; } });

    push(0, ["Dãy con dài nhất chỉ một bên có", "The longest subsequence only one side has"], ["Dãy con: xóa bớt vài chữ, giữ nguyên thứ tự. Cần dãy con của <b>một</b> chuỗi mà <b>không phải</b> dãy con của chuỗi kia.", "A subsequence: delete some letters, keep the order. Find one that belongs to <b>one</b> string but <b>not</b> to the other."]);
    push(0, same ? ["Ở đây không có: −1", "Here there is none: −1"] : [`Ở đây dài ${plain}`, `Here its length is ${plain}`], same ? ["Mọi dãy con của chuỗi này cũng là của chuỗi kia.", "Every subsequence of one is also one of the other."] : [`Đó là cả chuỗi <b>${W1}</b>.`, `It is the whole string <b>${W1}</b>.`], { goal: true });
    push(1, ["Thử mọi dãy con?", "Try every subsequence?"], [`Chuỗi dài n có <b>2<sup>n</sup></b> dãy con. Với n = 100 thì không bao giờ xong.`, `A string of length n has <b>2<sup>n</sup></b> of them. For n = 100 that never ends.`]);
    push(1, ["Lấy luôn cả chuỗi thì sao?", "What about the whole string?"], ["Cả chuỗi cũng là một dãy con của chính nó, và <b>không có dãy con nào dài hơn</b>. Chỉ cần hỏi: nó có nằm trong chuỗi kia không?", "The whole string is a subsequence of itself, and <b>none is longer</b>. Just ask: does it hide in the other string?"]);

    push(2, ["Hai chuỗi có giống nhau không?", "Are the two strings equal?"], same ? ["<b>Giống hệt</b>. Chuỗi này có dãy con nào thì chuỗi kia có dãy đó.", "<b>Identical</b>. Whatever one has, the other has too."] : ["<b>Khác nhau</b>. Vậy chắc chắn có đáp án.", "<b>Different</b>. So there must be an answer."], { cmp: true, lines: same ? [0, 1] : [0] });
    let answer = -1;
    if (!same) {
      push(2, [`Chọn chuỗi ${a.length === b.length ? "nào cũng được: " : "dài hơn: "}${W1}`, `Take ${a.length === b.length ? "either one: " : "the longer one: "}${W1}`], a.length === b.length ? ["Hai chuỗi dài bằng nhau.", "They have the same length."] : [`${W1.length} chữ so với ${W2.length} chữ.`, `${W1.length} letter${W1.length === 1 ? "" : "s"} against ${W2.length}.`], { pick: true, lines: [2] });
      push(2, [`Thử giấu ${W1} vào ${W2}`, `Try to hide ${W1} in ${W2}`], W1.length > W2.length ? [`Ghép được ${hit} chữ. ${W2} <b>không đủ chỗ</b> cho ${W1.length} chữ.`, `${hit} letter${hit === 1 ? "" : "s"} matched. ${W2} <b>has no room</b> for ${W1.length}.`] : [`Ghép được ${hit} trên ${W1.length} chữ. Cùng độ dài thì phải <b>khớp từng chữ một</b>, mà hai chuỗi lại khác nhau.`, `${hit} of ${W1.length} matched. With equal lengths <b>every letter would have to match</b>, but the strings differ.`], { pick: true, links, lines: [2] });
      answer = W1.length;
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every subsequence");

    push(3, ["Xong", "Done"], [`Trả về <b>${same ? "−1" : answer}</b>.`, `Return <b>${same ? "−1" : answer}</b>.`], { goal: true, lines: [same ? 1 : 2] });
    push(3, ["Chi phí", "Cost"], ["So sánh hai chuỗi: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Comparing the strings: <b>O(n)</b> time, <b>O(1)</b> memory."], { goal: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tên bài nghe rất khó, nhưng hãy thử <b>ứng viên lớn nhất</b> trước. Đôi khi nó đúng luôn.", "The name sounds hard, but try <b>the largest candidate</b> first. Sometimes it simply works."], { goal: true });
    return { a, b, win, same, answer, steps };
  },

  draw(st, g, { a, b, win, same }) {
    const { W } = g, n = Math.max(a.length, b.length, 4), p = Math.min(58, (W - 40) / n), c = p - Math.min(5, p * .12), X = (k) => W / 2 + 14 + (k - (n - 1) / 2) * p, ys = { a: 38, b: 158 }, other = win === "a" ? "b" : "a";
    [["a", a, "g0"], ["b", b, "g1"]].forEach(([name, s, tone]) => {
      g.text("l" + name, X(0) - p / 2 - 14, ys[name], name, { size: 18, bold: true, c: tone });
      [...s].forEach((ch, k) => {
        const good = !same && (st.goal || st.pick) && name === win, eq = st.cmp && a[k] === b[k], linked = st.links?.some(([i, j]) => name === win ? i === k : j === k), lost = st.links && name === win && !linked;
        g.box(name + k, X(k), ys[name], c, c, { t: ch, size: c * .5, c: lost ? "red" : linked || good || eq ? "g2" : st.cmp ? "red" : tone, fill: good || linked || eq ? "tint" : "pane", on: lost, dim: st.pick && name !== win && !linked && .5 });
      });
    });
    if (st.cmp) for (let k = 0; k < Math.max(a.length, b.length); k++) { const eq = a[k] === b[k]; g.text("q" + k, X(k), 98, eq ? "=" : "≠", { size: Math.min(22, p * .6), bold: true, c: eq ? "g2" : "red" }); }
    if (st.links) st.links.forEach(([i, j]) => g.line("m" + i, X(i), ys[win] + (win === "a" ? 1 : -1) * (c / 2 + 4), X(j), ys[other] + (win === "a" ? -1 : 1) * (c / 2 + 4), { c: "g2", w: 3 }));
    g.text("floor", 0, 200, "");
  },
};
