const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3818, Minimum Prefix Removal to Make Array Strictly Increasing. Removing a prefix leaves a suffix, so walk left from the end while each number is smaller than the next; the place where the walk stops is the answer. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 6, 4, 4, 5, 7, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, -1, 2, 3, 3, 4, 5]] },
    ex1: { name: ["Tăng sẵn rồi", "Already increasing"], input: [[1, 2, 3, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 9), k = r(0, n - 1); let v = r(0, 3); return [arr(n, () => r(-3, 9)).map((x, i) => (i < k ? x : (v += r(1, 2))))];
  },
  code: [
    ["i = n − 1", "i = n − 1"],
    ["khi i > 0 và nums[i − 1] < nums[i]:   i −= 1", "while i > 0 and nums[i − 1] < nums[i]:   i −= 1"],
    ["return i          (cũng là số phần tử phải xóa)", "return i          (which is also how many to remove)"],
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = (v) => String(v).replace("-", "−"); let i = n - 1; const log = []; while (i > 0 && A[i - 1] < A[i]) { log.push(i - 1); i--; } const answer = i, rest = A.slice(i, i + 9).map(m).join(", ");
    push(0, ["Xóa phần đầu cho còn lại tăng dần", "Remove a prefix, leave it increasing"], ["Phần còn lại phải <b>tăng ngặt</b>: số sau luôn lớn hơn số trước. Xóa càng ít càng tốt.", "What remains must be <b>strictly increasing</b>. Remove as few as possible."], {});
    push(0, [`Phải xóa ${answer} số`, `Remove ${answer}`], [`Còn lại <b>${rest}</b>.`, `What remains: <b>${rest}</b>.`], { l: answer });
    push(1, ["Thử xóa 0, 1, 2, … số?", "Try removing 0, 1, 2, …?"], ["Mỗi lần lại kiểm tra cả phần còn lại: <b>O(n²)</b>.", "Each try rechecks the whole rest: <b>O(n²)</b>."], {});
    push(1, ["Hai số bằng nhau có được không?", "Are equal neighbours fine?"], ["Không. Tăng ngặt nghĩa là <b>phải lớn hơn hẳn</b>.", "No. Strictly increasing means <b>really larger</b>."], {});
    push(2, ["Nhìn từ cuối mảng", "Look from the end"], [`Phần còn lại là một <b>đoạn đuôi</b>. Đuôi chỉ gồm ${m(A[n - 1])} thì chắc chắn tăng.`, `What remains is a <b>tail</b>. The tail with just ${m(A[n - 1])} is surely increasing.`], { l: n - 1, lines: [0] });
    log.slice(0, 8).forEach((q) => push(2, [`${m(A[q])} < ${m(A[q + 1])}: kéo dài đuôi`, `${m(A[q])} < ${m(A[q + 1])}: extend the tail`], [`Lùi sang trái, i = <b>${q}</b>.`, `Step left: i = <b>${q}</b>.`], { l: q, at: q, lines: [1] }));
    push(2, answer ? [`${m(A[answer - 1])} không nhỏ hơn ${m(A[answer])}`, `${m(A[answer - 1])} is not less than ${m(A[answer])}`] : ["Đã tới đầu mảng", "The front is reached"], answer ? ["Đuôi không dài thêm được nữa: <b>dừng</b>.", "The tail cannot grow any more: <b>stop</b>."] : ["Cả mảng tăng ngặt, <b>không phải xóa gì</b>.", "The whole array is increasing: <b>nothing to remove</b>."], { l: answer, bad: answer ? answer - 1 : null, lines: [1] });
    end([`i = <b>${answer}</b>, đúng bằng số phần tử đứng trước đuôi.`, `i = <b>${answer}</b>, exactly the number of items before the tail.`], ["Mỗi phần tử xem <b>nhiều nhất một lần</b>.", "Each item is looked at <b>at most once</b>."], ["Xóa phần đầu tức là <b>giữ phần đuôi</b>. Đổi góc nhìn rồi đi từ cuối.", "Removing a prefix means <b>keeping a suffix</b>. Flip the view and start at the end."], { l: answer, lines: [2] });
    return { answer, steps, A, n, mn: Math.min(...A), mx: Math.max(...A) };
  },

  draw(st, g, { A, n, mn, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(52, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, H = 130, bs = y + H + 4, sz = Math.min(16, c / 2.4);
    A.forEach((v, i) => { const h = 14 + (H - 14) * (v - mn) / Math.max(1, mx - mn), cut = st.l != null && i < st.l; g.box("b" + i, X(i), bs - h / 2, c - 8, h, { r: 4, ...look(i === st.bad ? "red!" : st.l == null ? "g0" : cut ? "-" : i === st.at ? "g2!" : "g2") }); g.text("v" + i, X(i), bs + 14, String(v).replace("-", "−"), { size: sz, bold: true, c: "ink" }); g.text("i" + i, X(i), bs + 31, i, { size: 12.5 }); }); y = bs + 46;
    if (st.l != null) { const a = X(st.l) - c / 2 + 3, z = X(n - 1) + c / 2 - 3; g.box("t", (a + z) / 2, y, z - a, 5, { c: "g2", fill: "solid", r: 3 }); y += 14; chips("z", [`i = ${st.l}`], () => "g2"); } if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
