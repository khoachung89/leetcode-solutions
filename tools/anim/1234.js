const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1234, Replace the Substring for Balanced String. What happens inside the replaced piece is up to us, so look at the outside: it works when no letter appears there more than n/4 times. A sliding window finds the shortest piece. Viewers play, pause, step or scrub, switch language, change speed and try random strings of Q, W, E, R.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["WQWRQQQW"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["QQQW"] },
    ex1: { name: ["Đã cân bằng", "Already balanced"], input: ["QWER"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [Array.from({ length: 4 * r(1, 3) }, () => "QQWER"[r(0, 4)]).join("")];
  },
  code: [
    ["đếm từng chữ ở ngoài cửa sổ          (lúc đầu là cả chuỗi)", "count every letter outside the window          (at first the whole string)"],
    ["không chữ nào quá n / 4:     trả về 0", "no letter above n / 4:     return 0"],
    ["với từng phải:     chữ s[phải] vào cửa sổ          (đếm ngoài giảm 1)", "for each right:     s[right] enters the window          (outside count goes down)"],
    ["    khi không chữ nào ở ngoài quá n / 4:", "    while no outside letter is above n / 4:"],
    ["        ghi lại độ dài cửa sổ nếu ngắn hơn", "        record the window length if shorter"],
    ["        chữ s[trái] ra khỏi cửa sổ,     trái + 1", "        s[left] leaves the window,     left + 1"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, q = n / 4, K = "QWER", C = [0, 0, 0, 0], T = []; [...s].forEach((c) => C[K.indexOf(c)]++); const C0 = [...C], ok = () => C.every((v) => v <= q); let answer = n, l = 0, bw = null; const bal = ok(); if (bal) answer = 0; else for (let i = 0; i < n; i++) { C[K.indexOf(s[i])]--; if (!ok()) { T.push({ l, r: i, C: [...C], ok: 0, b: answer }); continue; } T.push({ l, r: i, C: [...C], ok: 1, len: i - l + 1 }); while (l < n && ok()) { if (i - l + 1 < answer) { answer = i - l + 1; bw = [l, i]; } C[K.indexOf(s[l])]++; l++; } T.push({ l, r: i, C: [...C], ok: 2, b: answer }); } const sm = n <= 12, X = [...K].filter((_, i) => C0[i] > q).map((c) => c + ": " + C0[K.indexOf(c)]).join(", "), ov = (c) => [...K].filter((_, i) => c[i] > q).join(", "); let sh = T; if (T.length > 13) sh = T.filter((t, i) => t.ok || (T[i + 1] && T[i + 1].ok === 1) || i < 2).slice(0, 13);
    push(0, ["Thay một đoạn để bốn chữ đều nhau", "Replace a piece to even out four letters"], [`Mỗi chữ Q, W, E, R phải xuất hiện đúng <b>${num(q)}</b> lần. Đoạn thay viết gì cũng được. Đoạn <b>ngắn nhất</b> dài bao nhiêu?`, `Q, W, E, R must each appear exactly <b>${numE(q)}</b> time${es(q)}. The replacement can be anything. How <b>short</b> can the piece be?`], { C: C0 });
    push(0, [`Ngắn nhất: ${num(answer)}`, `Shortest: ${numE(answer)}`], bal ? ["Chuỗi đã cân bằng, không phải thay gì.", "Already balanced, nothing to replace."] : [`Đang thừa ${X}.`, `Too many of ${X}.`], bal ? { C: C0 } : { C: C0, l: sm ? bw[0] : undefined, r: sm ? bw[1] : undefined, w: 2 });
    push(1, ["Thử mọi đoạn rồi đếm lại?", "Try each piece and count again?"], [`Ở đây có ${num((n * (n + 1)) / 2)} đoạn. Với 100.000 chữ thì có <b>5 tỉ</b> đoạn.`, `Here there are ${numE((n * (n + 1)) / 2)}. With 100,000 letters there are <b>5 billion</b>.`], { C: C0 });
    push(2, ["Chỉ cần nhìn phần bên ngoài", "Only the outside matters"], [`Bên ngoài giữ nguyên, nên chữ nào ở ngoài đã quá ${num(q)} là hỏng. Không chữ nào quá thì bên trong <b>vừa đủ chỗ</b> để bù.`, `The outside stays, so any letter there above ${numE(q)} spoils it. If none is, the inside has <b>exactly the room</b> to make up the rest.`], { C: C0, lines: [0] });
    if (bal) push(2, [`Không chữ nào quá ${num(q)}`, `No letter is above ${numE(q)}`], ["Trả về 0.", "Return 0."], { C: C0, lines: [1] }); else if (sm) sh.forEach((t) => push(2, [[`Thêm ${s[t.r]}: ngoài vẫn thừa ${ov(t.C)}`, `Take in ${s[t.r]}: outside still has too many ${ov(t.C)}`], [`Thêm ${s[t.r]}: bên ngoài đã ổn`, `Take in ${s[t.r]}: the outside is fine`], ["Thu trái tới khi hỏng", "Shrink from the left until it breaks"]][t.ok], [["Mở rộng tiếp sang phải.", "Keep growing to the right."], [`Đoạn này dài <b>${t.len}</b>, dùng được. Thử thu ngắn từ bên trái.`, `This piece of <b>${t.len}</b> works. Try shrinking it from the left.`], [`Ngắn nhất tới giờ: <b>${t.b}</b>. Bỏ thêm ${s[t.l - 1]} ra ngoài thì ${ov(t.C)} lại thừa.`, `Shortest so far: <b>${t.b}</b>. Letting ${s[t.l - 1]} out makes ${ov(t.C)} too many again.`]][t.ok], { C: t.C, l: t.l, r: t.r, w: t.ok === 1, b: t.ok === 1 ? undefined : t.b === n ? undefined : t.b, lines: [[2], [2, 3], [3, 4, 5]][t.ok] })); else push(2, ["Mở phải, thu trái", "Grow right, shrink left"], ["Mỗi đầu cửa sổ chỉ đi tới.", "Each end only moves forward."], { C: C0, lines: [2, 3, 4, 5] });
    end([`Đoạn ngắn nhất dài <b>${num(answer)}</b>.`, `The shortest piece has length <b>${numE(answer)}</b>.`], ["Mỗi đầu đi một lượt, mỗi bước xem 4 số đếm: <b>O(n)</b>.", "Each end passes once and checks 4 counts: <b>O(n)</b>."], ["Bên trong tuỳ ý thì hãy xét <b>bên ngoài</b>. Đoạn rộng hơn cũng dùng được, nên cửa sổ trượt là vừa.", "If the inside is free, study the <b>outside</b>. Wider pieces work too, so a sliding window fits."], bal || !sm ? { C: C0 } : { C: C0.map((v, i) => v - [...s.slice(bw[0], bw[1] + 1)].filter((c) => c === K[i]).length), l: bw[0], r: bw[1], w: 1 });
    return { answer, steps, s: sm ? s : "", n, q, top: Math.max(...C0, q, 1), sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, q, top, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(the string is too long to draw)"]); const inn = (i) => st.l != null && i >= st.l && i <= st.r; if (sm) { const u = Math.min(40, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, y0 = y + 22, cl = { Q: "g1", W: "g0", E: "g4", R: "g3" }; if (st.l != null && st.r >= st.l) g.box("win", (X(st.l) + X(st.r)) / 2, y0, (st.r - st.l + 1) * u, 42, { t: "", r: 9, c: st.w ? "g2" : "red", fill: "tint", on: true, layer: 0 }); [...s].forEach((c, i) => g.box("c" + i, X(i), y0, u - 7, 30, { t: c, size: 16, bold: true, r: 6, c: cl[c], fill: inn(i) ? "pane" : "tint", dash: inn(i), layer: 2 })); y = y0 + 32; } const mx = top, sw = 66, cw = Math.min(28, (W - sw - 54) / Math.max(mx, 4)), y1 = y + 20; g.text("hd", W / 2, y + 2, [`số chữ ở ngoài đoạn (tối đa ${q})`, `letters outside the piece (at most ${q})`], { size: 13, c: "soft" }); [..."QWER"].forEach((c, i) => { const v = st.C[i], yy = y1 + 8 + i * 27, w0 = (W - 260) / 2 + 20, cc = ["g1", "g0", "g4", "g3"][i], bar = Math.min(190, W - 130), px = bar / Math.max(mx, 1); g.text("k" + c, w0, yy, c, { size: 15, bold: true, c: cc }); if (v) g.box("b" + c, w0 + 16 + (v * px) / 2, yy, v * px, 17, { t: "", r: 4, c: v > q ? "red" : cc, fill: v > q ? "solid" : "tint" }); g.text("v" + c, w0 + 30 + v * px, yy, String(v), { size: 14, bold: true, c: v > q ? "red" : "ink", a: "start" }); if (i === 0) g.line("qt", w0 + 16 + q * px, yy - 14, w0 + 16 + q * px, yy + 27 * 3 + 13, { c: "ink", w: 1.8, dash: true, layer: 2 }); }); y = y1 + 27 * 4 + 4;
    if (st.b != null) chips("bs", [g.t(["ngắn nhất ", "shortest "]) + st.b], () => "g2", { size: 13.5, h: 26 });
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
