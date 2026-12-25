const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3890, Integers With Multiple Sum of Two Cubes. Do not test every x; generate all pairs of cubes instead. There are few of them, and a sum met twice is an answer. Viewers play, pause, step or scrub, switch language, change speed and try random limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1729] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4104] },
    ex1: { name: ["Chưa có số nào", "None yet"], input: [578] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9) < 4 ? r(1, 1700) : r(1700, 6000)];
  },
  code: [
    ["đếm = bảng băm rỗng", "count = empty hash map"],
    ["với a = 1, 2, …  khi 2a³ ≤ n:", "for a = 1, 2, …  while 2a³ ≤ n:"],
    ["    với b = a, a + 1, …  khi a³ + b³ ≤ n:", "    for b = a, a + 1, …  while a³ + b³ ≤ n:"],
    ["        đếm[a³ + b³] += 1", "        count[a³ + b³] += 1"],
    ["return các tổng có đếm ≥ 2, xếp tăng dần", "return the sums with count ≥ 2, in increasing order"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const M = new Map(), rows = [], cu = (v) => v * v * v; let pairs = 0; for (let a = 1; 2 * cu(a) <= N; a++) { let b = a; const hit = []; while (cu(a) + cu(b) <= N) { const x = cu(a) + cu(b); if (!M.has(x)) M.set(x, [[a, b]]); else { M.get(x).push([a, b]); hit.push([x, a, b]); } pairs++; b++; } rows.push({ a, hi: b - 1, hit }); }
    const answer = [...M].filter(([, p]) => p.length > 1).map(([x]) => x).sort((x, y) => x - y), show = answer.slice(0, 6), f = show.map((x) => M.get(x)), ls = show.map(num).join("; "), le = show.map(numE).join("; "), A = rows.length, B = A ? rows[0].hi : 1, c3 = (p) => `${p[0]}³ + ${p[1]}³`;
    push(0, ["Tổng của hai lập phương", "A sum of two cubes"], [`Tìm mọi số không quá ${num(N)} viết được thành a³ + b³ theo <b>ít nhất hai cách</b>.`, `Find every number up to ${numE(N)} that is a³ + b³ in <b>at least two ways</b>.`], { k: 0 });
    push(0, answer.length ? [`Có ${answer.length} số`, `There ${answer.length === 1 ? "is 1 number" : `are ${answer.length} numbers`}`] : ["Chưa có số nào", "There are none"], answer.length ? [`<b>${num(show[0])}</b> = ${c3(f[0][0])} = ${c3(f[0][1])}.`, `<b>${numE(show[0])}</b> = ${c3(f[0][0])} = ${c3(f[0][1])}.`] : ["Số nhỏ nhất như vậy là <b>1.729</b>, lớn hơn giới hạn này.", "The smallest such number is <b>1,729</b>, above this limit."], { k: A, all: true });
    push(1, ["Xét từng số tới n?", "Check every number up to n?"], ["Giới hạn là <b>1 tỉ</b> số, mỗi số lại phải thử nhiều giá trị a.", "The limit is <b>1 billion</b> numbers, each needing many values of a."], { k: 0 });
    push(1, ["Có bao nhiêu cặp lập phương?", "How many cube pairs are there?"], [`Vì b³ ≤ 1 tỉ nên b ≤ 1000: chỉ khoảng <b>nửa triệu</b> cặp. Ở đây có ${num(pairs)} cặp.`, `Since b³ ≤ 1 billion, b ≤ 1000: only about <b>half a million</b> pairs. Here there ${pairs === 1 ? "is 1" : `are ${numE(pairs)}`}.`], { k: A });
    push(2, ["Đi từ cặp ra tổng", "Go from pairs to sums"], ["Mỗi chấm là một cặp a ≤ b. Lấy <b>a³ + b³</b> rồi đếm trong bảng băm.", "Each dot is a pair a ≤ b. Take <b>a³ + b³</b> and count it in a hash map."], { k: 0, lines: [0] });
    const big = rows.filter((q) => q.hit.length || q.a <= 3).slice(0, 7); big.forEach((q, i) => { const pr = big[i - 1]?.a || 0; if (q.a > pr + 1) push(2, [`Các hàng a = ${pr + 1}..${q.a - 1}`, `Rows a = ${pr + 1}..${q.a - 1}`], ["Toàn tổng mới, <b>chưa gặp lại</b> tổng nào.", "All sums are new; <b>nothing is met twice</b>."], { k: q.a - 1, lines: [1, 2, 3] }); const h = q.hit[0]; push(2, h ? [`a = ${q.a}: gặp lại ${num(h[0])}`, `a = ${q.a}: ${numE(h[0])} again`] : [`a = ${q.a}: b tới ${q.hi}`, `a = ${q.a}: b goes up to ${q.hi}`], h ? [`${c3([h[1], h[2]])} = <b>${num(h[0])}</b>, trùng với ${c3(M.get(h[0])[0])}.${q.hit[1] ? ` Hàng này còn gặp lại ${num(q.hit[1][0])}.` : ""}`, `${c3([h[1], h[2]])} = <b>${numE(h[0])}</b>, the same as ${c3(M.get(h[0])[0])}.${q.hit[1] ? ` This row also meets ${numE(q.hit[1][0])} again.` : ""}`] : [`Từ ${num(2 * cu(q.a))} tới ${num(cu(q.a) + cu(q.hi))}, <b>${q.hi - q.a + 1}</b> tổng, đều mới.`, `From ${numE(2 * cu(q.a))} to ${numE(cu(q.a) + cu(q.hi))}: <b>${q.hi - q.a + 1}</b> sum${es(q.hi - q.a + 1)}, all new.`], { k: q.a, now: q.a, lines: [2, 3] }); });
    const la = big.at(-1)?.a || 0; if (A > la) push(2, [la + 1 < A ? `Các hàng a = ${la + 1}..${A}` : `a = ${A}`, la + 1 < A ? `Rows a = ${la + 1}..${A}` : `a = ${A}`], ["Không gặp lại tổng nào nữa.", "Nothing more is met twice."], { k: A, lines: [1, 2, 3] });
    push(2, ["Dừng ở đâu?", "Where to stop?"], [`Vì b ≥ a nên tổng nhỏ nhất của hàng a là 2a³. Với a = ${A + 1}: ${num(2 * cu(A + 1))} > ${num(N)}, <b>dừng</b>.`, `Since b ≥ a, the smallest sum in row a is 2a³. For a = ${A + 1}: ${numE(2 * cu(A + 1))} > ${numE(N)}, <b>stop</b>.`], { k: A, lines: [1] });
    end(answer.length ? [`Đáp án: <b>${ls}${answer.length > 6 ? "; …" : ""}</b>.`, `The answer: <b>${le}${answer.length > 6 ? "; …" : ""}</b>.`] : ["Không có tổng nào gặp hai lần: <b>[ ]</b>.", "No sum is met twice: <b>[ ]</b>."], ["Khoảng <b>nửa triệu</b> cặp khi n = 1 tỉ.", "About <b>half a million</b> pairs when n = 1 billion."], ["Tìm x từ mọi khả năng quá đắt? <b>Sinh ra x từ các mảnh</b> của nó.", "Searching all x is too costly? <b>Build x from its pieces</b>."], { k: A, all: true, lines: [4] });
    return { answer, steps, N, A: Math.min(A, 14), B: Math.min(B, 18), hi: rows.slice(0, 14).map((q) => q.hi), G: f, show };
  },

  draw(st, g, { N, A, B, hi, G, show, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const nf = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, "."), ne = (v) => String(v).replace(/\B(?=(\d{3})+$)/g, ",");
    chips("n", [[`n = ${nf(N)}`, `n = ${ne(N)}`]], () => "g3"); const c = Math.min(26, (W - 44) / Math.max(B, 1)), rh = Math.min(19, 190 / Math.max(A, 1)), x0 = W / 2 - (B - 1) * c / 2 + 8, y0 = y + 28, pal = ["g2", "g1", "g3", "g4"];
    g.text("bh", x0 - c / 2 - 14, y0 - 20, "a\\b", { size: 12.5, c: "soft" }); for (let b = 1; b <= B; b++) g.text("b" + b, x0 + (b - 1) * c, y0 - 20, b, { size: Math.min(12.5, c * .72) });
    for (let a = 1; a <= A; a++) { g.text("a" + a, x0 - c / 2 - 14, y0 + (a - 1) * rh, a, { size: 12.5, bold: st.now === a, c: st.now === a ? "g0" : "soft" }); for (let b = a; b <= Math.min(B, hi[a - 1]); b++) { const on = a <= st.k, gi = G.findIndex((p) => p.some((q) => q[0] === a && q[1] === b)), ps = gi >= 0 && G[gi].filter((q) => q[0] <= st.k).length > 1 && on, s = ps ? 14 : on ? 8 : 5; g.box("p" + a + "_" + b, x0 + (b - 1) * c, y0 + (a - 1) * rh, s, s, { r: 8, c: ps ? pal[gi % 4] : on ? "g0" : "line", fill: "solid" }); } }
    y = y0 + (A - 1) * rh + 22; note("nn", ["chấm lớn cùng màu: cùng một tổng", "large dots of one colour: the same sum"], { size: 13 });
    const L = G.map((p, i) => [p.filter((q) => q[0] <= st.k), i]).filter(([p]) => p.length > 1); if (L.length) chips("f", L.map(([p, i]) => [nf(show[i]), ne(show[i])]), (v, j) => pal[L[j][1] % 4]);
    if (st.done) ans(answer.length ? [`tìm được ${answer.length} số`, `${answer.length} number${answer.length === 1 ? "" : "s"} found`] : ["danh sách rỗng", "empty list"]);
    g.text("floor", 0, y, "");
  },
};
