const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3780, Maximum Sum of Three Numbers Divisible by Three. Only remainders decide divisibility, and three remainders reach a multiple of 3 in just four ways. Sort each remainder group, take its largest, and compare four candidates. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 9, 4, 11, 7, 3, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 2, 3, 1]] },
    ex1: { name: ["Không có bộ ba nào", "No triple works"], input: [[2, 1, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 9), () => r(1, 20))];
  },
  code: [
    ["chia các số vào nhóm theo số dư khi chia 3", "split the numbers into groups by remainder mod 3"],
    ["sắp mỗi nhóm giảm dần", "sort each group in decreasing order"],
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi nhóm có ít nhất 3 số:", "for each group with at least 3 numbers:"],
    ["    tốt nhất = max(tốt nhất, tổng 3 số đầu nhóm)", "    best = max(best, sum of its first 3)"],
    ["nếu cả ba nhóm đều có số:", "if all three groups are non-empty:"],
    ["    tốt nhất = max(tốt nhất, tổng số đầu của ba nhóm)", "    best = max(best, sum of the three first numbers)"],
    ["return tốt nhất", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, G = [[], [], []]; A.forEach((v) => G[v % 3].push(v)); const R = G.map((g) => [...g]); G.forEach((g) => g.sort((a, b) => b - a)); const C = [0, 1, 2].map((q) => ({ p: [q, q, q], ok: G[q].length > 2, v: G[q].slice(0, 3), c: [0, 1, 2].map((j) => q + "," + j) })); C.push({ p: [0, 1, 2], ok: G.every((g) => g.length), v: G.map((g) => g[0]), c: ["0,0", "1,0", "2,0"] }); C.forEach((c) => (c.s = c.ok ? c.v.reduce((a, b) => a + b, 0) : 0)); const answer = Math.max(0, ...C.map((c) => c.s)), bc = C.find((c) => c.ok && c.s === answer), big = [...A].sort((a, b) => b - a).slice(0, 3), bs = big.reduce((a, b) => a + b, 0);
    push(0, ["Ba số có tổng chia hết cho 3", "Three numbers with sum divisible by 3"], ["Lấy ở <b>ba vị trí khác nhau</b>, tổng càng lớn càng tốt.", "Take them from <b>three different places</b>, the larger the sum the better."], { t: 0 });
    push(0, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], bc ? [`${bc.v.join(" + ")} = <b>${num(answer)}</b> = 3 · ${num(answer / 3)}.`, `${bc.v.join(" + ")} = <b>${numE(answer)}</b> = 3 · ${numE(answer / 3)}.`] : ["Không có bộ nào, trả về <b>0</b>.", "No triple works: return <b>0</b>."], { t: 0, pick: bc ? bc.v : [] });
    push(1, ["Lấy ba số lớn nhất?", "Take the three largest?"], bs % 3 ? [`${big.join(" + ")} = ${bs}, chia 3 dư ${bs % 3}. <b>Không được</b>.`, `${big.join(" + ")} = ${bs}, remainder ${bs % 3}. <b>Not allowed</b>.`] : [`${big.join(" + ")} = ${bs}: lần này may mà chia hết, thường thì <b>không</b>.`, `${big.join(" + ")} = ${bs}: divisible by luck, usually it is <b>not</b>.`], { t: 0, pick: big });
    push(1, ["Thử mọi bộ ba?", "Try every triple?"], ["100.000 số có hơn <b>166 nghìn tỉ</b> bộ ba.", "100,000 numbers make over <b>166 trillion</b> triples."], { t: 0 });
    push(2, ["Chỉ số dư mới quan trọng", "Only remainders matter"], ["Chia hết cho 3 hay không chỉ do <b>số dư</b> của ba số quyết định.", "Divisibility by 3 depends only on the three <b>remainders</b>."], { t: 0, lines: [0] });
    for (let i = 0; i < Math.min(n, 10); i++) push(2, [`${num(A[i])} chia 3 dư ${A[i] % 3}`, `${numE(A[i])} mod 3 is ${A[i] % 3}`], [`Cho vào nhóm dư <b>${A[i] % 3}</b>.`, `It goes to group <b>${A[i] % 3}</b>.`], { t: i + 1, at: i, lines: [0] });
    push(2, ["Sắp mỗi nhóm từ lớn đến bé", "Sort each group, largest first"], ["Trong một nhóm, các số <b>thay thế nhau được</b>, nên luôn ưu tiên số lớn.", "Inside a group the numbers are <b>interchangeable</b>, so prefer the large ones."], { t: n, so: true, lines: [1] });
    push(2, ["Chỉ có bốn kiểu ghép số dư", "Only four remainder patterns"], ["<b>0+0+0, 1+1+1, 2+2+2, 0+1+2</b>. Kiểu khác đều có tổng không chia hết.", "<b>0+0+0, 1+1+1, 2+2+2, 0+1+2</b>. Any other pattern fails."], { t: n, so: true, cs: 0, lines: [2] });
    C.forEach((c, i) => push(2, [`Kiểu ${c.p.join(" + ")}`, `Pattern ${c.p.join(" + ")}`], c.ok ? [`${c.v.join(" + ")} = <b>${num(c.s)}</b>.`, `${c.v.join(" + ")} = <b>${numE(c.s)}</b>.`] : i < 3 ? [`Nhóm ${i} chỉ có ${G[i].length} số, <b>không đủ ba</b>.`, `Group ${i} has only ${G[i].length} number${es(G[i].length)}: <b>not three</b>.`] : ["Có nhóm rỗng, <b>không ghép được</b>.", "Some group is empty: <b>impossible</b>."], { t: n, so: true, cs: i + 1, hi: c.ok ? c.c : [], lines: i < 3 ? (c.ok ? [3, 4] : [3]) : c.ok ? [5, 6] : [5] }));
    end(bc ? [`Lớn nhất trong bốn: <b>${num(answer)}</b>.`, `The largest of the four: <b>${numE(answer)}</b>.`] : ["Không kiểu nào ghép được: <b>0</b>.", "No pattern works: <b>0</b>."], ["Sắp xếp: <b>O(n log n)</b>. Chỉ giữ 3 số lớn nhất mỗi nhóm thì tuyến tính.", "Sorting: <b>O(n log n)</b>. Keeping just the top 3 per group makes it linear."], ["Điều kiện chia hết? <b>Nhóm theo số dư</b> rồi liệt kê các kiểu ghép.", "A divisibility condition? <b>Group by remainder</b>, then list the patterns."], { t: n, so: true, cs: 4, hi: bc ? bc.c : [], lines: [7] });
    return { answer, steps, A, R, G, C, bi: C.indexOf(bc), n };
  },

  draw(st, g, { A, R, G, C, bi, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const col = ["g0", "g1", "g3"], pk = st.pick ? [...st.pick] : null; note("an", ["mảng nums", "nums"], { size: 13 }); cells("a", A, (v, i) => { if (pk) { const j = pk.indexOf(v); if (j >= 0) { pk.splice(j, 1); return "g2!"; } return ""; } return i === st.at ? col[v % 3] + "!" : i < st.t ? col[v % 3] : st.t ? "-" : ""; }, { max: 44, h: 36 });
    if (st.t) { const L = Math.max(...G.map((g) => g.length)), cw = Math.min(40, (W - 74) / Math.max(L, 3)), x0 = 66 + (W - 70 - cw * Math.max(L, 3)) / 2; G.forEach((g, q) => { const yy = y + 20 + q * 38, cur = st.so ? g : R[q].slice(0, A.slice(0, st.t).filter((v) => v % 3 === q).length); g.length; const lb = [`dư ${q}`, `rem ${q}`]; drawRow(q, yy, cur, lb, x0, cw); }); y += 124; }
    function drawRow(q, yy, cur, lb, x0, cw) { g.text("gl" + q, x0 - 30, yy, lb, { size: 14, bold: true }); if (!cur.length) g.text("ge" + q, x0 + 14, yy, "—", { size: 14 }); cur.forEach((v, j) => g.box(`g${q}_${j}`, x0 + (j + 0.5) * cw, yy, cw - 5, 30, { t: v, size: 15, bold: true, r: 6, ...look(st.hi ? (st.hi.includes(q + "," + j) ? "g2!" : "-") : col[q] + (st.at != null && j === cur.length - 1 && A[st.at] % 3 === q ? "!" : "")) })); }
    if (st.cs != null) chips("c", C.map((c, i) => `${c.p.join("+")}: ${i < st.cs ? (c.ok ? c.s : "✗") : "?"}`), (v, i) => (st.done ? (i === bi ? "g2#" : "-") : i === st.cs - 1 ? (C[i].ok ? "g2!" : "red!") : i < st.cs ? (C[i].ok ? "g2" : "red") : "~"), { size: 14, min: 92 });
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
