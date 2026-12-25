const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3679, Minimum Discards to Balance Inventory. Keep an item whenever the last w days still have room for its type. An item kept earlier also leaves the window earlier, so there is never a reason to throw one away in advance. Viewers play, pause, step or scrub, switch language, change speed and try random arrivals.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 2, 1, 1, 2, 1, 1], 4, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 3, 3, 4], 3, 2] },
    ex1: { name: ["Cùng một loại mãi", "The same type every day"], input: [[3, 3, 3, 3, 3], 2, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 10), w = r(1, n); return [arr(n, () => r(1, 3)), w, r(1, Math.min(w, 3))];
  },
  code: [
    ["đếm = bảng rỗng,   loại bỏ = 0", "count = empty map,   discards = 0"],
    ["với mỗi ngày i:", "for each day i:"],
    ["    nếu ngày i − w từng được giữ:   đếm[loại ngày đó] −= 1         (ra khỏi cửa sổ)", "    if day i − w was kept:   count[its type] −= 1         (it leaves the window)"],
    ["    nếu đếm[loại hôm nay] = m:   bỏ món hôm nay,   loại bỏ += 1", "    if count[today's type] = m:   discard today's item,   discards += 1"],
    ["    ngược lại:   giữ,   đếm[loại hôm nay] += 1", "    otherwise:   keep it,   count[today's type] += 1"],
    ["return loại bỏ", "return discards"],
  ],

  record([A, w, m]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, K = [], C = {}, L = []; let d = 0; for (let i = 0; i < n; i++) { const o = i - w; let out = null; if (o >= 0 && K[o]) { C[A[o]]--; out = A[o]; } const c = C[A[i]] || 0, ok = c < m; K.push(ok); if (ok) C[A[i]] = c + 1; else d++; if (L.length < 16) L.push({ i, o: o >= 0 ? o : null, out, c, ok, d, C: Object.entries(C).filter((q) => q[1]).map((q) => [+q[0], q[1]]) }); } const answer = d;
    push(0, ["Mỗi ngày một món hàng đến", "One item arrives each day"], [`Trong <b>${num(w)}</b> ngày liên tiếp bất kỳ, không được giữ quá <b>${num(m)}</b> món cùng loại. Bỏ thì phải bỏ ngay hôm nó đến.`, `In any <b>${numE(w)}</b> consecutive day${es(w)} keep at most <b>${numE(m)}</b> item${es(m)} of one type. An item can be discarded only on arrival.`], { t: 0 });
    push(0, [`Phải bỏ ít nhất ${num(answer)} món`, `At least ${numE(answer)} must go`], answer ? ["Các món gạch đứt đỏ là bị bỏ.", "The red dashed items are discarded."] : ["Giữ được tất cả.", "Everything can stay."], { t: n });
    push(1, ["Thử mọi cách giữ, bỏ?", "Try every keep or discard?"], ["Có <b>2ⁿ</b> cách.", "There are <b>2ⁿ</b> ways."], { t: 0 });
    push(1, ["Bỏ sớm một món để dành chỗ về sau?", "Discard early to save room for later?"], ["Vô ích. Món giữ sớm cũng <b>ra khỏi cửa sổ sớm</b>, nên giữ luôn không bao giờ thiệt.", "Useless. An item kept earlier also <b>leaves the window earlier</b>, so keeping now never hurts."], { t: 0 });
    push(2, ["Giữ nếu còn được, bỏ khi bắt buộc", "Keep while possible, discard when forced"], [`Đếm số món <b>đang giữ</b> của mỗi loại trong ${num(w)} ngày gần nhất.`, `Count the items <b>kept</b> per type in the last ${numE(w)} day${es(w)}.`], { t: 0, C: [], d: 0, lines: [0] });
    L.slice(0, 14).forEach((q) => push(2, q.ok ? [`Ngày ${q.i}: loại ${num(A[q.i])}, giữ`, `Day ${q.i}: type ${numE(A[q.i])}, keep`] : [`Ngày ${q.i}: loại ${num(A[q.i])}, bỏ`, `Day ${q.i}: type ${numE(A[q.i])}, discard`], [`${q.o == null ? "" : q.out == null ? `Ngày ${q.o} ra khỏi cửa sổ, nhưng đã bị bỏ từ trước. ` : `Ngày ${q.o} ra khỏi cửa sổ. `}Cửa sổ đang có ${q.c} món loại này${q.ok ? `, <b>còn chỗ</b>` : `, <b>đã đầy</b>`}.`, `${q.o == null ? "" : q.out == null ? `Day ${q.o} leaves the window, but it was discarded anyway. ` : `Day ${q.o} leaves the window. `}The window holds ${q.c} of this type: ${q.ok ? "<b>there is room</b>" : "<b>full</b>"}.`], { t: q.i + 1, at: q.i, C: q.C, d: q.d, lines: [1, ...(q.out != null ? [2] : []), q.ok ? 4 : 3] }));
    end([`Phải bỏ <b>${num(answer)}</b> món.`, `<b>${numE(answer)}</b> item${es(answer)} must go.`], ["Mỗi ngày vào và ra cửa sổ một lần: <b>thời gian tuyến tính</b>.", "Each day enters and leaves the window once: <b>linear time</b>."], ["Giới hạn trong w ngày gần nhất? <b>Cửa sổ trượt</b> với bảng đếm.", "A limit over the last w days? A <b>sliding window</b> with counts."], { t: n, lines: [5] });
    return { answer, steps, A, w, m, n, K };
  },

  draw(st, g, { A, w, m, n, K, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const T = [...new Set(A)].sort((a, b) => a - b), col = (v) => "g" + [0, 1, 3, 4][T.indexOf(v) % 4], c = Math.min(46, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c; chips("k", [`w = ${w}`, `m = ${m}`], () => "g3", { size: 14, h: 26 }); note("n", ["loại hàng đến theo ngày (đỏ: bị bỏ)", "item type by day (red: discarded)"], { size: 13 }); const y0 = y + 26;
    if (st.at != null) { const a = Math.max(0, st.at - w + 1), x1 = X(a) - c / 2, x2 = X(st.at) + c / 2; g.box("win", (x1 + x2) / 2, y0, x2 - x1 + 2, 50, { r: 9, ...look("g2") }); }
    A.forEach((v, i) => { const seen = i < st.t; g.box("a" + i, X(i), y0, c - 7, 36, { t: v, size: Math.max(11, Math.min(17, (c - 10) / String(v).length * 1.75)), bold: true, r: 6, ...look(seen && !K[i] ? "red~" : st.at != null && (i <= st.at - w || !seen) ? "-" : col(v) + (i === st.at ? "!" : "")) }); g.text("i" + i, X(i), y0 + 34, i, { size: 12.5 }); }); y = y0 + 46;
    if (st.C) { note("cn", st.C.length ? [`đang giữ trong ${w} ngày gần nhất`, `kept in the last ${w} day${w === 1 ? "" : "s"}`] : ["cửa sổ đang trống", "the window is empty"], { size: 13 }); if (st.C.length) chips("c", st.C.map(([t, k]) => [`loại ${t}: ${k} / ${m}`, `type ${t}: ${k} / ${m}`]), (v, i) => col(st.C[i][0]) + (st.C[i][0] === A[st.at] ? "!" : ""), { size: 14, h: 27 }); }
    if (st.d != null) chips("d", [[`đã bỏ: ${st.d}`, `discarded: ${st.d}`]], () => (st.d ? "red" : "")); if (st.done) ans([`bỏ ${answer} món`, `discard ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
