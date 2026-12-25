const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2568, Minimum Impossible OR. OR never switches a bit off, so a power of 2 can only come from itself. And if 1, 2, 4, … are all there, every number below the next power can be built. So look for the smallest missing power of 2. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[6, 1, 5, 2, 4, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 1]] },
    ex1: { name: ["Không có số 1", "No 1 in the array"], input: [[5, 3, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => [1, 2, 4, 8, 1, 2, 3, 5, 6, 7, 9, 12][r(0, 11)])];
  },
  code: [
    ["có = tập các số trong mảng", "have = set of numbers in the array"],
    ["p = 1", "p = 1"],
    ["chừng nào p nằm trong tập:   p = p × 2", "while p is in the set:   p = p × 2"],
    ["trả về p", "return p"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const H = new Set(A), n = A.length, sm = n <= 11 && A.every((v) => v < 1000); let p = 1; const T = []; while (H.has(p)) { T.push({ p, ok: true }); p *= 2; } T.push({ p, ok: false }); const answer = p, pw = T.map((t) => t.p), dec = (v) => { const L = []; for (let b = 1; b <= v; b *= 2) if (Math.floor(v / b) % 2) L.push(b); return L; }, mxb = A.filter((v) => v > p && Math.floor(v / p) % 2);
    push(0, ["Số nhỏ nhất không tạo được", "The smallest number out of reach"], ["Chọn vài số trong mảng và lấy <b>OR</b> của chúng. Số nguyên dương nhỏ nhất nào <b>không bao giờ</b> ra được?", "Pick some numbers and take their <b>OR</b>. Which smallest positive number <b>never</b> comes out?"], {});
    push(0, [`Đáp án là ${num(answer)}`, `The answer is ${numE(answer)}`], answer > 1 ? [`Mọi số từ 1 đến ${num(answer - 1)} đều tạo được.`, `All numbers from 1 to ${numE(answer - 1)} can be made.`] : ["Ngay số 1 đã không tạo được.", "Even 1 cannot be made."], { q: T.length, all: true });
    push(1, ["Thử OR của mọi cách chọn?", "Try the OR of every choice?"], ["Có tới <b>2ⁿ</b> cách chọn, n tới 100.000.", "There are up to <b>2ⁿ</b> choices, with n up to 100,000."], {});
    push(2, ["OR không bao giờ tắt bit", "OR never switches a bit off"], ["Muốn ra đúng <b>2ᵏ</b> (chỉ một bit) thì mọi số được chọn chỉ có bit đó: chính <b>2ᵏ phải có mặt</b>.", "To get exactly <b>2ᵏ</b> (one bit), every chosen number has only that bit: <b>2ᵏ itself must be there</b>."], { q: 0, lines: [0, 1] });
    T.slice(0, 12).forEach((t, i) => { const m = 2 * t.p - 1; push(2, t.ok ? [`Có ${num(t.p)} trong mảng`, `${numE(t.p)} is in the array`] : [`Không có ${num(t.p)}`, `${numE(t.p)} is missing`], t.ok ? [`Vậy tạo được mọi số <b>1 … ${num(m)}</b>${m > 1 && m < 64 ? `, như ${m} = ${dec(m).join(" OR ")}` : ""}.`, `So all of <b>1 … ${numE(m)}</b> can be made${m > 1 && m < 64 ? `, like ${m} = ${dec(m).join(" OR ")}` : ""}.`] : mxb.length ? [`Số ${num(mxb[0])} có bit ${num(t.p)} nhưng còn <b>bit khác</b>, không tắt đi được.`, `${numE(mxb[0])} has bit ${numE(t.p)} but also <b>others</b> that cannot be switched off.`] : ["Không cách chọn nào ra đúng số này.", "No choice gives exactly this number."], { q: i + 1, cur: i, ok: t.ok, lines: t.ok ? [2] : [2, 3] }); });
    end([`Nhỏ nhất không tạo được: <b>${num(answer)}</b>.`, `The smallest out of reach: <b>${numE(answer)}</b>.`], ["Dựng tập rồi tra vài chục lần: <b>O(n)</b>.", "Build the set, then a few lookups: <b>O(n)</b>."], ["Bài về OR? Xét các số <b>chỉ có một bit</b> trước.", "A puzzle about OR? Look at numbers with <b>a single bit</b> first."], { q: T.length, all: true, lines: [3] });
    return { answer, steps, A, sm, pw, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { A, sm, pw, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const q = st.q, D = pw.slice(0, 12); if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else cells("a", A, (v) => { const i = D.indexOf(v); return q == null ? "" : i >= 0 && i < q ? (i === st.cur ? "g2!" : "g2") : st.cur != null && !st.ok && v > pw[st.cur] && Math.floor(v / pw[st.cur]) % 2 ? "red-" : ""; }, { max: 44, idx: false });
    if (q != null) { note("n", ["các lũy thừa của 2:", "powers of 2:"], { size: 12.5 }); chips("p", D.map((v, i) => (i < q ? `${v} ${v === answer ? "✗" : "✓"}` : String(v))), (_, i) => (i >= q ? "~" : (D[i] === answer ? "red" : "g2") + (i === st.cur || (st.all && D[i] === answer) ? "!" : "")), { size: 14, h: 29, min: 40 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
