const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4070, Minimum Rotations to Dial a Number I. On a dial of ten digits, going from a to b takes |a − b| steps one way and 10 − |a − b| the other; add the shorter one for every digit. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 10 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["0192837465"] },
    ex1: { name: ["Vượt qua số 0", "Across the zero"], input: ["9090909090"] },
    ex2: { name: ["Đứng yên", "Staying put"], input: ["5555555555"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(10, () => r(0, 9)).join("")];
  },
  code: [
    "cur = total = 0",
    "for ch in s:",
    "    d = int(ch)",
    "    diff = abs(d - cur)",
    "    total += min(diff, 10 - diff)",
    "    cur = d",
    "return total",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let cur = 0, answer = 0, one = 0; const S = [];
    for (const ch of s) { const d = +ch, diff = Math.abs(d - cur), way = Math.min(diff, 10 - diff), up = (d - cur + 10) % 10 === way; one += diff; answer += way; S.push({ a: cur, d, diff, way, dir: up ? 1 : -1, tot: answer }); cur = d; }
    let plain = 0, at = 0; for (const ch of s) { let l = at, u = at, k = 0; while (l !== +ch && u !== +ch) { l = (l + 9) % 10; u = (u + 1) % 10; k++; } plain += k; at = +ch; }
    if (plain !== answer) throw new Error("recorded run differs from turning step by step");
    const st1 = (k) => `${k} step${es(k)}`;
    push(0, ["Quay lần lượt tới từng chữ số", "Turn to each digit in order"], ["Kim bắt đầu ở <b>0</b>. Mỗi bước kim sang một số kề bên, theo chiều nào cũng được. Cần ít bước nhất.", "The pointer starts at <b>0</b>. Each step moves to a neighbouring digit, either way. Use the fewest steps."], { k: -1, a: 0 });
    push(0, [`Ít nhất ${answer} bước`, `The fewest: ${st1(answer)}`], [`Đi hết cả ${s.length} chữ số tốn <b>${answer}</b> bước.`, `Dialling all ${s.length} digits takes <b>${answer}</b> step${es(answer)}.`], { k: s.length, a: +s.at(-1) });
    const w = S.reduce((p, q) => (q.diff - q.way > p.diff - p.way ? q : p), S[0]), lose = w.diff > w.way;
    push(1, ["Cái bẫy: chỉ lấy hiệu hai số", "The trap: only subtract"], lose ? [`Từ ${w.a} tới ${w.d}, |${w.a} − ${w.d}| = ${w.diff} bước. Nhưng 9 và 0 <b>kề nhau</b>: đi vòng chỉ mất ${w.way}. Chỉ lấy hiệu thì cả chuỗi thành ${one} bước, không phải ${answer}.`, `From ${w.a} to ${w.d}, |${w.a} − ${w.d}| = ${w.diff} steps. But 9 and 0 are <b>neighbours</b>: the other way takes ${w.way}. Subtracting alone gives ${one} in total, not ${answer}.`] : ["Mặt số là <b>vòng tròn</b>: 9 và 0 kề nhau. Chỉ lấy hiệu thì từ 0 tới 9 thành 9 bước, trong khi đi vòng chỉ mất 1.", "The dial is a <b>circle</b>: 9 and 0 are neighbours. Subtracting makes 0 to 9 cost 9 steps, when the other way costs 1."], lose ? { k: -1, a: w.a, d: w.d, way: w.diff, dir: -w.dir, bad: true } : { k: -1, a: 0 });
    push(1, ["Hai chiều cộng lại luôn bằng 10", "The two ways add up to 10"], ["Một chiều mất <b>diff</b> bước, chiều kia mất <b>10 − diff</b>. Lấy số nhỏ hơn. Quay xong kim luôn ở chữ số vừa quay, nên các lần quay <b>không ảnh hưởng nhau</b>.", "One way takes <b>diff</b> steps, the other <b>10 − diff</b>. Take the smaller. The pointer always ends on the digit just dialled, so the turns are <b>independent</b>."], { k: -1, a: 0 });
    S.forEach((q, k) => push(2, q.way ? [`${q.a} → ${q.d}: ${q.way} bước`, `${q.a} → ${q.d}: ${st1(q.way)}`] : [`Đang ở ${q.d} rồi: 0 bước`, `Already at ${q.d}: 0 steps`], q.way ? [`min(${q.diff}, ${10 - q.diff}) = <b>${q.way}</b>, ${q.dir > 0 ? "theo chiều kim đồng hồ" : "ngược chiều kim đồng hồ"}. Tổng: ${q.tot - q.way} + ${q.way} = <b>${q.tot}</b>.`, `min(${q.diff}, ${10 - q.diff}) = <b>${q.way}</b>, ${q.dir > 0 ? "clockwise" : "anticlockwise"}. Total: ${q.tot - q.way} + ${q.way} = <b>${q.tot}</b>.`] : [`Không phải quay. Tổng vẫn là <b>${q.tot}</b>.`, `No turning needed. The total stays <b>${q.tot}</b>.`], { ...q, k, lines: k ? [1, 2, 3, 4, 5] : [0, 1, 2, 3, 4, 5] }));
    end([`Tổng cộng <b>${answer}</b> bước.`, `<b>${answer}</b> step${es(answer)} in total.`], ["Mỗi chữ số một phép tính: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One small sum per digit: time <b>O(n)</b>, memory <b>O(1)</b>."], ["Khoảng cách trên <b>vòng tròn</b> n chỗ: min(diff, n − diff). Đừng quên chiều đi vòng.", "Distance on a <b>circle</b> of n places: min(diff, n − diff). Do not forget the way round."], { k: s.length, a: +s.at(-1), tot: answer, lines: [6] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("s", [...s], (v, i) => (i < st.k ? "g2" : i === st.k ? "g1#" : "g0"), { idx: false, max: 40, h: 34 });
    y += 4;
    const mv = st.d !== undefined, path = []; if (mv) for (let t = 0; t <= st.way; t++) path.push((st.a + st.dir * t + 100) % 10);
    const end = mv ? st.d : st.a, c = st.bad ? "red" : "g1";
    const R = ring("r", [...Array(10).keys()], (v) => (v === end ? c + "#" : path.includes(v) ? c : "g0"), { R: 92, r: 18 });
    const [px, py] = R.at(end, 62); g.line("hand", W / 2, R.cy, px, py, { c, w: 4, arrow: true });
    path.slice(1).forEach((v, t) => { const a = R.at(path[t]), b = R.at(v), d = Math.hypot(b[0] - a[0], b[1] - a[1]), q = 19 / d; g.line("p" + t, a[0] + (b[0] - a[0]) * q, a[1] + (b[1] - a[1]) * q, b[0] - (b[0] - a[0]) * q, b[1] - (b[1] - a[1]) * q, { c, w: 5 }); });
    note("m", mv ? [`${st.a} → ${st.d}: ${st.way} bước`, `${st.a} → ${st.d}: ${st.way} step${st.way === 1 ? "" : "s"}`] : [`kim ở ${end}`, `pointer at ${end}`], { size: 14.5, bold: true, c });
    note("t", st.tot !== undefined ? [`tổng: ${st.tot}`, `total: ${st.tot}`] : " ", { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
