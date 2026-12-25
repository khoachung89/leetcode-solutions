const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3607, Power Grid Maintenance. Cables never change and stations never come back, so keep each grid's stations in a sorted list with one pointer. It only moves right, past the stations that are off. Viewers play, pause, step or scrub, switch language, change speed and try random power grids.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [7, [[1, 3], [3, 5], [2, 4], [6, 7]], [[1, 5], [2, 1], [1, 1], [2, 3], [1, 3], [2, 2], [1, 2], [2, 4], [1, 4]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [5, [[1, 2], [2, 3], [3, 4], [4, 5]], [[1, 3], [2, 1], [1, 1], [2, 2], [1, 2]]] },
    ex1: { name: ["Không có cáp", "No cables"], input: [3, [], [[1, 1], [2, 1], [1, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const c = r(4, 7), e = []; for (let a = 1; a < c; a++) for (let b = a + 1; b <= c && b < a + 3; b++) if (r(0, 9) < 4) e.push([a, b]); const q = arr(r(4, 8), () => [r(1, 2), r(1, c)]); q.push([1, r(1, c)]); return [c, e, q];
  },
  code: [
    ["hợp nhất các trạm theo cáp để biết lưới của từng trạm", "merge stations along the cables to know each one's grid"],
    ["với mỗi lưới:   danh sách trạm tăng dần,   con trỏ = 0", "for each grid:   sorted list of stations,   pointer = 0"],
    ["truy vấn loại 2:   đánh dấu x đã tắt", "query type 2:   mark x as off"],
    ["truy vấn loại 1:", "query type 1:"],
    ["    nếu x còn bật:   trả lời x", "    if x is on:   answer x"],
    ["    ngược lại:   đẩy con trỏ của lưới qua các trạm đã tắt", "    otherwise:   move the grid's pointer past stations that are off"],
    ["    trả lời trạm tại con trỏ,   hoặc −1 nếu hết", "    answer the station at the pointer,   or −1 at the end"],
  ],

  record([c, E, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const pa = Array.from({ length: c + 1 }, (_, i) => i), fd = (x) => { while (pa[x] !== x) { pa[x] = pa[pa[x]]; x = pa[x]; } return x; }; E.forEach(([a, b]) => { const x = fd(a), z = fd(b); if (x !== z) pa[Math.max(x, z)] = Math.min(x, z); }); const M = {}; for (let x = 1; x <= c; x++) (M[fd(x)] = M[fd(x)] || []).push(x); const rt = Object.keys(M).map(Number).sort((a, b) => a - b), gi = Array.from({ length: c }, (_, i) => rt.indexOf(fd(i + 1))), L = rt.map((x) => M[x]), pt = rt.map(() => 0), off = Array(c).fill(false), answer = [], T = []; Q.forEach(([k, x], q) => { const h = gi[x - 1], p0 = pt[h]; let a = null; if (k === 2) off[x - 1] = true; else if (!off[x - 1]) a = x; else { while (pt[h] < L[h].length && off[L[h][pt[h]] - 1]) pt[h]++; a = pt[h] < L[h].length ? L[h][pt[h]] : -1; } if (a !== null) answer.push(a); if (T.length < 20) T.push({ q, k, x, h, was: k === 1 && a === x && !off[x - 1], mv: pt[h] - p0, a, off: [...off], pt: [...pt], an: [...answer] }); }); const z = Array(c).fill(false), z0 = rt.map(() => 0);
    push(0, ["Trạm điện nối nhau thành lưới", "Stations joined into grids"], ["Loại 2: trạm x <b>tắt vĩnh viễn</b>. Loại 1: hỏi ai kiểm tra thay cho x.", "Type 2: station x <b>goes off for good</b>. Type 1: who handles a check at x?"], { off: z });
    push(0, ["Ai nhận việc?", "Who takes the job?"], [`Chính x nếu còn bật, không thì trạm <b>số nhỏ nhất</b> còn bật cùng lưới. Kết quả: <b>[${answer.map((v) => num(v)).join(", ")}]</b>.`, `x itself if on, else the <b>smallest</b> station still on in its grid. The answers: <b>[${answer.map((v) => numE(v)).join(", ")}]</b>.`], { off });
    push(1, ["Mỗi lần hỏi lại duyệt cả lưới?", "Scan the grid at every query?"], ["Lưới 100.000 trạm, 200.000 lần hỏi: <b>quá chậm</b>.", "A grid of 100,000 stations and 200,000 queries: <b>too slow</b>."], { off: z });
    push(1, ["Trạm tắt thì lưới có vỡ ra không?", "Does a grid split when one goes off?"], ["Không, <b>cáp vẫn còn</b>. Lưới chỉ cần tính một lần.", "No, <b>the cables stay</b>. Grids are computed once."], { off: z });
    push(2, ["Xếp trạm của mỗi lưới tăng dần", "List each grid in increasing order"], ["Trạm chỉ tắt, không bật lại. Nên con trỏ ▼ tới trạm nhỏ nhất còn bật <b>chỉ đi sang phải</b>.", "Stations only go off. So the pointer ▼ to the smallest one still on <b>only moves right</b>."], { off: z, pt: z0, an: [], lines: [0, 1] });
    T.slice(0, 14).forEach((t) => push(2, t.k === 2 ? [`Tắt trạm ${t.x}`, `Station ${t.x} goes off`] : [`Hỏi trạm ${t.x}: ${num(t.a)}`, `Check at ${t.x}: ${numE(t.a)}`], t.k === 2 ? ["Chỉ <b>đánh dấu</b>, chưa động tới con trỏ.", "Just <b>mark it</b>; the pointer stays for now."] : t.was ? ["Trạm này còn bật, <b>tự kiểm tra</b>.", "It is still on and <b>handles it itself</b>."] : t.a < 0 ? ["Con trỏ đi hết danh sách: cả lưới <b>đã tắt</b>.", "The pointer ran off the list: the whole grid <b>is off</b>."] : [`Trạm đã tắt. Con trỏ ${t.mv ? `tiến ${t.mv} bước` : "đứng yên"}, tới <b>${t.a}</b>.`, `It is off. The pointer ${t.mv ? `moves ${t.mv} step${es(t.mv)}` : "stays"}, at <b>${t.a}</b>.`], { off: t.off, pt: t.pt, x: t.x, h: t.h, a: t.a, an: t.an, lines: t.k === 2 ? [2] : t.was ? [3, 4] : [3, 5, 6] }));
    end([`Các câu trả lời: <b>[${answer.map((v) => num(v)).join(", ")}]</b>.`, `The answers: <b>[${answer.map((v) => numE(v)).join(", ")}]</b>.`], ["Mỗi trạm bị con trỏ bước qua một lần: gần như <b>tuyến tính</b>.", "The pointer passes each station once: nearly <b>linear</b>."], ["Thứ gì <b>chỉ mất đi</b>? Một con trỏ một chiều là đủ, không cần heap.", "Things that <b>only disappear</b>? A one-way pointer suffices, no heap needed."], { off, pt, an: answer, lines: [6] });
    return { answer, steps, c, E, gi, L };
  },

  draw(st, g, { c, E, gi, L, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const graph = (k, P, E, f = () => "", e = () => "", o = {}) => { const r = o.r || 16, ww = o.w || Math.min(W - 16, 420), x0 = (o.x || W / 2) - ww / 2 + r, w = ww - 2 * r, y0 = y + r + 3, h = (o.h || 170) - 2 * r, X = (i) => x0 + P[i][0] * w, Y = (i) => y0 + P[i][1] * h; E.forEach(([a, b, t], j) => { const s = look(e(j)), dx = X(b) - X(a), dy = Y(b) - Y(a), d = Math.hypot(dx, dy) || 1, q = r + 2; g.line(k + "e" + j, X(a) + dx / d * q, Y(a) + dy / d * q, X(b) - dx / d * q, Y(b) - dy / d * q, { c: s.c === "line" ? "soft" : s.c, w: s.on ? 4 : 2, arrow: o.arrow, dim: s.dim, dash: s.dash }); if (t !== undefined) g.text(k + "w" + j, (X(a) + X(b)) / 2 - dy / d * 11, (Y(a) + Y(b)) / 2 + dx / d * 11, t, { size: 13.5, bold: true, c: s.c === "line" ? "soft" : s.c, dim: s.dim }); }); P.forEach((p, i) => g.box(k + i, X(i), Y(i), 2 * r, 2 * r, { t: p[2] ?? i, size: 15, bold: true, r, ...look(f(i)) })); y = y0 + h + r + 8; return { X, Y }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (c > 9) note("b", ["(quá nhiều trạm để vẽ)", "(too many stations to draw)"]); else { const co = ["g0", "g2", "g3", "g4", "g0", "g2", "g3", "g4", "g0"], P = Array.from({ length: c }, (_, i) => [c > 1 ? i / (c - 1) : .5, i % 2 ? 1 : 0, i + 1]), lk = (i) => (st.off[i] ? "-~" : co[gi[i]]) + (st.x === i + 1 ? "!" : st.a === i + 1 ? "#" : ""); y = 10; graph("g", P, E.map(([a, b]) => [a - 1, b - 1]), (i) => (st.x === i + 1 && st.off[i] ? "red!" : lk(i)), (j) => co[gi[E[j][0] - 1]], { h: 110, w: Math.min(W - 24, 400), r: 17 });
    note("n", ["mỗi màu một lưới; nét đứt: đã tắt", "one color per grid; dashed: off"], { size: 13 });
    if (st.pt) { const mx = Math.max(...L.map((q) => q.length)), cw = Math.min(44, (W - 40) / (mx + 1)), rh = 40; L.forEach((q, h) => { const yy = y + 12 + h * rh + 16; for (let j = 0; j <= q.length; j++) { const X = W / 2 + (j - mx / 2) * cw; if (j < q.length) g.box(`l${h}_${j}`, X, yy, cw - 6, 24, { t: q[j], size: 15, bold: true, r: 5, ...look(st.off[q[j] - 1] ? "-~" : co[h] + (st.a === q[j] && st.h === h ? "!" : "")) }); else if (st.pt[h] === j) g.text(`le${h}`, X, yy, ["hết", "end"], { size: 13, c: "red" }); if (st.pt[h] === j) g.text(`lp${h}`, X, yy - 19, "▼", { size: 12, c: st.h === h ? "g1" : "soft" }); } }); y += 16 + L.length * rh + 2; }
    if (st.an && st.an.length && !st.done) { note("an", ["trả lời", "answers"], { size: 13 }); chips("z", st.an.map((v) => String(v).replace("-", "−")), (_, i) => (st.a != null && i === st.an.length - 1 ? "g1!" : "g1"), { size: 14 }); } }
    if (st.done) ans(`[${answer.slice(0, 12).join(", ").replace(/-/g, "−")}]`);
    g.text("floor", 0, y, "");
  },
};
