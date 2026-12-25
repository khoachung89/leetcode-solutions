const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2594, Minimum Time to Repair Cars. Turn the question round: how many cars are finished within t minutes? Each mechanic repairs the largest k with r × k² ≤ t (small squares). More time never means fewer cars, so halve the range of t. Viewers play, pause, step or scrub, switch language, change speed and try random a few mechanics and up to 10 cars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 1], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 3, 1], 10] },
    ex1: { name: ["Mọi thợ như nhau", "All mechanics alike"], input: [[3, 3], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 4), () => r(1, 6)), r(1, 10)];
  },
  code: [
    ["thấp = 1,     cao = hạng nhỏ nhất × số xe²", "low = 1,     high = smallest rank × cars²"],
    ["chừng nào thấp < cao:", "while low < high:"],
    ["    t = giữa thấp và cao", "    t = halfway between low and high"],
    ["    sửa được = tổng ⌊√(t / r)⌋ của mọi thợ", "    repaired = sum of ⌊√(t / r)⌋ over all mechanics"],
    ["    đủ xe:   cao = t;     thiếu:   thấp = t + 1", "    enough:   high = t;     too few:   low = t + 1"],
    ["trả về thấp", "return low"],
  ],

  record([R, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length, mn = R.reduce((a, b) => Math.min(a, b)), rt = (v) => { let k = Math.floor(Math.sqrt(v)); while (k * k > v) k--; while ((k + 1) * (k + 1) <= v) k++; return k; }, f = (t) => R.map((r0) => rt(Math.floor(t / r0))), sm = n <= 6 && c <= 12, top = mn * c * c; let lo = 1, hi = top; const T = []; while (lo < hi) { const t = lo + Math.floor((hi - lo) / 2), K = f(t), s = K.reduce((a, b) => a + b, 0), ok = s >= c; if (ok) hi = t; else lo = t + 1; T.push({ t, K: sm ? K : null, s, ok, z: [lo, hi] }); } const answer = lo, best = f(answer), ev = Math.ceil(c / n), et = R.reduce((a, r0, i) => Math.max(a, r0 * (Math.floor(c / n) + (i < c % n ? 1 : 0)) ** 2), 0);
    push(0, [`Sửa ${num(c)} xe cho xong sớm nhất`, `Repair ${numE(c)} car${es(c)} as soon as possible`], ["Thợ hạng r sửa k xe mất <b>r × k²</b> phút. Mọi thợ làm cùng lúc.", "A mechanic of rank r needs <b>r × k²</b> minutes for k cars. All work at the same time."], { K: sm ? R.map(() => 0) : null });
    push(0, [`Ít nhất ${num(answer)} phút`, `At least ${numE(answer)} minute${es(answer)}`], ["Mỗi ô vuông là một xe sửa xong.", "Each square is a finished car."], { K: sm ? best : null, t: answer, ok: true });
    push(1, ["Chia đều cho các thợ?", "Split the cars evenly?"], et > answer ? [`Thợ chậm nhất làm xong sau <b>${num(et)}</b> phút, lâu hơn ${num(answer)}.`, `The slowest needs <b>${numE(et)}</b> minutes, longer than ${numE(answer)}.`] : ["Ở đây vừa đúng, nhưng thợ chậm thường nên sửa <b>ít hơn</b>.", "It works here, but slow mechanics should usually get <b>fewer</b>."], { K: sm ? R.map((_, i) => Math.floor(c / n) + (i < c % n ? 1 : 0)) : null, even: true });
    push(2, ["Hỏi ngược: t phút sửa mấy xe?", "Ask: how many cars in t minutes?"], ["Dễ tính: mỗi thợ được <b>⌊√(t / r)⌋</b> xe. t càng lớn thì càng nhiều xe, nên <b>chia đôi</b> khoảng t.", "Easy: each finishes <b>⌊√(t / r)⌋</b>. More time means more cars, so <b>halve</b> the range of t."], { K: sm ? R.map(() => 0) : null, z: [1, top], lines: [0] });
    if (sm && T.length <= 9) T.forEach((t) => push(2, [`t = ${t.t}: được ${t.s} xe`, `t = ${t.t}: ${t.s} car${es(t.s)}`], t.ok ? [`Đủ ${c}. Thử ngắn hơn: còn [${t.z[0]}, ${t.z[1]}].`, `Enough for ${c}. Try less: [${t.z[0]}, ${t.z[1]}] left.`] : [`Chưa đủ ${c}. Cần lâu hơn: còn [${t.z[0]}, ${t.z[1]}].`, `Short of ${c}. Need more: [${t.z[0]}, ${t.z[1]}] left.`], { ...t, sum: true, lines: [2, 3, 4] })); else push(2, [`Chia đôi ${T.length} lần`, `Halve ${T.length} time${es(T.length)}`], [`Còn lại <b>${num(answer)}</b>.`, `<b>${numE(answer)}</b> remains.`], { lines: [1, 2, 3, 4] });
    end([`Sớm nhất: <b>${num(answer)}</b> phút.`, `Soonest: <b>${numE(answer)}</b> minute${es(answer)}.`], ["Mỗi lần thử duyệt n thợ: <b>O(n log(r · c²))</b>.", "Each guess visits n mechanics: <b>O(n log(r · c²))</b>."], ["\"Ít nhất bao lâu?\" khó thì hỏi <b>\"ngần này có đủ không?\"</b> rồi chia đôi.", "\"How little is enough?\" is hard; ask <b>\"is this enough?\"</b> and halve."], { K: sm ? best : null, t: answer, ok: true, lines: [5] });
    return { answer, steps, R, c, sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { R, c, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const cw = Math.min(20, (W - 160) / 9), x0 = Math.max(74, W / 2 - 120), hh = 30; R.forEach((q, i) => { const yy = y + 16, k = st.K ? st.K[i] : 0; g.text("r" + i, x0 - 10, yy, g.t([`hạng ${q}`, `rank ${q}`]), { size: 13, c: "soft", a: "end" }); g.line("b" + i, x0, yy + 13, x0 + cw * 9.3, yy + 13, { c: "soft", w: 1 }); for (let z = 0; z < Math.min(k, 9); z++) g.box(`c${i}_${z}`, x0 + cw * (z + 0.55), yy, cw - 4, cw - 4, { r: 3, c: st.even ? "red" : st.ok ? "g2" : "g1", fill: "tint" }); if (k > 0) g.text("t" + i, x0 + cw * Math.min(k, 9) + 8, yy, g.t([`${k > 9 ? `${k} xe, ` : ""}${q * k * k} phút`, `${k > 9 ? `${k} cars, ` : ""}${q * k * k} min`]), { size: 12, c: "soft", a: "start" }); y += hh; }); y += 6; const Lx = []; if (st.sum) { Lx.push([`t = ${st.t}`, "g3"], [g.t([`${st.s} xe, cần ${c}`, `${st.s} of ${c} cars`]), st.ok ? "g2!" : "red!"]); } if (st.z) Lx.push([g.t([`còn ${st.z[0]} … ${st.z[1]}`, `left ${st.z[0]} … ${st.z[1]}`]), ""]); if (Lx.length) chips("z", Lx.map((q) => q[0]), (_, i) => Lx[i][1], { size: 13 }); }
    if (st.done) ans([`${out} phút`, `${outE} min`]);
    g.text("floor", 0, y, "");
  },
};
