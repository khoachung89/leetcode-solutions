const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3694, Distinct Points Reachable After Substring Removal. Moves add up like vectors, so the end point is the whole trip minus the removed part. Counting end points means counting the different moves of all windows of length k. Viewers play, pause, step or scrub, switch language, change speed and try random move strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["RUURDRU", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["LUL", 1] },
    ex1: { name: ["Xóa hết", "Everything removed"], input: ["UDLR", 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 8); return [arr(n, () => "UDLR"[r(0, 3)]).join(""), r(1, n)];
  },
  code: [
    ["(dx, dy) = dịch chuyển của k lệnh đầu", "(dx, dy) = move of the first k commands"],
    ["gặp = { (dx, dy) }", "seen = { (dx, dy) }"],
    ["với i = k → n − 1:", "for i = k → n − 1:"],
    ["    cộng dịch chuyển của s[i],   trừ dịch chuyển của s[i − k]", "    add the move of s[i],   subtract the move of s[i − k]"],
    ["    thêm (dx, dy) vào gặp", "    add (dx, dy) to seen"],
    ["return số phần tử của gặp", "return the size of seen"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = { U: [0, 1], D: [0, -1], L: [-1, 0], R: [1, 0] }, tot = [0, 0]; for (const c of s) { tot[0] += V[c][0]; tot[1] += V[c][1]; } let x = 0, z = 0; const S = new Set(), L = [], m = (v) => String(v).replace("-", "−"); for (let i = 0; i < n; i++) { x += V[s[i]][0]; z += V[s[i]][1]; if (i >= k) { x -= V[s[i - k]][0]; z -= V[s[i - k]][1]; } if (i < k - 1) continue; const key = x + "," + z, nw = !S.has(key); S.add(key); if (L.length < 12) L.push({ a: i - k + 1, d: [x, z], nw, sz: S.size, S: [...S].slice(0, 12), e: [tot[0] - x, tot[1] - z] }); } const answer = S.size, p = (v) => `(${m(v[0])}, ${m(v[1])})`;
    push(0, [`Xóa đúng ${k} lệnh liền nhau`, `Remove exactly ${k} command${es(k)} in a row`], ["Rồi đi theo các lệnh còn lại từ gốc. Hỏi có bao nhiêu <b>điểm kết thúc</b> khác nhau.", "Then follow the rest from the origin. How many different <b>end points</b> are there?"], { a: null });
    push(0, [`Có ${num(answer)} điểm khác nhau`, `${numE(answer)} different point${es(answer)}`], [`Ví dụ xóa từ vị trí 0 thì kết thúc ở <b>${p(L[0].e)}</b>.`, `Removing from place 0, for instance, ends at <b>${p(L[0].e)}</b>.`], { a: 0, ends: true, t: L.length });
    push(1, ["Đi lại cả đường với mỗi cách xóa?", "Rewalk the path for each choice?"], ["100.000 lệnh thì mất tới <b>hàng tỉ</b> bước.", "With 100,000 commands that takes <b>billions</b> of steps."], { a: 0 });
    push(1, ["Mỗi cách xóa cho một điểm riêng?", "Does each choice give its own point?"], ["Không. Hai đoạn khác nhau có thể <b>dịch chuyển như nhau</b>, nên cùng một điểm cuối.", "No. Two different parts may <b>move the same way</b>, hence the same end."], { a: 0 });
    push(2, [`Cả chuỗi đi tới ${p(tot)}`, `The whole string goes to ${p(tot)}`], ["Dịch chuyển <b>cộng được với nhau</b>, thứ tự không quan trọng. Điểm cuối = cả chuỗi − đoạn bị xóa.", "Moves <b>add up</b> in any order. End point = the whole − the removed part."], { a: null, full: true, lines: [] });
    L.slice(0, 11).forEach((q, i) => push(2, i ? [`Trượt tới vị trí ${q.a}`, `Slide to place ${q.a}`] : [`${k} lệnh đầu dịch chuyển ${p(q.d)}`, `The first ${k} move${k === 1 ? "s" : ""} ${p(q.d)}`], i ? [`Thêm ${s[q.a + k - 1]}, bớt ${s[q.a - 1]}: đoạn dịch chuyển <b>${p(q.d)}</b>, ${q.nw ? "mới" : "đã có rồi"}.`, `Add ${s[q.a + k - 1]}, drop ${s[q.a - 1]}: the part moves <b>${p(q.d)}</b>, ${q.nw ? "new" : "seen already"}.`] : [`Điểm cuối: ${p(tot)} − ${p(q.d)} = <b>${p(q.e)}</b>.`, `End point: ${p(tot)} − ${p(q.d)} = <b>${p(q.e)}</b>.`], { a: q.a, d: q.d, S: q.S, ends: true, t: i + 1, lines: i ? [2, 3, 4] : [0, 1] }));
    end([`Có <b>${num(answer)}</b> điểm kết thúc.`, `<b>${numE(answer)}</b> end point${es(answer)}.`], ["Mỗi lần trượt chỉ đổi hai lệnh: <b>thời gian tuyến tính</b>.", "Each slide changes two commands: <b>linear time</b>."], ["Phần chung giống nhau thì bỏ qua, chỉ đếm <b>phần khác nhau</b>.", "Ignore what is common to all choices and count only <b>what differs</b>."], { a: null, ends: true, t: L.length, S: L.at(-1).S, lines: [5] });
    return { answer, steps, s, k, n, V, E: L.map((q) => q.e) };
  },

  draw(st, g, { s, k, n, V, E, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), pts = [[0, 0]], walk = (a) => { const P = [[0, 0]]; [...s].forEach((c, i) => { if (a != null && i >= a && i < a + k) return; const q = P.at(-1); P.push([q[0] + V[c][0], q[1] + V[c][1]]); }); return P; }; [null, ...E.map((_, i) => i)].forEach((a) => pts.push(...walk(a)));
    cells("a", [...s], (v, i) => (st.a != null && i >= st.a && i < st.a + k ? "red~" : "g0"), { max: 42, h: 34 });
    const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]), x1 = Math.min(...xs) - 1, x2 = Math.max(...xs) + 1, z1 = Math.min(...ys), z2 = Math.max(...ys), u = Math.min(34, (W - 30) / (x2 - x1), 190 / Math.max(1, z2 - z1)), X = (x) => W / 2 + (x - (x1 + x2) / 2) * u, y0 = y + 16, Y = (z) => y0 + (z2 - z) * u;
    for (let x = x1; x <= x2; x++) g.line("gx" + x, X(x), Y(z2) - 8, X(x), Y(z1) + 8, { c: "line", w: 1 }); for (let z = z1; z <= z2; z++) g.line("gz" + z, X(x1), Y(z), X(x2), Y(z), { c: "line", w: 1 });
    if (st.a != null || st.full) { const P = walk(st.a); for (let i = 1; i < P.length; i++) g.line("w" + i, X(P[i - 1][0]), Y(P[i - 1][1]), X(P[i][0]), Y(P[i][1]), { c: st.full ? "g3" : "g1", w: 3, arrow: true, layer: 1 }); if (st.full) g.box("fe", X(P.at(-1)[0]), Y(P.at(-1)[1]), 14, 14, { r: 7, ...look("g3#") }); }
    if (st.ends) { const cur = st.done ? null : E[st.a] + "", D = [...new Set(E.slice(0, st.t).map(String))]; D.forEach((d, i) => { const [x, z] = d.split(",").map(Number); g.box("e" + d, X(x), Y(z), d === cur ? 20 : 15, d === cur ? 20 : 15, { r: 10, ...look(d === cur ? "g2#" : "g2!") }); }); } g.box("o", X(0), Y(0), 11, 11, { r: 2, ...look("g0#") });
    y = Y(z1) + 16; note("n", ["ô vuông: gốc; xanh lá: điểm kết thúc", "square: origin; green: end points"], { size: 13 }); if (st.S) { note("sn", ["dịch chuyển của các đoạn bị xóa", "moves of the removed parts"], { size: 13 }); chips("z", st.S.map((q) => `(${q.split(",").map(M).join(", ")})`), (v, i) => (st.d && st.S[i] === st.d + "" ? "g1!" : "g1"), { size: 14, h: 27 }); }
    if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
