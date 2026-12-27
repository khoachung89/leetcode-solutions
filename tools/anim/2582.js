const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2582, Pass the Pillow. One sweep from end to end takes n - 1 seconds. Divide the time by that: the quotient tells the direction, the remainder tells how far the pillow has gone in the current sweep. Viewers play, pause, step or scrub, switch language, change speed and try random line lengths and times.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5, 15] },
    ex1: { name: ["Chưa tới cuối hàng", "Not at the end yet"], input: [6, 3] },
    ex2: { name: ["Vừa trọn các lượt", "Whole sweeps only"], input: [5, 8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 7); return [n, r(1, (n - 1) * 4 + 2)];
  },
  code: [
    "sweeps, step = divmod(time, n - 1)",
    "if sweeps % 2 == 0:",
    "    return 1 + step",
    "return n - step",
  ],

  record([n, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = n - 1, q = Math.floor(t / m), d = t % m, answer = q % 2 ? n - d : 1 + d; let p = 1, dir = 1; for (let i = 0; i < t; i++) { if (p + dir < 1 || p + dir > n) dir = -dir; p += dir; }
    if (p !== answer) throw new Error("recorded run differs from passing it second by second");
    const sec = (x) => `${numE(x)} second${es(x)}`, sw = (x) => `${numE(x)} sweep${es(x)}`, q2 = Math.floor(t / n), d2 = t % n, w2 = q2 % 2 ? n - d2 : 1 + d2;
    push(0, [`Gối ở đâu sau ${num(t)} giây?`, `Where is the pillow after ${sec(t)}?`], [`${num(n)} người đứng thành hàng, gối ở người 1. Mỗi giây chuyền sang người kế bên. Tới cuối hàng thì <b>quay lại</b>.`, `${numE(n)} people stand in line, and person 1 has the pillow. Each second it moves to the next person. At the end of the line it <b>turns back</b>.`], { p: 1 });
    push(0, [`Đáp án: người ${num(answer)}`, `The answer: person ${numE(answer)}`], q ? [`Gối đi trọn ${num(q)} lượt${d ? `, rồi thêm ${num(d)} bước` : ", vừa hết giờ"}.`, `It makes ${sw(q)}${d ? `, then ${numE(d)} more step${es(d)}` : ", and the time is up"}.`] : [`Gối mới đi ${num(d)} bước, chưa tới cuối hàng.`, `It has made only ${numE(d)} step${es(d)} and has not reached the end.`], { p: answer, fin: 1 });
    push(1, [`Chia thời gian cho ${num(n)} người?`, `Divide the time by the ${numE(n)} people?`], [`Hàng có ${num(n)} người nhưng chỉ có <b>${num(m)} lần chuyền</b> từ đầu tới cuối. ${w2 !== answer ? `Chia cho ${num(n)} thì ra người ${num(w2)}, sai.` : `Chia cho ${num(n)} là lệch dần sau mỗi lượt.`}`, `There are ${numE(n)} people but only <b>${numE(m)} passes</b> from end to end. ${w2 !== answer ? `Dividing by ${numE(n)} gives person ${numE(w2)}, which is wrong.` : `Dividing by ${numE(n)} drifts off with every sweep.`}`], { p: 1, gaps: 1 });
    push(1, ["Đi hết hàng một lần là một lượt", "One trip along the line is one sweep"], [`Mỗi lượt đúng ${num(m)} giây. Khỏi chuyền từng giây: <b>chia ${num(t)} cho ${num(m)}</b> là biết đã đi mấy lượt và còn dư mấy bước.`, `Every sweep takes exactly ${sec(m)}. No need to go second by second: <b>divide ${numE(t)} by ${numE(m)}</b> to get the sweeps done and the steps left.`], { p: 1, gaps: 1 });
    push(2, [`${num(t)} = ${num(q)} × ${num(m)} + ${num(d)}`, `${numE(t)} = ${numE(q)} × ${numE(m)} + ${numE(d)}`], [q ? `${num(q)} lượt trọn${d ? `, dư ${num(d)} giây` : ", không dư"}.` : "Chưa đủ một lượt nào.", q ? `${sw(q)} in full${d ? `, with ${sec(d)} left` : ", with nothing left"}.` : "Not even one full sweep."], { p: 1, k: -1, lines: [0] });
    if (q <= 6) for (let i = 0; i < q; i++) push(2, i % 2 ? [`Lượt ${i + 1}: từ người ${num(n)} về người 1`, `Sweep ${i + 1}: person ${numE(n)} back to person 1`] : [`Lượt ${i + 1}: từ người 1 tới người ${num(n)}`, `Sweep ${i + 1}: person 1 to person ${numE(n)}`], [`Đã qua ${num((i + 1) * m)} giây.`, `${sec((i + 1) * m)} gone.`], { p: i % 2 ? 1 : n, fr: i % 2 ? n : 1, k: i, lines: [0] });
    if (q) push(2, q % 2 ? [`${num(q)} là số lẻ: gối ở cuối hàng`, `${numE(q)} is odd: the pillow is at the far end`] : [`${num(q)} là số chẵn: gối về người 1`, `${numE(q)} is even: the pillow is back at person 1`], q % 2 ? [`Từ người ${num(n)}, gối sẽ đi sang <b>trái</b>.`, `From person ${numE(n)} it goes <b>left</b>.`] : ["Từ người 1, gối sẽ đi sang <b>phải</b>.", "From person 1 it goes <b>right</b>."], { p: q % 2 ? n : 1, k: q - 1, lines: [1] });
    const base = q % 2 ? n : 1, sg = q % 2 ? -1 : 1, L = q % 2 ? [3] : [1, 2];
    if (d && d <= 8) for (let i = 1; i <= d; i++) push(2, [`Bước dư ${i}: tới người ${num(base + sg * i)}`, `Extra step ${i}: to person ${numE(base + sg * i)}`], i < d ? [`Còn ${d - i} giây.`, `${sec(d - i)} left.`] : [`Hết giờ. ${q % 2 ? `${num(n)} − ${num(d)}` : `1 + ${num(d)}`} = <b>${num(answer)}</b>.`, `Time is up. ${q % 2 ? `${numE(n)} − ${numE(d)}` : `1 + ${numE(d)}`} = <b>${numE(answer)}</b>.`], { p: base + sg * i, fr: base + sg * (i - 1), k: q, lines: L });
    else push(2, d ? [`Thêm ${num(d)} bước`, `${numE(d)} more steps`] : ["Không dư giây nào", "No seconds left over"], [`Gối ở người <b>${num(answer)}</b>.`, `The pillow is with person <b>${numE(answer)}</b>.`], { p: answer, k: d ? q : q - 1, lines: L });
    end([`Sau ${num(t)} giây, gối ở <b>người ${num(answer)}</b>.`, `After ${sec(t)} the pillow is with <b>person ${numE(answer)}</b>.`], ["Một phép chia: <b>O(1)</b>. Chuyền từng giây thì tốn O(time).", "One division: <b>O(1)</b>. Going second by second would be O(time)."], ["Đi qua đi lại đều đặn? Chia thành các <b>lượt bằng nhau</b>: thương cho chiều đi, số dư cho vị trí.", "Something going back and forth steadily? Cut it into <b>equal sweeps</b>: the quotient gives the direction, the remainder the place."], { p: answer, fin: 1, lines: L });
    return { answer, steps, n, t, m, q, d };
  },

  draw(st, g, { n, t, m, q, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (n > 14) note("b", ["(hàng dài quá, không vẽ)", "(the line is too long to draw)"]); else {
      y += 34;
      const R = cells("c", Array.from({ length: n }, (_, i) => String(i + 1)), (v, i) => (i + 1 === st.p ? (st.fin ? "g2#" : "g1#") : "g0"), { max: 56, h: 44, idx: false, size: 20 });
      const pw = 58, px = Math.max(pw / 2 + 2, Math.min(W - pw / 2 - 2, R.X(st.p - 1)));
      g.box("pil", px, R.y - 38, pw, 24, { t: ["gối", "pillow"], size: 14, bold: true, r: 11, c: st.fin ? "g2" : "g1", ink: "ink", fill: "tint" });
      if (st.fr) g.line("mv", R.X(st.fr - 1), R.y + 34, R.X(st.p - 1), R.y + 34, { arrow: true, c: "g1", w: 3 });
      if (st.gaps) for (let i = 0; i < m; i++) { const x = (R.X(i) + R.X(i + 1)) / 2; g.line("gp" + i, R.X(i) + 6, R.y + 30, R.X(i + 1) - 6, R.y + 30, { c: "g3", w: 2.5, arrow: true }); g.text("gt" + i, x, R.y + 44, String(i + 1), { size: 13, c: "g3", bold: true }); }
      y += 32;
    }
    if (q <= 6 && st.k !== undefined) {
      note("h", [`${t} giây cắt thành từng lượt`, `${t} second${t === 1 ? "" : "s"}, cut into sweeps`], { size: 13.5 });
      chips("s", [...Array(q).fill(0).map((_, i) => (i % 2 ? "← " + m : m + " →")), ...(d ? [[`dư ${d}`, `${d} left`]] : [])], (v, i) => (i === st.k ? (i === q ? "g1#" : "g3#") : i < st.k ? "g3" : "line"), { min: 48, h: 30, size: 14.5 });
    }
    if (st.done) ans([`người ${answer}`, `person ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
