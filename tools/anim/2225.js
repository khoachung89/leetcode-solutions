const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2225, Find Players With Zero or One Losses. The only thing needed about a player is how often they lost. Winners must be written down too, with zero, because someone who never lost does not appear among the losers. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of matches.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 1], [3, 5], [1, 5], [2, 8], [8, 1], [3, 7]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 3], [2, 3], [3, 6], [5, 6], [5, 7], [4, 5], [4, 8], [4, 9], [10, 4], [10, 9]]] },
    ex1: { name: ["Ai cũng thua đúng một trận", "Everyone lost once"], input: [[[1, 2], [2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), q = []; for (let z = r(1, 8); z--;) { const a = r(1, 7), b = r(1, 7); if (a !== b && !S.has(a + "," + b)) { S.add(a + "," + b); q.push([a, b]); } } return [q.length ? q : [[1, 2]]];
  },
  code: [
    ["thua = bảng rỗng", "losses = empty table"],
    ["với mỗi trận (thắng, bại):", "for each match (winner, loser):"],
    ["    chưa có thua[thắng]:   thua[thắng] = 0", "    losses[winner] missing:   losses[winner] = 0"],
    ["    thua[bại] += 1", "    losses[loser] += 1"],
    ["trả về [người có thua = 0,   người có thua = 1],   mỗi danh sách tăng dần", "return [players with 0,   players with 1],   each list ascending"],
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(), T = [], P = [...new Set(M.flat())].sort((a, b) => a - b), sm = M.length <= 12 && P.length <= 10 && P[P.length - 1] < 1000; M.forEach(([a, b], i) => { const nw = !C.has(a); if (nw) C.set(a, 0); C.set(b, (C.get(b) || 0) + 1); if (sm) T.push({ i, a, b, nw, C: [...C], c: C.get(b) }); }); const Z = P.filter((p) => C.get(p) === 0), O = P.filter((p) => C.get(p) === 1), answer = [Z, O], CF = sm ? [...C] : [];
    push(0, ["Ai chưa thua, ai thua đúng một trận?", "Who never lost, who lost once?"], ["Mỗi trận ghi <b>người thắng → người thua</b>. Chỉ xét người đã thi đấu.", "Each match is <b>winner → loser</b>. Only players who played count."], { M: [] });
    push(0, [`${num(Z.length)} người chưa thua, ${num(O.length)} người thua một trận`, `${numE(Z.length)} never lost, ${numE(O.length)} lost once`], ["Xanh lá: chưa thua. Cam: thua đúng một.", "Green: never lost. Orange: lost exactly once."], { M: CF, fin: true });
    push(1, ["Chỉ đếm cột người thua?", "Count only the losers?"], Z.length ? [`Vậy thì <b>${num(Z.length)}</b> người chưa thua trận nào sẽ <b>bị quên mất</b>, vì họ không có tên ở cột đó.`, `Then the <b>${numE(Z.length)}</b> player${es(Z.length)} who never lost would be <b>forgotten</b>: they are not in that column.`] : ["Lần này đủ mặt, nhưng người chưa từng thua sẽ <b>bị quên</b>.", "All appear here, but someone who never lost would be <b>forgotten</b>."], { M: CF.filter((v) => v[1] > 0), miss: Z });
    push(2, ["Ghi cả người thắng với số 0", "Write winners down with 0"], ["Một bảng: người chơi → <b>số trận thua</b>. Gặp người thắng lần đầu thì ghi 0.", "One table: player → <b>losses</b>. A winner seen for the first time gets 0."], { M: [], lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Trận ${t.a} → ${t.b}`, `Match ${t.a} → ${t.b}`], [`${t.nw ? `Người ${t.a} mới gặp: ghi <b>0</b>. ` : `Người ${t.a} đã có trong bảng. `}Người ${t.b} thua thêm: <b>${t.c}</b>.`, `${t.nw ? `Player ${t.a} is new: write <b>0</b>. ` : `Player ${t.a} is already there. `}Player ${t.b} loses again: <b>${t.c}</b>.`.replace("loses again", t.c > 1 ? "loses again" : "loses")], { M: t.C, i: t.i, a: t.a, b: t.b, lines: [1, 2, 3] })); else push(2, ["Đi qua từng trận", "Go through the matches"], ["Mỗi trận hai lần chạm bảng.", "Two table operations per match."], { lines: [1, 2, 3] });
    push(2, ["Lọc theo số trận thua", "Filter by the losses"], ["Lấy người có 0 và người có 1, theo <b>thứ tự tăng dần</b>.", "Take the zeros and the ones, in <b>ascending order</b>."], { M: CF, fin: true, i: 99, lines: [4] });
    end(sm ? [`[${Z.join(", ")}] và [${O.join(", ")}].`, `[${Z.join(", ")}] and [${O.join(", ")}].`] : ["Hai danh sách đã sẵn sàng.", "Both lists are ready."], ["Đếm một lượt rồi sắp xếp: <b>O(m + p·log p)</b>.", "One counting pass, then sorting: <b>O(m + p·log p)</b>."], ["Đếm mà cần cả nhóm <b>0 lần</b>? Nhớ ghi nhận mọi người.", "Need those counted <b>zero times</b>? Register everyone."], { M: CF, fin: true, i: 99, lines: [4] });
    return { answer, steps, M: sm ? M : [], P: sm ? P : [], sm, answer };
  },

  draw(st, g, { M, P, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều trận để vẽ)", "(too many matches to draw)"]); else { chips("m", M.map(([a, b]) => `${a} → ${b}`), (_, i) => (i === st.i ? "g3!" : i < st.i ? "g3" : ""), { size: 14.5, h: 28, min: 50 }); y += 4; const D = new Map(st.M), sw = 58, cw = Math.min(42, (W - sw - 6) / P.length), x0 = W / 2 - (sw + cw * P.length) / 2 + sw, y0 = y + 16, y1 = y0 + 36; g.text("l0", x0 - sw / 2 - 2, y0, ["người", "player"], { size: 13, c: "soft" }); g.text("l1", x0 - sw / 2 - 2, y1, ["số thua", "losses"], { size: 13, c: "soft" }); P.forEach((p, i) => { const h = D.has(p), v = D.get(p), X = x0 + (i + 0.5) * cw, ms = st.miss && st.miss.includes(p), c = ms ? "red" : !h ? "line" : st.fin ? (v === 0 ? "g2" : v === 1 ? "g1" : "soft") : "g0", on = p === st.a || p === st.b || ms; g.text("p" + i, X, y0, String(p), { size: 16, bold: true, c: ms ? "red" : p === st.b ? "g1" : p === st.a ? "g3" : h ? "ink" : "soft" }); g.box("c" + i, X, y1, cw - 6, 34, { t: ms ? "?" : h ? String(v) : "", size: 17, bold: true, r: 6, c, fill: h && !(st.fin && v > 1) || ms ? "tint" : h ? "pane" : "none", dash: !h, on: on || (st.fin && v < 2) }); }); y = y1 + 28; }
    if (st.done) ans(`[${answer[0].slice(0, 10).join(", ")}], [${answer[1].slice(0, 10).join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
