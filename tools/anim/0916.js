const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 916, Word Subsets. Asking for one o and asking for two o's is just asking for two. Melt the whole second list into one shopping list of letters, then test each word against it once. Viewers play, pause, step or scrub, switch language, change speed and try random two short word lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["banana", "cabin", "nab", "anabas"], ["aa", "an", "bn"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["amazon", "apple", "facebook", "google", "leetcode"], ["e", "o"]] },
    ex1: { name: ["Không từ nào đạt", "No word fits"], input: [["abc", "def"], ["z"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = (m) => arr(r(1, m), () => "abcn"[r(0, 3)]).join(""), s = new Set(); for (let i = r(1, 6); i--;) s.add(w(8)); return [[...s], arr(r(1, 4), () => w(3))];
  },
  code: [
    ["cần[mọi chữ] = 0", "need[every letter] = 0"],
    ["với mỗi từ của danh sách hai:", "for each word of the second list:"],
    ["    cần[c] = lớn hơn của (cần[c], số chữ c trong từ)", "    need[c] = max(need[c], how many c in the word)"],
    ["với mỗi từ của danh sách một:", "for each word of the first list:"],
    ["    đủ cần[c] cho mọi chữ c:     nhận từ này", "    has need[c] for every letter c:     accept the word"],
  ],

  record([P, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ct = (w) => { const m = {}; for (const c of w) m[c] = (m[c] || 0) + 1; return m; }, nd = {}, sum = {}, S = []; Q.forEach((w, i) => { const m = ct(w), up = []; Object.keys(m).forEach((c) => { sum[c] = (sum[c] || 0) + m[c]; if (m[c] > (nd[c] || 0)) { nd[c] = m[c]; up.push(c); } }); if (Q.length <= 6) S.push({ i, w, m, up, nd: { ...nd } }); }); const ks = Object.keys(nd).sort(), T = P.map((w) => { const m = ct(w), k = ks.filter((c) => (m[c] || 0) < nd[c]); return { w, m, k }; }), answer = T.filter((t) => !t.k.length).map((t) => t.w), sw = P.filter((w) => { const m = ct(w); return ks.every((c) => (m[c] || 0) >= sum[c]); }), sm = P.length <= 7 && Q.length <= 6 && ks.length <= 8 && P.every((w) => w.length <= 10) && Q.every((w) => w.length <= 10), ls = (o) => Object.keys(o).sort().map((c) => `${o[c]} ${c}`).join(", ");
    push(0, ["Từ nào chứa đủ chữ cho mọi từ kia?", "Which words cover all the others?"], [`Một từ được nhận nếu với <b>từng từ</b> của danh sách hai, nó có đủ mọi chữ với đủ số lần. ${sm ? `Danh sách hai: <b>${Q.join(", ")}</b>.` : ""}`, `A word is accepted if for <b>each word</b> of the second list it has all its letters, often enough. ${sm ? `The second list: <b>${Q.join(", ")}</b>.` : ""}`], {});
    push(0, [`Nhận ${num(answer.length)} trong ${num(P.length)} từ`, `${numE(answer.length)} of ${numE(P.length)} accepted`], [!answer.length ? "Không từ nào đạt." : sm ? `${answer.join(", ")}.` : "Xem các bước sau.", !answer.length ? "No word fits." : sm ? `${answer.join(", ")}.` : "See the next steps."], { al: 1 });
    push(1, ["So từng từ với từng từ?", "Compare every word with every word?"], [`${num(P.length)} × ${num(Q.length)} = ${num(P.length * Q.length)} lần so. Với 10.000 từ mỗi bên là <b>100 triệu</b>. ${sw.length !== answer.length ? `Còn <b>cộng dồn</b> các chữ lại thì đòi quá nhiều: chỉ nhận ${sw.length} từ.` : "Còn cộng dồn các chữ của mọi từ lại thì đòi quá nhiều."}`, `${numE(P.length)} × ${numE(Q.length)} = ${numE(P.length * Q.length)} comparison${es(P.length * Q.length)}. With 10,000 words each, <b>100 million</b>. ${sw.length !== answer.length ? `And <b>adding up</b> all letters asks for too much: only ${sw.length} accepted.` : "And adding up the letters of all words asks for too much."}`], {});
    push(2, ["Gộp thành một danh sách chữ cần có", "Melt them into one list of needs"], ["Một từ đòi 1 chữ a, từ khác đòi 2 chữ a: đủ <b>2</b> là xong cả hai. Vậy với mỗi chữ chỉ giữ yêu cầu <b>lớn nhất</b>, không cộng.", "One word asks for 1 a, another for 2: having <b>2</b> serves both. So for each letter keep the <b>largest</b> demand, never the sum."], { nd: {}, lines: [0] });
    if (sm) { S.forEach((s) => push(2, [`Từ "${s.w}" cần ${ls(s.m)}`, `"${s.w}" needs ${ls(s.m)}`], [s.up.length ? `Yêu cầu mới của chữ ${s.up.sort().join(", ")}.` : "Đã đủ từ trước, không đổi gì.", s.up.length ? `A higher demand for ${s.up.sort().join(", ")}.` : "Already covered, nothing changes."], { nd: s.nd, up: s.up, lines: [1, 2] })); T.forEach((t, i) => push(2, t.k.length ? [`"${t.w}": thiếu ${t.k.join(", ")}`, `"${t.w}": short of ${t.k.join(", ")}`] : [`"${t.w}": đủ, nhận`, `"${t.w}": enough, accepted`], t.k.length ? [`${t.k.map((c) => `Cần ${nd[c]} chữ ${c}, có ${t.m[c] || 0}`).join(". ")}.`, `${t.k.map((c) => `Needs ${nd[c]} ${c}, has ${t.m[c] || 0}`).join(". ")}.`] : ["Mọi chữ đều có đủ số lần.", "Every letter occurs often enough."], { nd, u: i, k: i + 1, bad: t.k, lines: [3, 4] })); } else push(2, ["Gộp, rồi thử từng từ", "Melt, then test each word"], [`${num(Q.length)} từ gộp thành ${num(ks.length)} yêu cầu.`, `${numE(Q.length)} word${es(Q.length)} become ${numE(ks.length)} demand${es(ks.length)}.`], { nd: {}, lines: [1, 2, 3, 4] });
    end([!answer.length ? "Không từ nào được nhận: <b>[]</b>." : sm ? `<b>${answer.join(", ")}</b>` : `Nhận <b>${num(answer.length)}</b> từ.`, !answer.length ? "No word is accepted: <b>[]</b>." : sm ? `<b>${answer.join(", ")}</b>` : `<b>${numE(answer.length)}</b> accepted.`], ["Đọc mỗi từ một lần: <b>O(tổng số chữ)</b>.", "Each word is read once: <b>O(total letters)</b>."], ["Nhiều điều kiện cùng loại \"ít nhất k\" → <b>chỉ cần điều kiện chặt nhất</b>.", "Many demands of the kind \"at least k\" → <b>only the strictest matters</b>."], { nd: sm ? nd : {}, al: 1 });
    return { answer, steps, P: sm ? P : [], ks: sm ? ks : [], full: sm ? nd : {}, okk: T.map((t) => !t.k.length), sm, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { P, ks, full, okk, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const m = Math.max(...P.map((w) => w.length)), u = Math.min(28, (W - 40) / m), h = 31; if (st.nd) { const q = Math.min(58, (W - 90) / ks.length), x0 = 72 + (W - 72 - ks.length * q) / 2; g.text("nl", x0 - 8, y + 16, ["cần có", "needed"], { size: 13, c: "soft", a: "end" }); ks.forEach((c, i) => { const v = st.nd[c] || 0; g.box("k" + c, x0 + (i + 0.5) * q, y + 16, q - 5, 30, { t: c + " × " + v, size: 14, bold: true, r: 7, c: st.u != null && st.bad.includes(c) ? "red" : v ? "g3" : "line", ink: v ? undefined : "soft", fill: v ? "tint" : "pane", on: !!(st.up && st.up.includes(c)) || (st.u != null && st.bad.includes(c)) }); }); y += 46; } P.forEach((w, i) => { const cy = y + 14 + i * h, x0 = W / 2 - (m * u) / 2 - 8, dn = st.al || (st.k && i < st.k), ok = okk[i], cnt = {}; [...w].forEach((c, j) => { cnt[c] = (cnt[c] || 0) + 1; const us = dn && cnt[c] <= (full[c] || 0); g.box("w" + i + "_" + j, x0 + (j + 0.5) * u, cy, u - 3, h - 6, { t: c, size: 15, bold: true, r: 5, c: !dn ? "soft" : us ? (ok ? "g2" : "g1") : "line", fill: us ? "tint" : "pane", on: st.u === i && us }); }); if (dn) g.text("m" + i, x0 + w.length * u + 14, cy, ok ? "✓" : "✗", { size: 16, bold: true, c: ok ? "g2" : "red" }); }); y += P.length * h + 4; }
    if (st.done) ans([`nhận ${out} từ`, `${outE} word${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
