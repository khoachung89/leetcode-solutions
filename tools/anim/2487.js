const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2487, Remove Nodes From Linked List. A node stays only if nothing larger comes after it. Flip the list, and \"after\" becomes \"already seen\", so one running maximum decides each node. Then flip back. Viewers play, pause, step or scrub, switch language, change speed and try random short lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 2, 7, 3, 7, 5, 1]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 2, 13, 3, 8]] },
    ex1: { name: ["Chỉ tăng dần", "Only rising"], input: [[1, 2, 3, 4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(1, 15))];
  },
  code: [
    ["đảo ngược danh sách", "reverse the list"],
    ["giữ = nút đầu          (nút cuối của danh sách gốc)", "keep = first node          (the last one originally)"],
    ["với mỗi nút tiếp theo:", "for each next node:"],
    ["    giá trị nút ≥ giá trị của giữ:   nối giữ → nút,     giữ = nút", "    node value ≥ keep value:   link keep → node,     keep = node"],
    ["    không thì:   bỏ qua nút này", "    otherwise:   skip this node"],
    ["đảo ngược lại rồi trả về", "reverse again and return"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 11, K = [], T = []; let mx = 0; for (let i = n - 1; i >= 0; i--) { const ok = A[i] >= mx, o = mx; if (ok) { mx = A[i]; K.unshift(i); } if (sm) T.push({ i, ok, o, mx, K: [...K] }); } const answer = K.map((i) => A[i]), all = A.map((_, i) => i);
    push(0, ["Bỏ nút có số lớn hơn ở phía sau", "Drop nodes with something larger after"], ["Số lớn hơn đó có thể ở <b>bất kỳ đâu bên phải</b>, không cần ngay cạnh.", "The larger value may be <b>anywhere to the right</b>, not only next door."], { L: all, dir: 1 });
    push(0, [`Còn lại ${num(answer.length)} nút`, `${numE(answer.length)} node${es(answer.length)} remain${answer.length === 1 ? "s" : ""}`], sm ? [`Kết quả: <b>${answer.join(" → ")}</b>.`, `Result: <b>${answer.join(" → ")}</b>.`] : ["Các nút còn lại không bao giờ tăng.", "The remaining values never rise."], { L: K, dir: 1, seen: 0 });
    let far = -1; for (let i = 0; i < n - 1 && far < 0; i++) if (A[i + 1] <= A[i] && A.slice(i + 1).some((v) => v > A[i])) far = i;
    push(1, ["Chỉ so với nút ngay sau?", "Compare with the next node only?"], far >= 0 && sm ? [`Sai: số ${A[far]} lớn hơn hoặc bằng số kế tiếp là ${A[far + 1]}, nhưng <b>xa hơn vẫn có số lớn hơn</b>.`, `Wrong: ${A[far]} is not below its neighbour ${A[far + 1]}, yet <b>something larger comes later</b>.`] : ["Số lớn hơn có thể ở xa. Còn mỗi nút xem hết phía sau thì mất <b>O(n²)</b>.", "The larger one may be far off. And scanning all later nodes each time is <b>O(n²)</b>."], { L: all, dir: 1, far });
    push(2, ["Đảo ngược để đi từ cuối", "Reverse to walk from the end"], ["Danh sách chỉ đi được một chiều. Đảo lại thì \"phía sau\" thành <b>những gì đã đi qua</b>.", "A list runs one way. Once reversed, \"after\" becomes <b>what we have already passed</b>."], { L: all, dir: -1, lines: [0] });
    T.forEach((t) => push(2, t.i === n - 1 ? [`Bắt đầu: giữ ${A[t.i]}`, `Start: keep ${A[t.i]}`] : t.ok ? [`${A[t.i]} ≥ ${t.o}: giữ`, `${A[t.i]} ≥ ${t.o}: keep`] : [`${A[t.i]} < ${t.o}: bỏ`, `${A[t.i]} < ${t.o}: drop`], t.ok ? [`Lớn nhất đã thấy: <b>${t.mx}</b>.`, `Largest so far: <b>${t.mx}</b>.`] : [`Phía sau nó có <b>${t.o}</b> lớn hơn.`, `A larger <b>${t.o}</b> comes after it.`], { L: t.K, dir: -1, seen: t.i, cur: t.i, mx: t.mx, rest: true, lines: t.i === n - 1 ? [1] : [2, t.ok ? 3 : 4] })); if (!T.length) push(2, ["Giữ một số lớn nhất đang chạy", "Keep a running maximum"], ["Nút nào không nhỏ hơn nó thì ở lại.", "A node no smaller than it stays."], { lines: [1, 2, 3, 4] });
    push(2, ["Đảo ngược lại", "Reverse once more"], ["Thứ tự ban đầu trở lại.", "The original order returns."], { L: K, dir: 1, seen: 0, lines: [5] });
    end([`Còn <b>${num(answer.length)}</b> nút.`, `<b>${numE(answer.length)}</b> node${es(answer.length)} left.`], ["Ba lượt đi, không cần thêm bộ nhớ: <b>O(n)</b>.", "Three passes, no extra memory: <b>O(n)</b>."], ["Hỏi về \"phía sau\"? Thử <b>đi từ cuối về</b> với một giá trị lớn nhất.", "Asked about \"what comes after\"? Try <b>walking from the end</b> with a running maximum."], { L: K, dir: 1, seen: 0, lines: [5] });
    return { answer, steps, A, n, sm, ans0: answer.length <= 9 ? answer.join(" → ") : String(answer.length) };
  },

  draw(st, g, { A, n, sm, ans0 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const H = 84, y0 = y, L = st.L || [], sn = st.seen == null ? n : st.seen, C = bars("v", A, H, (_, i) => (i === st.far ? "red!" : i === st.cur ? (L.includes(i) ? "g2!" : "red!") : st.seen == null ? "g0" : i < sn ? "g0" : L.includes(i) ? "g2" : "-"), { max: 34, idx: false, w: W - 20 }); if (st.mx) { const Y = C.Y(st.mx); g.line("mx", C.X(0) - C.c / 2, Y, C.X(n - 1) + C.c / 2, Y, { c: "g1", w: 2, dash: true, layer: 2 }); } y += 6; const ry = y + 6; const N = st.rest ? [...A.map((_, i) => i).filter((i) => i < sn), ...L] : L; N.forEach((i) => { g.box("n" + i, C.X(i), ry, 11, 11, { r: 6, c: i === st.cur ? "g2" : L.includes(i) && st.seen != null ? "g2" : "g0", fill: "solid" }); }); if (st.cur != null && !L.includes(st.cur)) g.box("n" + st.cur, C.X(st.cur), ry, 11, 11, { r: 6, c: "red", fill: "none" }); for (let q = 1; q < N.length; q++) { const a = N[q - 1], b = N[q], xa = C.X(a) + 8, xb = C.X(b) - 8, jump = st.rest && a < sn && b >= sn; if (xb - xa < 4) continue; g.line("a" + b, st.dir > 0 ? xa : xb, ry, st.dir > 0 ? xb : xa, ry, { c: L.includes(b) && L.includes(a) && st.seen != null ? "g2" : "soft", w: 2, arrow: true, dash: jump }); } y = ry + 14; note("d", st.dir > 0 ? ["mũi tên: chiều của danh sách", "arrows: direction of the list"] : ["danh sách đang bị đảo ngược", "the list is reversed now"], { size: 12.5 }); if (st.mx) note("mn", [`nét đứt cam: lớn nhất đã thấy (${st.mx})`, `orange dashes: largest so far (${st.mx})`], { size: 12.5 }); }
    if (st.done) ans(sm ? ans0 : [`${ans0} nút`, `${ans0} nodes`]);
    g.text("floor", 0, y, "");
  },
};
