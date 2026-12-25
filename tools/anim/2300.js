const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2300, Successful Pairs of Spells and Potions. Sort the potions once. For a given spell all strong enough potions form the right end of the row, so find where that end begins with a binary search and count what follows. Viewers play, pause, step or scrub, switch language, change speed and try random a few spells and potions.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 5], [6, 1, 9, 3, 4, 8], 24] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 1, 3], [1, 2, 3, 4, 5], 7] },
    ex1: { name: ["Có hai lọ giống nhau", "Two equal potions"], input: [[3, 1, 2], [8, 5, 8], 16] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 9)), arr(r(1, 8), () => r(1, 9)), r(1, 45)];
  },
  code: [
    ["xếp thuốc từ yếu tới mạnh", "sort the potions from weak to strong"],
    ["với mỗi thần chú s:", "for each spell s:"],
    ["    cần = success / s,   làm tròn lên", "    need = success / s,   rounded up"],
    ["    i = vị trí đầu tiên có thuốc ≥ cần          (tìm nhị phân)", "    i = first position with potion ≥ need          (binary search)"],
    ["    trả lời: m − i          (mọi lọ từ đó trở đi)", "    answer: m − i          (every potion from there on)"],
  ],

  record([A, B, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...B].sort((a, b) => a - b), m = S.length, n = A.length, answer = [], T = [], sm = m <= 10 && n <= 8 && Math.max(...A, ...B) < 1e4; A.forEach((s, z) => { const nd = Math.ceil(w / s); let lo = 0, hi = m; const pr = []; while (lo < hi) { const c = (lo + hi) >> 1; pr.push(c); if (S[c] >= nd) hi = c; else lo = c + 1; } answer.push(m - lo); if (sm) T.push({ z, s, nd, i: lo, pr }); });
    push(0, ["Ghép thần chú với thuốc", "Pair spells with potions"], [`Cặp thành công khi <b>tích ít nhất ${num(w)}</b>. Với mỗi thần chú, có mấy lọ thuốc ghép được?`, `A pair succeeds when the <b>product is at least ${numE(w)}</b>. For each spell, how many potions work?`], { P: 0 });
    push(0, [`Ví dụ thần chú ${num(A[0])}: ${num(answer[0])} lọ`, `For example spell ${numE(A[0])}: ${numE(answer[0])} potion${es(answer[0])}`], [`Cần lọ có sức mạnh từ <b>${num(Math.ceil(w / A[0]))}</b> trở lên.`, `It needs potions of strength <b>${numE(Math.ceil(w / A[0]))}</b> or more.`], { P: 0, z: 0, nd: [num(Math.ceil(w / A[0])), numE(Math.ceil(w / A[0]))], th: Math.ceil(w / A[0]) });
    push(1, ["Thử mọi cặp?", "Try every pair?"], [`Ở đây ${num(n * m)} cặp. Nhưng 100.000 thần chú và 100.000 lọ thì <b>10 tỉ</b> cặp.`, `Here ${numE(n * m)} pair${es(n * m)}. But 100,000 spells and 100,000 potions make <b>10 billion</b>.`], { P: 0 });
    push(2, ["Xếp thuốc theo sức mạnh", "Sort the potions by strength"], ["Lọ nào đủ mạnh thì mọi lọ mạnh hơn cũng đủ. Vậy các lọ ghép được luôn là <b>đoạn cuối</b> của hàng.", "If one potion is strong enough, so are all stronger ones. The good ones are always the <b>right end</b> of the row."], { P: 1, lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Thần chú ${num(t.s)}: cần từ ${num(t.nd)} trở lên`, `Spell ${numE(t.s)}: needs ${numE(t.nd)} or more`], [`Tìm nhị phân chỉ xem ${t.pr.length} lọ (<b>${t.pr.map((c) => num(S[c])).join(", ")}</b>). Có <b>${m - t.i}</b> lọ đủ mạnh.`, `The binary search looks at ${t.pr.length} potion${es(t.pr.length)} (<b>${t.pr.map((c) => numE(S[c])).join(", ")}</b>). <b>${m - t.i}</b> ${m - t.i === 1 ? "is" : "are"} strong enough.`], { P: 1, z: t.z, k: t.z + 1, i: t.i, pr: t.pr, nd: [num(t.nd), numE(t.nd)], lines: [1, 2, 3, 4] })); else push(2, ["Mỗi thần chú một lần tìm nhị phân", "One binary search per spell"], ["So với ngưỡng, không so tích, để khỏi tràn số.", "Compare with the threshold, not the product, to avoid overflow."], { P: 1, lines: [1, 2, 3, 4] });
    end([n <= 8 ? `Trả lời: <b>${answer.map((v) => num(v)).join(", ")}</b>.` : `Xong ${num(n)} thần chú.`, n <= 8 ? `Answers: <b>${answer.map((v) => numE(v)).join(", ")}</b>.` : `All ${numE(n)} spells done.`], ["Sắp xếp một lần, mỗi thần chú O(log m): <b>O((n + m) log m)</b>.", "Sort once, O(log m) per spell: <b>O((n + m) log m)</b>."], ["Điều kiện <b>chỉ đổi một lần</b> dọc theo hàng đã sắp? Tìm nhị phân.", "A condition that <b>flips once</b> along a sorted row? Binary search."], { P: 1, k: n, lines: [4] });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], S: sm ? S : [], sm, answer: answer.slice(0, 8), n };
  },

  draw(st, g, { A, B, S, sm, answer, n }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(lists too long to draw)"]); else { const m = S.length, R = st.P ? S : B, f = (v) => String(v), big = Math.max(...A, ...B) > 99; note("ns", ["thần chú và số lọ ghép được", "spells and how many potions work"], { size: 13, c: "soft" }); const cw = Math.min(46, (W - 10) / A.length), X = (i) => W / 2 + (i - (A.length - 1) / 2) * cw, y1 = y + 16; A.forEach((v, i) => { g.box("a" + i, X(i), y1, cw - 6, 30, { t: f(v), size: big ? 12 : 16, bold: true, r: 6, c: st.z === i ? "g1" : "g0", fill: "tint", on: st.z === i }); const kn = i < (st.k || 0); g.box("r" + i, X(i), y1 + 33, cw - 6, 26, { t: kn ? f(answer[i]) : "", size: 14, bold: true, r: 5, c: kn ? "g2" : "line", fill: kn ? "tint" : "none", dash: !kn, on: st.z === i && kn }); }); y = y1 + 58; note("np", st.P ? ["thuốc, đã sắp xếp", "potions, sorted"] : ["thuốc", "potions"], { size: 13, c: "soft" }); const pw = Math.min(44, (W - 10) / m), PX = (i) => W / 2 + (i - (m - 1) / 2) * pw, y2 = y + 18; R.forEach((v, i) => { const good = st.i != null ? i >= st.i : st.th != null ? v >= st.th : false, sk = st.i != null || st.th != null; g.box("p" + i, PX(i), y2, pw - 5, 32, { t: f(v), size: big ? 12 : 16, bold: true, r: 6, c: good ? "g2" : sk ? "soft" : "g3", fill: sk && !good ? "pane" : "tint", on: !!st.pr && st.pr.includes(i) }); }); y = y2 + 22; if (st.i != null && st.i < m) { g.line("br", PX(st.i) - pw / 2 + 4, y + 2, PX(m - 1) + pw / 2 - 4, y + 2, { c: "g2", w: 3 }); } y += 8; if (st.nd) chips("nd", [[`cần ≥ ${st.nd[0]}`, `need ≥ ${st.nd[1]}`]], () => "g1", { size: 13.5, h: 27 }); if (st.pr) note("lg", ["viền đậm: lọ được xem khi tìm nhị phân", "thick edge: potions the search looked at"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([`${n} câu trả lời`, `${n} answer${n === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
