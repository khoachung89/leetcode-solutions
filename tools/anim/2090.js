const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2090, K Radius Subarray Averages. All windows have the same width 2k + 1, so moving the centre one step adds one number and drops one. Keep a running sum and divide it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 4, 3, 9, 1, 8, 5, 2, 6], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 4, 3, 9, 1, 8, 5, 2, 6], 3] },
    ex1: { name: ["Cửa sổ rộng hơn mảng", "Window wider than the array"], input: [[4, 8, 6], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 10), () => r(0, 20)), r(0, 3)];
  },
  code: [
    ["rộng = 2k + 1,     mọi kết quả = −1", "width = 2k + 1,     every result = −1"],
    ["nếu rộng > n:   trả về luôn", "if width > n:   return right away"],
    ["tổng = tổng rộng số đầu tiên", "sum = sum of the first width numbers"],
    ["với tâm i = k … n − k − 1:", "for centre i = k … n − k − 1:"],
    ["    nếu i > k:   tổng += nums[i + k] − nums[i − k − 1]", "    if i > k:   sum += nums[i + k] − nums[i − k − 1]"],
    ["    kết quả[i] = tổng / rộng,   làm tròn xuống", "    result[i] = sum / width,   rounded down"],
    ["trả về kết quả", "return the result"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, w = 2 * k + 1, answer = Array(n).fill(-1), S = []; if (w <= n) { let s = 0; for (let i = 0; i < w; i++) s += A[i]; for (let i = k; i < n - k; i++) { if (i > k) s += A[i + k] - A[i - k - 1]; answer[i] = Math.floor(s / w); S[i] = s; } } const sm = n <= 11 && Math.max(...A) <= 999, c = Math.max(0, n - w + 1);
    push(0, ["Trung bình quanh mỗi vị trí", "The average around each place"], [`Lấy ${num(k)} số bên trái, ${num(k)} số bên phải và chính nó: <b>${num(w)} số</b>. Chia, làm tròn xuống. Thiếu chỗ thì ghi −1.`, `Take ${numE(k)} on the left, ${numE(k)} on the right and itself: <b>${numE(w)} number${es(w)}</b>. Divide, round down. No room gives −1.`], c && sm ? { i: k } : {});
    push(0, [c ? `${num(c)} vị trí đủ chỗ` : "Không vị trí nào đủ chỗ", c ? `${numE(c)} place${es(c)} with enough room` : "No place has enough room"], ["Hàng dưới là kết quả.", "The lower row is the result."], { f: n, all: true });
    push(1, ["Cộng lại từng cửa sổ?", "Add up every window afresh?"], [`Mỗi vị trí ${num(w)} phép cộng: <b>O(n × k)</b>, tới 10¹⁰. Hai cửa sổ cạnh nhau <b>gần như giống hệt</b>.`, `${numE(w)} addition${es(w)} per place: <b>O(n × k)</b>, up to 10¹⁰. Neighbouring windows are <b>almost identical</b>.`], {});
    if (!c) push(2, [`Rộng ${num(w)} > ${num(n)} số`, `Width ${numE(w)} > ${numE(n)} number${es(n)}`], ["Cửa sổ không lọt vào mảng: tất cả là −1.", "The window does not fit: everything is −1."], { f: n, all: true, lines: [0, 1] }); else if (sm) { push(2, [`Cửa sổ đầu tiên, tâm ${k}`, `The first window, centre ${k}`], [`Cộng ${w} số đầu: ${S[k]}. ${S[k]} / ${w} làm tròn xuống = <b>${answer[k]}</b>.`, `Add the first ${w}: ${S[k]}. ${S[k]} / ${w} rounded down = <b>${answer[k]}</b>.`], { i: k, f: k + 1, s: S[k], lines: [0, 2, 5] }); for (let i = k + 1; i < n - k; i++) push(2, [`Trượt sang tâm ${i}`, `Slide to centre ${i}`], [`Thêm ${A[i + k]}, bỏ ${A[i - k - 1]}: tổng ${S[i]}. Chia ${w} được <b>${answer[i]}</b>.`, `Add ${A[i + k]}, drop ${A[i - k - 1]}: sum ${S[i]}. Over ${w} gives <b>${answer[i]}</b>.`], { i, f: i + 1, s: S[i], mv: true, lines: [3, 4, 5] }); } else push(2, ["Thêm một số, bỏ một số", "Add one, drop one"], ["Tổng có thể tới 10¹⁰: cần <b>số 64 bit</b>.", "The sum can reach 10¹⁰: use a <b>64-bit number</b>."], { f: n, all: true, lines: [2, 3, 4, 5] });
    end([c ? `Có <b>${num(c)}</b> giá trị trung bình, còn lại −1.` : "Tất cả là <b>−1</b>.", c ? `<b>${numE(c)}</b> average${es(c)}, the rest −1.` : "Everything is <b>−1</b>."], ["Mỗi số vào và ra một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["Cửa sổ cùng độ rộng? <b>Trượt và cập nhật tổng</b>, đừng cộng lại. Tổng cần 64 bit.", "Windows of equal width? <b>Slide and update the sum</b>. It needs 64 bits."], { f: n, all: true, lines: [6] });
    return { answer, steps, A: sm ? A : [], k, w, n, c, sm, out: num(c), outE: numE(c), answer };
  },

  draw(st, g, { A, k, w, n, c, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const s = Math.min(44, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * s, y1 = y + 34, y2 = y1 + 84; if (st.i != null) { g.box("wn", X(st.i), y1, s * w, 52, { t: "", r: 8, c: "g0", fill: "tint", layer: 0 }); g.line("dn", X(st.i), y1 + 27, X(st.i), y2 - 21, { c: "g0", w: 2.6, arrow: true, layer: 2 }); } A.forEach((v, i) => { const add = st.mv && i === st.i + k, del = st.mv && i === st.i - k - 1; g.box("a" + i, X(i), y1, s - 6, 36, { t: String(v), size: s < 32 ? 13.5 : 16, bold: true, r: 6, c: add ? "g2" : del ? "red" : st.i === i ? "g0" : "line", fill: add ? "tint" : "pane", dash: del, on: add || st.i === i, ink: del ? "red" : "ink" }); if (add || del) g.text("s" + i, X(i), y1 + 36, add ? "+" : "−", { size: 17, bold: true, c: add ? "g2" : "red" }); const ed = i < k || i >= n - k, on = st.f != null && (st.all || (!ed && i < st.f)), cur = st.i === i && st.f != null; if (st.f != null) g.box("r" + i, X(i), y2, s - 6, 36, { t: ed ? "−1" : on ? String(answer[i]) : "", size: s < 32 ? 13.5 : 16, bold: true, r: 6, c: ed ? "soft" : on ? "g2" : "line", fill: ed ? "none" : on ? "tint" : "none", dash: !ed && !on, on: cur, ink: ed ? "soft" : "ink" }); }); y = y2 + 28; if (st.s != null) chips("c", [[`tổng: ${st.s}`, `sum: ${st.s}`], `${st.s} / ${w} → ${answer[st.i]}`], (v, i) => (i ? "g2" : "g0"), { size: 14, h: 27 }); }
    if (st.done) ans(c ? [`${out} trung bình`, `${outE} average${c === 1 ? "" : "s"}`] : ["toàn −1", "all −1"]);
    g.text("floor", 0, y, "");
  },
};
