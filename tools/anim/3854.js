const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3854, Minimum Operations to Make Array Parity Alternating. Only two parity patterns exist. With the fewest operations each misfit moves exactly one step, giving one or two candidate values each; then slide a window over the sorted candidates until it covers every element. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 8, 2, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-2, -3, 1, 4]] },
    ex1: { name: ["Đã luân phiên sẵn", "Already alternating"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 6), () => r(-4, 9))];
  },
  code: [
    ["với mỗi khuôn (chẵn trước, lẻ trước):  tốn = số phần tử lệch", "for each pattern (even first, odd first):  cost = number of misfits"],
    ["ít nhất = min của hai số tốn", "fewest = the smaller cost"],
    ["với mỗi khuôn đạt ít nhất:", "for each pattern reaching it:"],
    ["    ứng viên:  x nếu khớp,   x − 1 và x + 1 nếu lệch", "    candidates:  x if it fits,   x − 1 and x + 1 if not"],
    ["    sắp các ứng viên,  trượt cửa sổ có đủ mọi phần tử", "    sort the candidates,  slide a window holding every element"],
    ["    độ chênh = min(cuối cửa sổ − đầu cửa sổ)", "    spread = min(window end − window start)"],
    ["return [ít nhất, độ chênh]", "return [fewest, spread]"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, odd = (v) => v & 1, mis = [0, 1].map((s) => A.map((v, i) => odd(v) !== (s ^ (i & 1)))), cost = mis.map((q) => q.filter(Boolean).length), few = Math.min(...cost), runs = []; let spread = Infinity, win = null;
    [0, 1].forEach((s) => { if (cost[s] !== few) return; const P = A.flatMap((v, i) => (mis[s][i] ? [[v - 1, i], [v + 1, i]] : [[v, i]])).sort((a, b) => a[0] - b[0] || a[1] - b[1]), ct = Array(n).fill(0), W3 = []; let cov = 0, l = 0, loc = Infinity; P.forEach(([v, o], e) => { if (!ct[o]++) cov++; let hit = null; while (cov === n) { hit = { l, e, w: v - P[l][0] }; if (!--ct[P[l][1]]) cov--; l++; } if (hit) { const up = hit.w < loc; loc = Math.min(loc, hit.w); W3.push({ ...hit, up }); if (hit.w < spread) { spread = hit.w; win = { s, ...hit }; } } }); runs.push({ s, P, W3 }); });
    const answer = [few, spread], m = (v) => String(v).replace("-", "−"), nm = [["chẵn trước", "even first"], ["lẻ trước", "odd first"]], WP = runs.find((q) => q.s === win.s).P, B = A.map((v, i) => WP.slice(win.l, win.e + 1).find((p) => p[1] === i)[0]);
    push(0, ["Chẵn lẻ phải xen kẽ", "Even and odd must alternate"], ["Mỗi thao tác cộng hoặc trừ 1 vào một phần tử. Hai phần tử kề nhau phải <b>khác tính chẵn lẻ</b>.", "Each operation adds or subtracts 1 from one element. Neighbours must <b>differ in parity</b>."], {});
    push(0, ["Trả về hai số", "Return two numbers"], [`Số thao tác ít nhất: <b>${few}</b>. Trong các cách đó, chênh lệch lớn nhất trừ nhỏ nhất bé nhất: <b>${num(spread)}</b>.`, `The fewest operations: <b>${few}</b>. Among those ways, the smallest maximum minus minimum: <b>${numE(spread)}</b>.`], { B });
    push(1, ["Mỗi số lệch luôn cộng 1?", "Always add 1 to a misfit?"], ["Số thao tác vẫn đúng, nhưng chênh lệch có thể <b>không nhỏ nhất</b>. Có khi trừ 1 tốt hơn.", "The count is right, but the spread may <b>not be the smallest</b>. Sometimes subtracting is better."], {});
    push(1, ["Thử mọi cách cộng trừ?", "Try every plus/minus choice?"], ["Mỗi số lệch có 2 lựa chọn: <b>2ⁿ cách</b>.", "Each misfit has 2 options: <b>2ⁿ ways</b>."], {});
    [0, 1].forEach((s) => push(2, [`Khuôn ${nm[s][0]}: lệch ${cost[s]}`, `Pattern ${nm[s][1]}: ${cost[s]} misfit${es(cost[s])}`], [`Mỗi số lệch (đỏ) cần <b>đúng một thao tác</b>. Vậy tốn ${cost[s]}.`, `Each misfit (red) needs <b>exactly one operation</b>. So the cost is ${cost[s]}.`], { s, cs: s + 1, lines: [0, 1] }));
    runs.forEach((q, z) => { push(2, [`Ứng viên của khuôn ${nm[q.s][0]}`, `Candidates for ${nm[q.s][1]}`], [`${cost[1 - q.s] === few ? "Cả hai khuôn đều tốn ít nhất. " : ""}Số khớp giữ nguyên. Số lệch chỉ được <b>x − 1 hoặc x + 1</b>. Xếp tất cả tăng dần.`, `${cost[1 - q.s] === few ? "Both patterns are cheapest. " : ""}A fitting number stays. A misfit may be <b>x − 1 or x + 1</b> only. Sort them all.`], { s: q.s, cs: 2, z, lines: [2, 3, 4] }); q.W3.slice(0, 4).forEach((w) => push(2, [`Từ ${m(q.P[w.l][0])} tới ${m(q.P[w.e][0])}: chênh ${w.w}`, `From ${m(q.P[w.l][0])} to ${m(q.P[w.e][0])}: spread ${w.w}`], [`Cửa sổ này có đủ ${n} màu và không thu hẹp được nữa.${w.up ? " <b>Tốt nhất tới giờ</b>." : ""}`, `This window holds all ${n} colour${es(n)} and cannot shrink.${w.up ? " <b>The best so far</b>." : ""}`], { s: q.s, cs: 2, z, w: [w.l, w.e], lines: [4, 5] })); });
    end([`Tốn <b>${few}</b>, chênh lệch <b>${num(spread)}</b>.`, `Cost <b>${few}</b>, spread <b>${numE(spread)}</b>.`], ["Nhiều nhất 2n ứng viên cần sắp: <b>O(n log n)</b>.", "At most 2n candidates to sort: <b>O(n log n)</b>."], ["Mỗi phần tử chọn một giá trị sao cho khoảng nhỏ nhất? <b>Gộp hết, sắp xếp, trượt cửa sổ</b>.", "Pick one value per element to minimize the range? <b>Merge, sort, slide a window</b>."], { s: win.s, cs: 2, z: runs.findIndex((q) => q.s === win.s), w: [win.l, win.e], B, lines: [6] });
    return { answer, steps, A, mis, cost, runs, few, spread };
  },

  draw(st, g, { A, mis, cost, runs, few, spread }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const m = (v) => String(v).replace("-", "−"), pal = ["g0", "g1", "g2", "g3", "g4", "red"], big = st.z != null;
    note("an", ["mảng nums", "the array nums"], { size: 13 }); cells("a", A.map(m), (v, i) => (big ? pal[i % 6] : st.s != null ? (mis[st.s][i] ? "red!" : "g2") : ""), { max: 50, h: 36, idx: !big });
    if (st.s != null && !big) table("p", [A.map((_, i) => (st.s ^ (i & 1) ? ["lẻ", "odd"] : ["chẵn", "even"]))], (v, i, j) => (mis[st.s][j] ? "red" : "g2"), { side: [["cần", "need"]], sw: 34, max: 50, h: 28, size: 12.5 });
    if (st.cs) chips("c", [["chẵn trước", "even first"], ["lẻ trước", "odd first"]].slice(0, st.cs).map((q, i) => q.map((t) => `${t}: ${cost[i]}`)), (v, i) => (st.cs > 1 && cost[i] === few ? "g2" + (st.s === i ? "!" : "") : ""), { size: 13.5 });
    if (big) { const P = runs[st.z].P; note("cn", ["các ứng viên, xếp tăng dần (cùng màu: cùng phần tử)", "sorted candidates (same colour: same element)"], { size: 13 }); const c = cells("k", P.map((p) => m(p[0])), (v, i) => pal[P[i][1] % 6] + (st.w ? (i >= st.w[0] && i <= st.w[1] ? "" : "-") : ""), { max: 42, h: 32, idx: false }); if (st.w) { const a = c.X(st.w[0]) - c.c / 2 + 2, b = c.X(st.w[1]) + c.c / 2 - 2; g.box("w", (a + b) / 2, c.y, b - a, 40, { c: "ink", fill: "none", on: true, r: 7, layer: 2 }); chips("ws", [[`chênh ${P[st.w[1]][0] - P[st.w[0]][0]}`, `spread ${P[st.w[1]][0] - P[st.w[0]][0]}`]], () => "g3"); } }
    if (st.B) { note("bn", ["một kết quả", "one result"], { size: 13 }); cells("b", st.B.map(m), (v, i) => (st.B[i] !== A[i] ? "g1!" : "g2"), { max: 50, h: 34, idx: false }); }
    if (st.done) ans([`[${few}, ${spread}]`, `[${few}, ${spread}]`]);
    g.text("floor", 0, y, "");
  },
};
