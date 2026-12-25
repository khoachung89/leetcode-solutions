const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3723, Maximize Sum of Squares of Digits. Moving one unit from a smaller digit to a larger one always raises the sum of squares. So pile everything up: as many nines as possible, then the remainder, then zeros. Viewers play, pause, step or scrub, switch language, change speed and try random digit counts and sums.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 3] },
    ex1: { name: ["Tổng quá lớn", "The sum is too large"], input: [1, 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 7), r(1, 50)];
  },
  code: [
    ["nếu sum > 9 · num:   return \"\"", "if sum > 9 · num:   return \"\""],
    ["chín = ⌊sum / 9⌋,   dư = sum mod 9", "nines = ⌊sum / 9⌋,   rest = sum mod 9"],
    ["s = chín chữ số 9", "s = that many digits 9"],
    ["nếu dư > 0:   s += dư", "if rest > 0:   s += rest"],
    ["thêm chữ số 0 cho đủ num chữ số", "append zeros up to num digits"],
    ["return s", "return s"],
  ],

  record([n, S]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const bad = S > 9 * n, q = Math.floor(S / 9), re = S % 9, answer = bad ? "" : "9".repeat(q) + (re ? re : "") + "0".repeat(n - q - (re ? 1 : 0)), sm = Math.min(n, 9), sq = (d) => d.reduce((a, v) => a + v * v, 0), f = answer.slice(0, 9).split("").map(Number), cut = answer.length > 12 ? answer.slice(0, 12) + "…" : answer, ev = Array.from({ length: sm }, (_, i) => Math.floor(S / n) + (i < S % n ? 1 : 0)), tot = 81 * q + re * re;
    push(0, [`${num(n)} chữ số có tổng ${num(S)}`, `${numE(n)} digit${es(n)} adding up to ${numE(S)}`], ["Chọn số có <b>tổng bình phương chữ số</b> lớn nhất. Bằng điểm thì lấy <b>số lớn hơn</b>.", "Choose the number whose <b>digits' squares</b> add up to the most. On a tie take the <b>larger number</b>."], { d: bad ? Array(sm).fill(9) : ev });
    push(0, bad ? ["Không có số nào: chuỗi rỗng", "No such number: empty string"] : [`Đáp án: ${cut}`, `Answer: ${cut}`], bad ? [`${num(n)} chữ số cho tổng nhiều nhất là <b>${num(9 * n)}</b>.`, `${numE(n)} digit${es(n)} add up to <b>${numE(9 * n)}</b> at most.`] : [`Tổng bình phương là <b>${num(tot)}</b>.`, `The squares add up to <b>${numE(tot)}</b>.`], { d: bad ? Array(sm).fill(9) : f });
    push(1, ["Thử mọi số?", "Try every number?"], ["Số có tới <b>200.000 chữ số</b>.", "It may have <b>200,000 digits</b>."], { d: bad ? Array(sm).fill(9) : ev });
    push(1, ["Chia đều cho công bằng?", "Spread it evenly?"], !bad && n < 10 && sq(ev) < tot ? [`Chia đều chỉ được <b>${sq(ev)}</b> điểm. Bình phương thích <b>dồn lại</b> hơn là chia ra.`, `Spreading evenly scores only <b>${sq(ev)}</b>. Squares prefer <b>piling up</b> to spreading out.`] : ["Bình phương thích <b>dồn lại</b>: 9² + 1² lớn hơn 5² + 5².", "Squares prefer <b>piling up</b>: 9² + 1² beats 5² + 5²."], { d: bad ? Array(sm).fill(9) : ev });
    if (bad) push(2, [`${num(S)} > 9 · ${num(n)}`, `${numE(S)} > 9 · ${numE(n)}`], ["Toàn chữ số 9 vẫn chưa đủ. Trả về <b>chuỗi rỗng</b>.", "Even all nines are not enough. Return <b>the empty string</b>."], { d: Array(sm).fill(9), lines: [0] });
    else { push(2, [`${num(S)} ≤ 9 · ${num(n)}: làm được`, `${numE(S)} ≤ 9 · ${numE(n)}: possible`], ["Các chữ số có đủ chỗ chứa.", "The digits have room for it."], { d: ev, lines: [0] });
    let mv = null; for (let i = 0; i < sm && !mv; i++) for (let j = sm - 1; j > i && !mv; j--) if (ev[i] < 9 && ev[j] > 0 && n < 10) mv = [i, j]; if (mv) { const e2 = [...ev]; e2[mv[0]]++; e2[mv[1]]--; push(2, ["Chuyển một đơn vị sang chữ số lớn hơn", "Move one unit to a larger digit"], [`Từ ${ev[mv[1]]} sang ${ev[mv[0]]}: điểm từ ${sq(ev)} lên <b>${sq(e2)}</b>. Lúc nào cũng tăng, cho tới khi <b>chạm 9</b>.`, `From the ${ev[mv[1]]} to the ${ev[mv[0]]}: the score goes from ${sq(ev)} to <b>${sq(e2)}</b>. It always grows, until <b>9 is reached</b>.`], { d: e2, at: mv, lines: [] }); }
    push(2, ["Vậy dồn đầy từng chữ số", "So fill digit after digit"], [`${num(S)} = 9 · ${num(q)} + ${re}: <b>${num(q)}</b> chữ số 9${re ? `, một chữ số <b>${re}</b>` : ""}.`, `${numE(S)} = 9 · ${numE(q)} + ${re}: <b>${numE(q)}</b> nine${es(q)}${re ? ` and one <b>${re}</b>` : ""}.`], { d: Array(sm).fill(0), lf: S, lines: [1] });
    let lf = S; for (let i = 0; i < Math.min(sm, q + (re ? 1 : 0)); i++) { lf -= f[i]; push(2, [`Chữ số thứ ${i + 1}: ${f[i]}`, `Digit ${i + 1}: ${f[i]}`], f[i] === 9 ? [`Đầy. Còn lại <b>${num(lf)}</b>.`, `Full. <b>${numE(lf)}</b> left.`] : ["Bỏ hết phần dư vào đây. <b>Hết</b>.", "All the rest goes here. <b>Nothing left</b>."], { d: f.map((v, j) => (j <= i ? v : 0)), at: [i], lf, lines: [f[i] === 9 ? 2 : 3] }); }
    if (n > q + (re ? 1 : 0)) push(2, ["Các chữ số còn lại là 0", "The other digits are 0"], ["Xếp giảm dần nên số cũng là <b>lớn nhất</b> trong các số cùng điểm.", "In decreasing order the number is also <b>the largest</b> among equal scores."], { d: f, z: true, lines: [4] }); else push(2, ["Đủ số chữ số rồi", "All digits are used"], ["Đang giảm dần nên cũng là <b>số lớn nhất</b>.", "They decrease, so it is also <b>the largest number</b>."], { d: f, lines: [5] }); }
    end(bad ? ["Không tồn tại: chuỗi rỗng <b>\"\"</b>.", "None exists: the empty string <b>\"\"</b>."] : [`<b>${cut}</b>`, `<b>${cut}</b>`], ["Viết ra num chữ số: <b>thời gian tuyến tính</b>.", "Writing num digits: <b>linear time</b>."], ["Hàm lồi như bình phương: muốn lớn nhất thì <b>dồn vào một chỗ</b>, nhỏ nhất thì chia đều.", "Convex functions like squares: <b>pile up</b> to maximize, spread out to minimize."], { d: bad ? Array(sm).fill(9) : f, lines: [bad ? 0 : 5] });
    return { answer, steps, n, S, cut, bad };
  },

  draw(st, g, { n, S, cut, bad }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("k", [`num = ${n}`, `sum = ${S}`], () => "g3", { size: 14 }); const m = st.d.length, c = Math.min(48, (W - 10) / m), X = (i) => W / 2 + (i - (m - 1) / 2) * c, u = 11, y0 = y + 4;
    st.d.forEach((v, i) => { const on = st.at && st.at.includes(i); for (let a = 0; a < 9; a++) g.box(`u${i}_${a}`, X(i), y0 + (8.5 - a) * u, c - 10, u - 2, { r: 2, ...look(a < v ? (v === 9 ? "g2" : "g0") : "~") }); g.box("d" + i, X(i), y0 + 9 * u + 22, c - 8, 32, { t: v, size: 18, bold: true, r: 6, ...look((bad ? "red" : v === 9 ? "g2" : v ? "g0" : "") + (on ? "!" : "")) }); }); y = y0 + 9 * u + 44;
    const s = st.d.reduce((a, v) => a + v, 0), sq = st.d.reduce((a, v) => a + v * v, 0); if (n < 10 && !st.done) chips("c", [[`tổng = ${s}`, `sum = ${s}`], [`tổng bình phương = ${sq}`, `sum of squares = ${sq}`]], (v, i) => (i ? "g1" : s === S ? "g2" : "")); if (st.done) ans(bad ? '""' : `"${cut}"`);
    g.text("floor", 0, y, "");
  },
};
