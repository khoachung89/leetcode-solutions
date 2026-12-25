const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3664, Two-Letter Card Game. Cards with x in front and cards with x at the back never pair with each other, so they form two separate groups. The xx cards are jokers: try every way to split them between the groups. Viewers play, pause, step or scrub, switch language, change speed and try random hands of cards.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["ab", "ba", "aa", "ab", "bc", "ca", "aa", "ab", "ba", "aa"], "a"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["aa", "ab", "ba", "ac"], "a"] },
    ex1: { name: ["Chỉ toàn xx", "Only xx cards"], input: [["aa", "aa", "aa"], "a"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 11); return [arr(n, () => { const o = "abc"[r(0, 2)]; return ["a" + o, o + "a", "a" + o, o + "a", "aa"][r(0, 4)]; }), "a"];
  },
  code: [
    ["bỏ lá không có x;   c = số lá xx", "drop cards without x;   c = number of xx cards"],
    ["nhóm 1 = các lá x?,   nhóm 2 = các lá ?x", "group 1 = cards x?,   group 2 = cards ?x"],
    ["cặp(nhóm có t lá, loại đông nhất m lá) = min(⌊t / 2⌋,  t − m)", "pairs(group of t cards, largest kind has m) = min(⌊t / 2⌋,  t − m)"],
    ["với w = 0 … c:   cho w lá xx vào nhóm 1,   c − w lá vào nhóm 2", "for w = 0 … c:   give w xx cards to group 1,   c − w to group 2"],
    ["    kết quả = max(kết quả,   cặp(nhóm 1) + cặp(nhóm 2))", "    best = max(best,   pairs(group 1) + pairs(group 2))"],
  ],

  record([A, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A1 = A.filter((s) => s[0] === x && s[1] !== x), A2 = A.filter((s) => s[1] === x && s[0] !== x), c = A.filter((s) => s === x + x).length; const mk = (B, w) => { const all = [...B, ...Array(w).fill(x + x)], ct = {}; all.forEach((s) => { ct[s] = (ct[s] || 0) + 1; }); all.sort((p, q) => ct[q] - ct[p] || (p < q ? -1 : p > q ? 1 : 0)); const t = all.length, m = t ? Math.max(...Object.values(ct)) : 0; return { all, t, m, p: Math.min(Math.floor(t / 2), t - m) }; }; const S = []; let answer = 0, bw = 0; for (let w = 0; w <= c; w++) { const a = mk(A1, w), b = mk(A2, c - w); if (a.p + b.p > answer) { answer = a.p + b.p; bw = w; } S.push({ w, a, b, s: a.p + b.p, best: answer }); }
    push(0, [`Bỏ hai lá cùng chứa ${x}`, `Remove two cards that both have ${x}`], ["Hai lá phải <b>khác nhau đúng một vị trí</b>. Mỗi cặp được 1 điểm.", "They must <b>differ in exactly one place</b>. Each pair scores 1."], { all: 1 });
    push(0, [`Được tối đa ${num(answer)} điểm`, `At most ${numE(answer)} point${es(answer)}`], [`Lá không có <b>${x}</b> là vô dụng.`, `Cards without <b>${x}</b> are useless.`], { all: 2 });
    push(1, ["Ghép tùy ý rồi dừng?", "Pair up at will?"], ["Ghép sớm hai lá dễ ghép có thể để lại <b>những lá giống hệt nhau</b>, không ghép được nữa.", "Pairing easy cards early may leave <b>identical cards</b>, which never pair."], { all: 2 });
    push(1, [`${x}b với b${x} thì sao?`, `What about ${x}b with b${x}?`], [`Khác <b>cả hai</b> vị trí, không ghép được. Vậy có <b>hai nhóm tách rời</b>: ${x} đứng trước, và ${x} đứng sau.`, `They differ in <b>both</b> places, so no. That gives <b>two separate groups</b>: ${x} first, and ${x} last.`], { all: 3 });
    push(2, [`Lá ${x}${x} là quân đa năng`, `${x}${x} is a joker`], [c ? `Có <b>${c}</b> lá, ghép được với mọi lá của cả hai nhóm, nhưng <b>không ghép với nhau</b>.` : "Ở đây <b>không có</b> lá nào như vậy.", c ? `There ${c === 1 ? "is" : "are"} <b>${c}</b>. Each pairs with any card of either group, but <b>not with another joker</b>.` : "There are <b>none</b> here."], { all: 3, lines: [0, 1] });
    push(2, ["Một nhóm ghép được mấy cặp?", "How many pairs in one group?"], ["Hai lá <b>khác loại</b> là ghép được. Có t lá, loại đông nhất m lá: <b>min(⌊t / 2⌋, t − m)</b> cặp.", "Any two <b>different kinds</b> pair up. With t cards and m of the largest kind: <b>min(⌊t / 2⌋, t − m)</b> pairs."], { s: S[0], lines: [2] });
    S.slice(0, 12).forEach((q) => push(2, [`${q.w} lá ${x}${x} vào nhóm 1, ${c - q.w} vào nhóm 2`, `${q.w} joker${es(q.w)} to group 1, ${c - q.w} to group 2`], [`${q.a.p} + ${q.b.p} = <b>${q.s}</b> cặp. Tốt nhất tới giờ: <b>${q.best}</b>.`, `${q.a.p} + ${q.b.p} = <b>${q.s}</b> pair${es(q.s)}. Best so far: <b>${q.best}</b>.`], { s: q, lines: [3, 2, 4] }));
    end([`Tối đa <b>${num(answer)}</b> điểm.`, `At most <b>${numE(answer)}</b> point${es(answer)}.`], ["Đếm một lượt rồi thử từng cách chia: <b>O(n)</b>.", "One counting pass, then each split: <b>O(n)</b>."], ["Có quân đa năng? Chia về từng nhóm rồi <b>thử mọi cách chia</b>.", "Got jokers? Assign them to groups and <b>try every split</b>."], { s: S[bw], lines: [4] });
    return { answer, steps, A, x, S };
  },

  draw(st, g, { A, x, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kind = (s) => (!s.includes(x) ? "-" : s === x + x ? "g3" : s[0] === x ? "g0" : "g1");
    if (st.all) { const c = Math.min(50, (W - 8) / Math.min(7, A.length)); for (let i = 0; i < A.length; i += 7) { const sl = A.slice(i, i + 7); cells("a" + i, sl, (v) => (st.all === 1 ? "" : st.all === 2 ? (v.includes(x) ? "g0" : "-") : kind(v)), { max: c, h: 48, size: 18, base: i }); y += 4; } if (st.all === 3) note("k", [`xanh: ${x} đứng trước; cam: ${x} đứng sau; tím: ${x}${x}`, `blue: ${x} first; orange: ${x} last; purple: ${x}${x}`], { size: 13 }); }
    if (st.s) { const q = st.s, mx = Math.max(1, ...S.flatMap((z) => [z.a.t - z.a.p, z.b.t - z.b.p])), c = Math.min(48, (W - 10) / mx), h = 34, grp = (key, o, vi, en) => { note(key + "n", [`${vi}: ${o.t} lá, đông nhất ${o.m}, ghép ${o.p} cặp`, `${en}: ${o.t} cards, largest ${o.m}, ${o.p} pair${o.p === 1 ? "" : "s"}`], { size: 14, bold: true, c: "ink" }); const tp = o.t - o.p, X = (i) => W / 2 + (i - (Math.max(tp, 1) - 1) / 2) * c, y1 = y + h / 2 + 2, y2 = y1 + h + 16; for (let i = 0; i < tp; i++) g.box(key + "u" + i, X(i), y1, c - 5, h, { t: o.all[i], size: Math.min(15, c * 0.42), bold: true, r: 6, ...look(kind(o.all[i]) + (i < o.p ? "" : "~")) }); for (let i = 0; i < o.p; i++) { g.line(key + "l" + i, X(i), y1 + h / 2, X(i), y2 - h / 2, { c: "g2", w: 3.5, layer: 2 }); g.box(key + "d" + i, X(i), y2, c - 5, h, { t: o.all[tp + i], size: Math.min(15, c * 0.42), bold: true, r: 6, ...look(kind(o.all[tp + i])) }); } y = y2 + h / 2 + 12; }; grp("p", q.a, "nhóm 1", "group 1"); grp("q", q.b, "nhóm 2", "group 2"); }
    if (st.done) ans([`${answer} điểm`, `${answer} point${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
