const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2370, Longest Ideal Subsequence. A chosen run can be continued if we know just its last letter, so keep one best length per letter. A new letter looks at the letters within k of it and adds one. Viewers play, pause, step or scrub, switch language, change speed and try random short words and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ahfgcebd", 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["acfgbd", 2] },
    ex1: { name: ["Chỉ nối chữ giống nhau", "Only equal letters join"], input: ["azazaz", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => "abcdefghijk"[r(0, 10)]).join(""), r(0, 4)];
  },
  code: [
    ["tốt[c] = 0 với mọi chữ c", "best[c] = 0 for every letter c"],
    ["với mỗi chữ c của s, từ trái sang:", "for each letter c of s, left to right:"],
    ["    m = lớn nhất trong tốt[c − k … c + k]", "    m = largest of best[c − k … c + k]"],
    ["    tốt[c] = m + 1", "    best[c] = m + 1"],
    ["trả về giá trị lớn nhất trong tốt", "return the largest value in best"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 11, L = [...new Set(s)].sort(), cd = (c) => c.charCodeAt(0), B = {}, len = Array(n).fill(0), pv = Array(n).fill(-1), last = {}, T = []; for (let i = 0; i < n; i++) { let m = 0, from = null; for (const c of L) if (Math.abs(cd(c) - cd(s[i])) <= k && (B[c] || 0) > m) { m = B[c]; from = c; } len[i] = m + 1; pv[i] = from == null ? -1 : last[from]; B[s[i]] = m + 1; last[s[i]] = i; if (sm) T.push({ i, c: s[i], from, m, B: L.map((c) => B[c] || 0) }); }
    const answer = Math.max(...len), P = []; for (let i = len.indexOf(answer); i >= 0; i = pv[i]) P.unshift(i); const gr = [0]; for (let i = 1; i < n; i++) if (Math.abs(cd(s[i]) - cd(s[gr[gr.length - 1]])) <= k) gr.push(i); const pw = P.slice(0, 40).map((i) => s[i]).join("");
    push(0, ["Dãy con có các chữ gần nhau", "A run of nearby letters"], [`Bỏ bớt vài chữ sao cho hai chữ đứng cạnh nhau cách nhau <b>không quá ${k}</b> trong bảng chữ cái. Giữ được nhiều nhất bao nhiêu?`, `Drop letters so that neighbours are <b>at most ${k}</b> apart in the alphabet. How many can stay?`], {});
    push(0, sm ? [`Giữ được ${answer}: ${pw}`, `${answer} can stay: ${pw}`] : [`Giữ được ${num(answer)} chữ`, `${numE(answer)} letters can stay`], ["Thứ tự trong chuỗi vẫn giữ nguyên.", "The order in the string stays the same."], { P });
    push(1, ["Gặp chữ nào nối được thì lấy?", "Take every letter that fits?"], gr.length < answer ? [`Chỉ được <b>${num(gr.length)}</b> chữ. Bắt đầu sớm chưa chắc đã tốt.`, `That keeps only <b>${numE(gr.length)}</b>. Starting early is not always best.`] : ["Lần này đủ, nhưng lấy sớm có thể <b>chặn mất</b> một dãy dài hơn.", "It works here, but taking early may <b>block</b> a longer run."], { P: gr, wr: true });
    push(2, ["Chỉ cần nhớ chữ cuối cùng", "Only the last letter matters"], ["Với mỗi chữ, giữ <b>độ dài lớn nhất</b> của dãy đang kết thúc bằng chữ đó.", "For each letter keep the <b>longest run</b> that ends with it."], { B: L.map(() => 0), lines: [0] });
    if (sm) T.forEach((t) => push(2, [`Chữ ${t.c}: dài ${t.m + 1}`, `Letter ${t.c}: length ${t.m + 1}`], t.from == null ? ["Quanh nó chưa có dãy nào: bắt đầu dãy mới, dài <b>1</b>.", "No run nearby yet: start a new one of length <b>1</b>."] : [`Trong khoảng cách ${k}, dài nhất là dãy kết thúc bằng <b>${t.from}</b> (${t.m}). Nối thêm: <b>${t.m + 1}</b>.`, `Within ${k}, the longest run ends with <b>${t.from}</b> (${t.m}). Add one: <b>${t.m + 1}</b>.`], { B: t.B, i: t.i, from: t.from, lines: [1, 2, 3] })); else push(2, ["Đi từng chữ từ trái sang", "Go letter by letter"], ["Mỗi chữ chỉ nhìn tối đa 26 ô.", "Each letter looks at 26 cells at most."], { lines: [1, 2, 3] });
    end([`Dài nhất: <b>${num(answer)}</b> chữ.`, `The longest has <b>${numE(answer)}</b> letter${es(answer)}.`], ["Mỗi chữ xem tối đa 26 ô: <b>O(26·n)</b>.", "Each letter checks 26 cells at most: <b>O(26·n)</b>."], ["Hỏi: để nối tiếp cần <b>nhớ điều gì ít nhất</b>? Ở đây chỉ một chữ.", "Ask: what is the <b>least to remember</b> to go on? Here, one letter."], { P, B: L.map((c) => B[c] || 0), lines: [4] });
    return { answer, steps, s: sm ? s : "", k0: k, L: sm ? L : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, k0, L, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const P = st.P || []; y += 22; const R = cells("s", [...s], (_, i) => (st.i === i ? "g1!" : P.includes(i) ? (st.wr ? "red" : "g2") : st.i != null && i < st.i ? "g0" : ""), { max: 38, idx: false, h: 32 }); for (let j = 1; j < P.length; j++) g.line("a" + j, R.X(P[j - 1]), R.y - 17, R.X(P[j]), R.y - 17, { c: st.wr ? "red" : "g2", w: 2.2, arrow: true, bend: 16 }); if (st.B) { note("l", ["Dài nhất, kết thúc bằng chữ này", "Longest run ending with this letter"], { c: "soft", size: 13 }); const cur = st.i != null ? s[st.i] : null, near = (c) => cur != null && Math.abs(c.charCodeAt(0) - cur.charCodeAt(0)) <= k0, cw = Math.min(38, (W - 16) / L.length), X = (j) => W / 2 + (j - (L.length - 1) / 2) * cw, H = 62, base = y + H + 16, mx = Math.max(answer, 1); L.forEach((c, j) => { const v = st.B[j], h = Math.max(v ? 6 : 2, (v / mx) * H), col = c === cur ? "g1" : c === st.from ? "g2" : near(c) ? "g3" : cur != null ? "soft" : "g0"; g.box("v" + c, X(j), base - h / 2, cw - 8, h, { c: v ? col : "line", fill: "tint", r: 3, on: c === cur || c === st.from }); g.text("n" + c, X(j), base - h - 9, String(v), { size: 13, bold: true, c: v ? col : "soft" }); g.box("c" + c, X(j), base + 15, cw - 5, 24, { t: c, size: 15, bold: true, r: 5, c: c === cur ? "g1" : near(c) ? "g3" : "soft", fill: c === cur || near(c) ? "tint" : "pane", on: c === cur }); }); y = base + 34; if (cur != null) note("w", [`tím và cam: cách ${cur} không quá ${k0}`, `purple and orange: at most ${k0} from ${cur}`], { size: 12.5, c: "g3" }); } }
    if (st.done) ans([`${out} chữ`, `${outE} letter${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
