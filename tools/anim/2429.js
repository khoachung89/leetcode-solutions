const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2429, Minimize XOR. Only the number of 1 bits matters. Spend them first on the highest 1 bits of num1, where each one erases a bit of the XOR; any left over go to the lowest free places, where they cost least. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers in binary.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [36, 15] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [1, 12] },
    ex1: { name: ["Không đủ bit để xoá hết", "Too few bits to erase all"], input: [25, 72] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 200), r(1, 200)];
  },
  code: [
    ["c = số bit 1 của num2,     x = 0", "c = number of 1 bits in num2,     x = 0"],
    ["với bit từ cao xuống thấp,   khi c > 0:", "for bits from high to low,   while c > 0:"],
    ["    num1 có 1 ở đó:   đặt 1 vào x,     c −= 1          (xoá được một bit)", "    num1 has a 1 there:   set it in x,     c −= 1          (erases one bit)"],
    ["với bit từ thấp lên cao,   khi c > 0:", "for bits from low to high,   while c > 0:"],
    ["    x đang có 0 ở đó:   đặt 1 vào x,     c −= 1          (chỗ rẻ nhất)", "    x has a 0 there:   set it,     c −= 1          (the cheapest place)"],
    ["trả về x", "return x"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pc = (v) => v.toString(2).split("1").length - 1, c0 = pc(b), B = Math.max(a.toString(2).length, c0, b.toString(2).length), sm = B <= 12, T = []; let x = 0, c = c0; for (let i = 30; i >= 0 && c; i--) if ((a >>> i) & 1) { x = (x | (1 << i)) >>> 0; c--; T.push({ i, x, c, er: true }); } for (let i = 0; c; i++) if (!((x >>> i) & 1)) { x = (x | (1 << i)) >>> 0; c--; T.push({ i, x, c, er: false }); } const answer = x, xr = (a ^ x) >>> 0, xb = (a ^ b) >>> 0;
    push(0, [`x có đúng ${c0} bit 1`, `x with exactly ${c0} one-bit${es(c0)}`], [`Bằng số bit 1 của ${num(b)}. Chọn x sao cho <b>x XOR ${num(a)}</b> nhỏ nhất.`, `As many as ${numE(b)} has. Choose x so that <b>x XOR ${numE(a)}</b> is smallest.`], { r2: true });
    push(0, [`Chọn x = ${num(answer)}`, `Choose x = ${numE(answer)}`], [`${num(answer)} XOR ${num(a)} = <b>${num(xr)}</b>.`, `${numE(answer)} XOR ${numE(a)} = <b>${numE(xr)}</b>.`], { x: answer });
    push(1, ["Lấy luôn num2 làm x?", "Just use num2 as x?"], xb > xr ? [`Đúng số bit, nhưng ${num(b)} XOR ${num(a)} = <b>${num(xb)}</b>, lớn hơn ${num(xr)}.`, `The bit count fits, but ${numE(b)} XOR ${numE(a)} = <b>${numE(xb)}</b>, above ${numE(xr)}.`] : ["Lần này trúng, nhưng thường thì đặt các bit chỗ khác sẽ tốt hơn.", "It works here, but usually other places are better."], { x: b, bad: xb > xr });
    push(2, ["Đặt bit 1 ở đâu có lợi nhất?", "Where does a 1 help most?"], ["Đặt vào chỗ num1 có 1 thì <b>xoá</b> được bit đó. Một bit cao <b>lớn hơn mọi bit thấp cộng lại</b>, nên xoá từ cao xuống.", "On a 1 of num1 it <b>erases</b> that bit. A high bit <b>outweighs all lower ones together</b>, so go from the top."], { x: 0, c: c0, lines: [0] });
    (sm ? T : [...T.slice(0, 4), ...T.slice(-3)]).forEach((t) => push(2, t.er ? [`Xoá bit ${t.i} của num1`, `Erase bit ${t.i} of num1`] : [`Dư bit: đặt vào vị trí ${t.i}`, `A spare one goes to place ${t.i}`], t.er ? [`Còn <b>${t.c}</b> bit phải đặt.`, `<b>${t.c}</b> left to place.`] : [`Phải thêm thì thêm ở chỗ <b>thấp nhất còn trống</b>. Còn ${t.c}.`, `If it must cost, take the <b>lowest free place</b>. ${t.c} left.`], { x: t.x, c: t.c, i: t.i, lines: t.er ? [1, 2] : [3, 4] }));
    end([`x = <b>${num(answer)}</b>.`, `x = <b>${numE(answer)}</b>.`], ["Đi qua các bit hai lần: <b>O(log V)</b>.", "Two passes over the bits: <b>O(log V)</b>."], ["Trong hệ nhị phân, <b>bit cao luôn quan trọng hơn</b>: tham lam từ trên xuống.", "In binary the <b>high bit always wins</b>: be greedy from the top."], { x: answer, lines: [5] });
    return { answer, steps, a, b, B, sm, xs: answer, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { a, b, B, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("b", ["(quá nhiều bit để vẽ)", "(too many bits to draw)"]); } else { const bt = (v) => [...v.toString(2).padStart(B, "0")], R = [bt(a)], L = [String(a)]; if (st.r2) { R.push(bt(b)); L.push(String(b)); } if (st.x != null) { R.push(bt(st.x)); L.push("x"); R.push(bt((a ^ st.x) >>> 0)); L.push("XOR"); } table("t", R, (v, i, j) => { const p = B - 1 - j; if (i === 0) return v === "1" ? "g0" + (p === st.i ? "!" : "") : ""; if (i === 1) return v === "1" ? (st.bad ? "red" : "g1") + (p === st.i ? "!" : "") : p === st.i ? "!" : ""; return v === "1" ? "red" : "-"; }, { top: Array.from({ length: B }, (_, j) => String(B - 1 - j)), side: L, sw: 36, max: 40, h: 33, size: 16 }); if (st.x != null) { const X = (a ^ st.x) >>> 0; chips("z", [...(st.c != null ? [[`còn phải đặt: ${st.c}`, `left to place: ${st.c}`]] : []), `XOR = ${X}`], (_, i) => (st.c != null && !i ? "g1" : "red"), { size: 13 }); } else note("n", ["chỉ cần đếm bit 1 của num2", "we only count the 1 bits of num2"], { size: 12.5 }); }
    if (st.done) ans([`x = ${out}`, `x = ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
