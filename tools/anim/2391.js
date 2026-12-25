const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2391, Minimum Amount of Time to Collect Garbage. Split the time in two. Picking up costs one minute per unit no matter who does it, and each truck drives only as far as the last house holding its kind. Viewers play, pause, step or scrub, switch language, change speed and try random short streets.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["PG", "M", "GGM", "", "P"], [3, 2, 4, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["G", "P", "GP", "GG"], [2, 4, 3]] },
    ex1: { name: ["Rác chỉ ở nhà cuối", "Only the last house has any"], input: [["", "", "M"], [1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6); return [arr(n, () => arr(r(0, 3), () => "MPG"[r(0, 2)]).join("")), arr(n - 1, () => r(1, 9))];
  },
  code: [
    ["tổng = 0,     cuối[M] = cuối[P] = cuối[G] = 0", "total = 0,     last[M] = last[P] = last[G] = 0"],
    ["với mỗi nhà i:", "for each house i:"],
    ["    tổng += số đơn vị rác ở nhà i          (mỗi đơn vị 1 phút)", "    total += units of garbage at house i          (one minute each)"],
    ["    mỗi loại x có ở nhà i:   cuối[x] = i", "    each kind x at house i:   last[x] = i"],
    ["đường[i] = tổng dồn thời gian đi tới nhà i", "road[i] = running travel time to house i"],
    ["tổng += đường[cuối[M]] + đường[cuối[P]] + đường[cuối[G]]", "total += road[last[M]] + road[last[P]] + road[last[G]]"],
    ["trả về tổng", "return total"],
  ],

  record([H, D]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = H.length, K = ["M", "P", "G"], nm = { M: ["kim loại", "metal"], P: ["giấy", "paper"], G: ["thuỷ tinh", "glass"] }, la = { M: 0, P: 0, G: 0 }, ct = { M: 0, P: 0, G: 0 }, S = [0]; let un = 0; H.forEach((s, i) => { un += s.length; for (const c of s) { la[c] = i; ct[c]++; } if (i) S.push(S[i - 1] + D[i - 1]); }); const answer = un + K.reduce((a, c) => a + S[la[c]], 0), sm = n <= 8 && S[n - 1] < 10000, allw = un + 3 * S[n - 1];
    push(0, ["Ba xe rác đi dọc dãy nhà", "Three garbage trucks along a street"], ["Mỗi xe chỉ gom <b>một loại</b>: kim loại M, giấy P, thuỷ tinh G. Gom 1 đơn vị mất 1 phút, cộng thêm thời gian đi giữa các nhà.", "Each truck takes <b>one kind</b>: metal M, paper P, glass G. One unit costs 1 minute, plus the driving between houses."], {});
    push(0, [`Tổng cộng ${num(answer)} phút`, `${numE(answer)} minute${es(answer)} in all`], ["Các xe đều xuất phát ở nhà đầu tiên và chỉ đi tới.", "All trucks start at the first house and only move forward."], { tr: 3 });
    push(1, ["Cho cả ba xe đi tới cuối?", "Send all three to the end?"], allw > answer ? [`Tốn <b>${num(allw)}</b> phút. Xe nào hết việc thì <b>không cần đi tiếp</b>.`, `That takes <b>${numE(allw)}</b> minutes. A truck with nothing left <b>need not go on</b>.`] : ["Lần này đúng, nhưng xe nào hết việc sớm thì <b>không cần đi tiếp</b>.", "It works here, but a truck with nothing left <b>need not go on</b>."], { tr: 3, far: allw > answer });
    push(2, ["Gom và đi là hai việc riêng", "Picking up and driving are separate"], [`Gom hết <b>${num(un)}</b> đơn vị luôn mất ${num(un)} phút, dù xe đi thế nào.`, `Picking up <b>${numE(un)}</b> unit${es(un)} always takes ${numE(un)} minute${es(un)}, however they drive.`], { cu: true, s: un, lines: [0, 1, 2] });
    let ac = un; K.forEach((c, z) => { ac += S[la[c]]; push(2, ct[c] ? [`Xe ${nm[c][0]}: tới nhà ${la[c]}`, `The ${nm[c][1]} truck: to house ${la[c]}`] : [`Không có ${nm[c][0]}: xe đứng yên`, `No ${nm[c][1]}: the truck stays`], ct[c] ? [`Nhà cuối có ${c} là nhà ${la[c]}, đi mất <b>${num(S[la[c]])}</b> phút. Tổng: <b>${num(ac)}</b>.`, `The last house with ${c} is ${la[c]}; driving takes <b>${numE(S[la[c]])}</b>. Total: <b>${numE(ac)}</b>.`] : [`Không tốn phút nào. Tổng: <b>${num(ac)}</b>.`, `It costs nothing. Total: <b>${numE(ac)}</b>.`], { tr: z + 1, cur: z, s: ac, lines: [3, 4, 5] }); });
    end([`Tổng: <b>${num(answer)}</b> phút.`, `Total: <b>${numE(answer)}</b> minute${es(answer)}.`], ["Đi qua các nhà một lượt: <b>O(n)</b>.", "One pass over the houses: <b>O(n)</b>."], ["Chi phí gồm nhiều phần? <b>Tách ra tính riêng</b> từng phần.", "Several kinds of cost? <b>Split them</b> and count each alone."], { tr: 3, s: answer, lines: [6] });
    return { answer, steps, H: sm ? H : [], D: sm ? D : [], n, sm, la, ct, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { H, D, n, sm, la, ct, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dãy nhà quá dài để vẽ)", "(street too long to draw)"]); else { const K = ["M", "P", "G"], kc = { M: "g0", P: "g1", G: "g2" }, cw = Math.min(66, (W - 44) / n), x0 = W / 2 + 16 - (cw * n) / 2, X = (i) => x0 + (i + 0.5) * cw, y0 = y + 10, h = 44; for (let i = 0; i < n; i++) { g.text("h" + i, X(i), y0, ["nhà " + i, "house " + i].map((s) => (cw < 44 ? String(i) : s)), { size: 12.5, c: "soft" }); if (i) { g.line("d" + i, X(i - 1) + 10, y0 + 20, X(i) - 10, y0 + 20, { c: "soft", w: 1.4, arrow: true }); g.text("dt" + i, (X(i) + X(i - 1)) / 2, y0 + 33, String(D[i - 1]), { size: 13, bold: true, c: "soft" }); } } K.forEach((c, z) => { const cy = y0 + 62 + z * h, on = st.tr != null && z < st.tr, end0 = st.far ? n - 1 : la[c]; g.text("k" + c, x0 - 14, cy, c, { size: 16, bold: true, c: kc[c] }); H.forEach((s, i) => { const q = [...s].filter((u) => u === c).length; g.box(`c${c}${i}`, X(i), cy, cw - 8, 25, { t: q ? c.repeat(q) : "", size: Math.min(14, (cw - 12) / (Math.max(1, q) * 0.85)), bold: true, r: 5, c: q ? kc[c] : "line", fill: q ? "tint" : "none", dash: !q, on: !!st.cu && q > 0 }); }); if (on && (ct[c] || st.far) && end0 > 0) g.line("t" + c, X(0) - cw / 2 + 5, cy + 18, X(end0) + cw / 2 - 6, cy + 18, { c: st.far && end0 > la[c] ? "red" : kc[c], w: st.cur === z ? 4.4 : 3, arrow: true }); }); y = y0 + 62 + 3 * h - 14; if (st.s != null && !st.done) chips("z", [[`tổng: ${st.s}`, `total: ${st.s}`]], () => "g3", { size: 13.5 }); }
    if (st.done) ans([`${out} phút`, `${outE} minute${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
