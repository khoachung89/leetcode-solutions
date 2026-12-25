const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3932, Count K-th Roots in a Range. Counting inside a range is the difference of two counts from zero, and each count is a whole-number root found by binary search with a product that stops early. Viewers play, pause, step or scrub, switch language, change speed and try random ranges.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 30, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 9, 3] },
    ex1: { name: ["Bậc 1: số nào cũng được", "Power 1: everything counts"], input: [3, 12, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const l = r(0, 60); return [l, l + r(0, 60), r(1, 5)];
  },
  code: [
    ["f(N) = số x ≥ 0 có xᵏ ≤ N        (N < 0 thì bằng 0)", "f(N) = how many x ≥ 0 have xᵏ ≤ N        (0 when N < 0)"],
    ["    tìm nhị phân x lớn nhất trong [0, max(1, N)]", "    binary search the largest x in [0, max(1, N)]"],
    ["        thử giữa:   nhân dần k lần,  dừng ngay khi vượt N", "        test mid:   multiply k times,  stop once above N"],
    ["    return x + 1", "    return x + 1"],
    ["return f(r) − f(l − 1)", "return f(r) − f(l − 1)"],
  ],

  record([l, r, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const le = (x, N) => { let p = 1; for (let i = 0; i < k; i++) { p *= x; if (p > N) return false; } return true; }, F = (N) => { const S = []; if (N < 0) return { v: 0, S, x: -1 }; let lo = 0, hi = Math.max(1, N); while (lo < hi) { const mid = Math.floor((lo + hi + 1) / 2), ok = le(mid, N); S.push({ lo, hi, mid, ok }); if (ok) lo = mid; else hi = mid - 1; } return { v: lo + 1, x: lo, S }; };
    const a = F(r), b = F(l - 1), answer = a.v - b.v, sup = String(k).replace(/\d/g, (c) => "⁰¹²³⁴⁵⁶⁷⁸⁹"[c]), top = a.x + 1, from = Math.max(0, top - 9), X = Array.from({ length: Math.min(top + 1, 10) }, (_, i) => from + i), pw = (x) => { const p = x ** k; return p < 1e9 ? p : Infinity; }, V = X.map(pw), ins = V.filter((v) => v >= l && v <= r), sv = (v) => (v === Infinity ? ">10⁹" : num(v));
    push(0, [`Lũy thừa bậc ${k}`, `Perfect powers of exponent ${k}`], [`Số đẹp là số viết được thành x${sup}. Đếm số đẹp từ <b>${num(l)}</b> đến <b>${num(r)}</b>.`, `A number is good when it equals x${sup}. Count the good ones from <b>${numE(l)}</b> to <b>${numE(r)}</b>.`], { row: true });
    push(0, ["Đếm trong đoạn", "Count inside the range"], ins.length ? [`Có <b>${num(answer)}</b> số${answer < 9 ? `: ${ins.map(num).join(", ")}` : ""}.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b>${answer < 9 ? `: ${ins.map(numE).join(", ")}` : ""}.`] : ["Không có số nào: <b>0</b>.", "There are none: <b>0</b>."], { row: true, ins: true });
    push(1, ["Thử từng số trong đoạn?", "Test each number in the range?"], ["Đoạn có thể dài <b>một tỉ</b> số. Với k = 1 thì thử từng x cũng tới một tỉ.", "The range can hold <b>a billion</b> numbers. With k = 1, even trying each x takes a billion."], { row: true });
    push(1, ["Lấy căn bằng số thập phân?", "Take the root with decimals?"], ["Căn bậc ba của 64 có thể ra <b>3,9999999999999996</b>, làm tròn xuống thành 3. Sai ngay.", "The cube root of 64 may come out as <b>3.9999999999999996</b> and round down to 3. Wrong at once."], {});
    push(2, ["Đếm từ 0 rồi trừ", "Count from 0, then subtract"], [`f(N) là số x có x${sup} ≤ N. Đáp án = <b>f(${num(r)}) − f(${num(l - 1)})</b>.`, `f(N) is how many x have x${sup} ≤ N. The answer = <b>f(${numE(r)}) − f(${numE(l - 1)})</b>.`], { row: true, lines: [0, 4] });
    a.S.slice(0, 8).forEach((s) => push(2, [`Tìm trong ${num(s.lo)} đến ${num(s.hi)}: thử ${num(s.mid)}`, `Between ${numE(s.lo)} and ${numE(s.hi)}: try ${numE(s.mid)}`], s.ok ? [`${num(s.mid)}${sup}${pw(s.mid) < 1e9 ? ` = ${num(pw(s.mid))}` : ""} ≤ ${num(r)}: được, <b>tìm số lớn hơn</b>.`, `${numE(s.mid)}${sup}${pw(s.mid) < 1e9 ? ` = ${numE(pw(s.mid))}` : ""} ≤ ${numE(r)}: fine, <b>look higher</b>.`] : [`Nhân dần đã vượt ${num(r)}: <b>tìm số nhỏ hơn</b>.`, `The product already passes ${numE(r)}: <b>look lower</b>.`], { s, lines: [1, 2] }));
    push(2, [`f(${num(r)}) = ${num(a.v)}`, `f(${numE(r)}) = ${numE(a.v)}`], [`x lớn nhất là <b>${num(a.x)}</b>. Kể cả số 0 thì có ${num(a.v)} số.`, `The largest x is <b>${numE(a.x)}</b>. Counting 0 too, that makes ${numE(a.v)}.`], { row: true, cut: r, fr: true, lines: [3] });
    push(2, [`f(${num(l - 1)}) = ${num(b.v)}`, `f(${numE(l - 1)}) = ${numE(b.v)}`], l ? [`Tìm y như vậy cho ${num(l - 1)}: x lớn nhất là <b>${num(b.x)}</b>, có ${num(b.v)} số.`, `The same search for ${numE(l - 1)}: the largest x is <b>${numE(b.x)}</b>, so ${numE(b.v)}.`] : ["Không có gì nhỏ hơn 0, nên bằng <b>0</b>.", "Nothing lies below 0, so it is <b>0</b>."], { row: true, cut: l - 1, fr: true, fl: true, lines: [0, 3] });
    end([`${num(a.v)} − ${num(b.v)} = <b>${num(answer)}</b>.`, `${numE(a.v)} − ${numE(b.v)} = <b>${numE(answer)}</b>.`], ["Khoảng <b>30</b> lần thử, mỗi lần nhân tối đa 30 lần.", "About <b>30</b> tests, each with at most 30 multiplications."], ["Đếm trong đoạn = <b>đếm tới cuối trừ đếm tới trước đầu</b>.", "Counting in a range = <b>count up to the end minus count before the start</b>."], { row: true, ins: true, fr: true, fl: true, lines: [4] });
    return { answer, steps, l, r: r, k, X, V, a, b, sup };
  },

  draw(st, g, { l, r, k, X, V, a, b, sup, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const q = (v) => (v === Infinity ? "…" : v); chips("h", [[`đoạn ${l} đến ${r}`, `range ${l} to ${r}`], `k = ${k}`], () => "g3", { size: 14 });
    if (st.row) table("t", [X, V.map(q)], (v, i, j) => { const p = V[j]; if (st.cut !== undefined) return p <= st.cut ? "g0" + (i ? "!" : "") : "-"; const on = p >= l && p <= r; return on ? "g2" + (st.ins ? "!" : "") : ""; }, { side: ["x", "x" + sup], sw: 28, max: 54, h: 40 });
    if (st.s) { const s = st.s, N = Math.max(1, r), ww = W - 40, x0 = 20, P = (v) => x0 + v / N * ww, y1 = y + 34; g.box("rail", W / 2, y1, ww, 8, { c: "line", fill: "pane", r: 4 }); g.box("live", (P(s.lo) + P(s.hi)) / 2, y1, Math.max(8, P(s.hi) - P(s.lo)), 12, { c: "g0", fill: "tint", r: 5 }); g.box("mid", P(s.mid), y1, 11, 26, { c: s.ok ? "g2" : "red", fill: "solid", r: 4 }); g.text("mt", Math.max(24, Math.min(W - 24, P(s.mid))), y1 - 24, String(s.mid), { size: 16, bold: true, c: s.ok ? "g2" : "red" }); g.text("l0", x0, y1 + 24, "0", { size: 13 }); g.text("r0", x0 + ww, y1 + 24, String(N), { size: 13, a: "middle" }); y = y1 + 40; chips("st", [[`từ ${s.lo}`, `low ${s.lo}`], [`thử ${s.mid}`, `try ${s.mid}`], [`đến ${s.hi}`, `high ${s.hi}`]], (v, i) => (i === 1 ? (s.ok ? "g2!" : "red!") : "g0")); note("sn", s.ok ? ["giữ nửa phải", "keep the right half"] : ["giữ nửa trái", "keep the left half"], { size: 13 }); }
    if (st.fr) chips("f", [`f(${r}) = ${a.v}`, ...(st.fl ? [`f(${l - 1}) = ${b.v}`.replace("(-", "(−")] : [])], (v, i) => (i ? "g1" : "g0")); if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
