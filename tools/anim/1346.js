const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1346, Check If N and Its Double Exist. Ask a set whether the double or the half was already seen. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash set lookup visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[10, 2, 5, 3]] },
    none: { name: ["Không có", "None"], input: [[3, 1, 7, 11]] },
    zero: { name: ["Hai số 0", "Two zeros"], input: [[4, 0, 7, 0]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(4) }, () => f(30) - 8)]; },
  code: [
    "seen = set()",
    "for x in arr:",
    "    if 2 * x in seen:  return True",
    "    if x % 2 == 0 and x // 2 in seen:  return True",
    "    seen.add(x)",
    "return False",
  ],

  record([A]) {
    const n = A.length, steps = [], show = (v) => String(v).replace("-", "−"), par = (v) => v < 0 ? `(${show(v)})` : String(v);
    // Reference answer: test every pair of places.
    let pair;
    for (let j = 0; j < n && !pair; j++) for (let i = 0; i < j; i++) if (A[i] === 2 * A[j] || A[j] === 2 * A[i]) { pair = [i, j]; break; }
    const plain = !!pair;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: 0, ...extra });

    push(0, ["Có số nào gấp đôi số khác không?", "Is some number twice another?"], ["Tìm hai <b>vị trí khác nhau</b> mà số này bằng 2 lần số kia.", "Find two <b>different places</b> where one number is twice the other."]);
    push(0, plain ? ["Ở đây là có", "Here there is"] : ["Ở đây là không", "Here there is not"], plain ? [`${show(A[pair[0]])} và ${show(A[pair[1]])}.`, `${show(A[pair[0]])} and ${show(A[pair[1]])}.`] : ["Trả về false.", "Return false."], { hit: pair });
    push(1, ["So mọi cặp?", "Compare every pair?"], [`${n * (n - 1) / 2} cặp, <b>O(n²)</b>.`, `${n * (n - 1) / 2} pair${n === 2 ? "" : "s"}, <b>O(n²)</b>.`]);
    push(1, ["Hỏi tập hợp hai câu", "Ask the set two questions"], ["Khi gặp x, bạn cặp của nó đã xuất hiện chưa? Đó là <b>2x</b>, hoặc <b>x / 2</b> nếu x chẵn. Tập hợp trả lời ngay trong <b>O(1)</b>.", "On meeting x, has its partner appeared? That is <b>2x</b>, or <b>x / 2</b> when x is even. A set answers in <b>O(1)</b>."]);

    push(2, ["Chưa gặp số nào", "Nothing seen yet"], ["Hỏi trước, thêm vào sau: nhờ vậy <b>một số 0</b> không tự ghép với mình.", "Ask first, add later: that way <b>a single 0</b> never pairs with itself."], { lines: [0] });
    const seen = new Set();
    let answer = false, hit;
    for (let j = 0; j < n; j++) { const x = A[j], dbl = seen.has(2 * x), half = x % 2 === 0 && seen.has(x / 2), i = dbl ? A.indexOf(2 * x) : half ? A.indexOf(x / 2) : -1, ask = x % 2 ? [`cần ${show(2 * x)}`, `needs ${show(2 * x)}`] : [`cần ${show(2 * x)} hoặc ${show(x / 2)}`, `needs ${show(2 * x)} or ${show(x / 2)}`]; if (i >= 0) { answer = true; hit = [i, j]; push(2, [`${show(x)}: ${ask[0]}`, `${show(x)}: ${ask[1]}`], dbl ? [`Đã gặp <b>${show(2 * x)}</b> = 2 × ${par(x)}.`, `<b>${show(2 * x)}</b> = 2 × ${par(x)} was seen.`] : [`Đã gặp <b>${show(x / 2)}</b>, và 2 × ${par(x / 2)} = ${show(x)}.`, `<b>${show(x / 2)}</b> was seen, and 2 × ${par(x / 2)} = ${show(x)}.`], { j, seen: j, hit, ask, lines: dbl ? [1, 2] : [1, 2, 3] }); break; } seen.add(x); push(2, [`${show(x)}: ${ask[0]}`, `${show(x)}: ${ask[1]}`], ["Chưa gặp. Thêm nó vào tập hợp.", "Not seen. Add it to the set."], { j, seen: j + 1, ask, lines: [1, 2, 3, 4] }); }
    if (answer !== plain) throw new Error("recorded run differs from every pair");

    const end = { seen: hit ? hit[1] : n, hit };
    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { ...end, lines: [answer ? 2 : 5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số hai câu hỏi: thời gian <b>O(n)</b>, bộ nhớ <b>O(n)</b>.", "Two questions per number: <b>O(n)</b> time, <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giống bài 1 (Two Sum): với mỗi số, biết <b>bạn cặp cần tìm</b> thì hỏi tập hợp. Hỏi trước rồi mới thêm.", "Like problem 1 (Two Sum): when you know <b>the partner you need</b>, ask a set. Ask first, then add."], end);
    return { A, show, answer, steps };
  },

  draw(st, g, { A, show }) {
    const { W } = g, n = A.length, p = Math.min(66, (W - 12) / Math.max(n, 4)), s = p - Math.min(8, p * .16), y = 48 + s / 2, y2 = y + s + 84, X = (i) => W / 2 + (i - (n - 1) / 2) * p, fit = (t) => Math.min(24, s * .48, (s - 4) / t.length * 1.7), U = [...new Set(A.slice(0, st.seen))];
    A.forEach((v, i) => { const h = st.hit?.includes(i), now = st.j === i; g.box("a" + i, X(i), y, s, s, { t: show(v), size: fit(show(v)), c: h ? "g2" : now ? "g1" : "g0", fill: h || now ? "tint" : "pane", on: now || h, dim: st.j !== undefined && i < st.j && !h && .5 }); });
    if (st.hit) { const [a, b] = st.hit; g.line("l", X(a), y - s / 2 - 8, X(b), y - s / 2 - 8, { bend: Math.min(30, 12 + (b - a) * 5), c: "g2", w: 4 }); }
    if (st.ask) g.text("ask", W / 2, y + s / 2 + 22, st.ask, { size: 18, bold: true, c: st.hit ? "g2" : "g1" });
    if (st.part > 1) { g.text("sl", W / 2, y2 - s / 2 - 13, ["đã gặp", "seen"], { size: 15, c: "soft" }); if (!U.length) g.text("no", W / 2, y2, ["(trống)", "(empty)"], { size: 16, c: "soft" }); U.forEach((v, k) => { const x = W / 2 + (k - (U.length - 1) / 2) * p, h = st.hit && A[st.hit[0]] === v; g.box("s" + k, x, y2, s, s, { t: show(v), size: fit(show(v)), r: s / 2, c: h ? "g2" : "g3", fill: "tint", on: h, from: [X(A.indexOf(v)), y] }); }); }
    g.text("floor", 0, y2 + s / 2 + 12, "");
  },
};
