const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 368, Largest Divisible Subset. Sorted, a valid set becomes a chain in which each number divides the next, and checking the last link is enough. So for every number look for the longest chain it can extend. Viewers play, pause, step or scrub, switch language, change speed and try random four to eight different numbers from 1 to 40.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 24, 3, 8, 9, 16, 12]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3]] },
    ex1: { name: ["Mỗi số gấp đôi số trước", "Each twice the one before"], input: [[1, 2, 4, 8]] },
  },
  raw: (x) => x,
  expected: (c) => (c.accept ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const S = new Set(), n = r(4, 8), V = [1, 2, 3, 4, 5, 6, 8, 9, 10, 12, 15, 16, 18, 20, 24, 27, 30, 36, 40, 7]; while (S.size < n) S.add(V[r(0, V.length - 1)]); return [[...S]];
  },
  code: [
    ["xếp các số tăng dần", "sort the numbers in ascending order"],
    ["với mỗi số A[i]:", "for each number A[i]:"],
    ["    dài[i] = 1", "    len[i] = 1"],
    ["    với mọi j < i mà A[i] chia hết cho A[j]:", "    for every j < i where A[j] divides A[i]:"],
    ["        dài[j] + 1 lớn hơn:     dài[i] = dài[j] + 1,     trước[i] = j", "        len[j] + 1 is larger:     len[i] = len[j] + 1,     prev[i] = j"],
    ["bắt đầu từ ô có “dài” lớn nhất,     lần ngược theo “trước”", "start at the largest len,     walk back along prev"],
  ],

  record([Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = [...Q].sort((a, b) => a - b), n = A.length, Z = Array(n).fill(1), P = Array(n).fill(-1), S = []; let best = 0; for (let i = 0; i < n; i++) { const dv = []; for (let j = 0; j < i; j++) if (A[i] % A[j] === 0) { dv.push(j); if (Z[j] + 1 > Z[i]) { Z[i] = Z[j] + 1; P[i] = j; } } if (Z[i] > Z[best]) best = i; S.push({ i, dv }); } const ch = []; for (let i = best; i >= 0; i = P[i]) ch.unshift(i); const answer = ch.map((i) => A[i]), sm = n <= 9, gr = [A[0]]; for (let i = 1; i < n; i++) if (A[i] % gr.at(-1) === 0) gr.push(A[i]); const sh = (a, f) => a.slice(0, 9).map(f).join(", ") + (a.length > 9 ? ", …" : "");
    push(0, ["Nhóm số chia hết cho nhau, lớn nhất", "The largest set of mutual divisors"], ["Chọn thật nhiều số sao cho với <b>mọi cặp</b> được chọn, số lớn chia hết cho số nhỏ.", "Pick as many numbers as possible so that in <b>every pair</b> chosen, the smaller divides the larger."], { k: 0, raw: 1 });
    push(0, [`Lấy được ${num(answer.length)} số`, `${numE(answer.length)} number${es(answer.length)}`], [`Ví dụ <b>${sh(answer, num)}</b>.`, `For example <b>${sh(answer, numE)}</b>.`], { k: 0, ok: 1, raw: 1 });
    push(1, ["Đi từ số nhỏ nhất, chia hết thì lấy?", "Start small and take whatever fits?"], gr.length < answer.length ? [`Được ${sh(gr, num)}: chỉ <b>${num(gr.length)}</b> số. Lấy vội một số có thể <b>chặn</b> một dãy dài hơn.`, `That gives ${sh(gr, numE)}: only <b>${numE(gr.length)}</b>. A hasty pick can <b>block</b> a longer chain.`] : ["Ở đây tình cờ đủ, nhưng với 3, 4, 8, 9, 16 thì chỉ được 3, 9 thay vì 4, 8, 16. Còn thử mọi nhóm thì có 2<sup>n</sup> nhóm.", "It happens to work here, but from 3, 4, 8, 9, 16 it gets 3, 9 instead of 4, 8, 16. And trying all sets means 2<sup>n</sup> of them."], { k: 0, raw: 1, gr: gr.length < answer.length ? 1 : 0 });
    push(2, ["Xếp lại thì chỉ cần nhìn mắt xích cuối", "Once sorted, only the last link matters"], ["Nếu a chia hết b và b chia hết c thì a cũng chia hết c. Nên số mới chỉ cần <b>chia hết cho số cuối</b> của dãy.".replace("Nếu a chia hết b và b chia hết c thì a cũng chia hết c.", "Nếu c chia hết cho b, và b chia hết cho a, thì c cũng chia hết cho a."), "If a divides b and b divides c, then a divides c. So a new number only has to be <b>divisible by the last one</b> of a chain."], { k: 0, lines: [0] });
    if (sm) S.forEach((t) => { const x = A[t.i], p = P[t.i]; push(2, p < 0 ? [`${num(x)}: không chia hết cho số nào trước nó`, `${numE(x)}: nothing before divides it`] : [`${num(x)}: nối sau ${num(A[p])}, dài ${Z[t.i]}`, `${numE(x)}: extend ${numE(A[p])}, length ${Z[t.i]}`], p < 0 ? ["Tự nó là một dãy dài <b>1</b>.", "It is a chain of length <b>1</b> on its own."] : [`Chia hết cho ${t.dv.map((j) => `${num(A[j])} (dài ${Z[j]})`).join(", ")}. Lấy dãy <b>dài nhất</b> rồi thêm 1.`, `Divisible by ${t.dv.map((j) => `${numE(A[j])} (length ${Z[j]})`).join(", ")}. Take the <b>longest</b> chain and add 1.`], { k: t.i + 1, c: t.i, dv: t.dv, p, lines: p < 0 ? [1, 2] : [1, 3, 4] }); }); else push(2, ["Làm với từng số", "Do this for every number"], [`Dãy dài nhất có ${num(answer.length)} số.`, `The longest chain has ${numE(answer.length)}.`], { k: 0, lines: [1, 2, 3, 4] });
    push(2, ["Lần ngược để lấy ra dãy", "Walk back to read the chain"], [`Từ ${num(A[best])} đi ngược theo “trước”: <b>${sh([...answer].reverse(), num)}</b>.`, `From ${numE(A[best])} go back along prev: <b>${sh([...answer].reverse(), numE)}</b>.`], { k: n, ok: 1, lines: [5] });
    end([`<b>${sh(answer, num)}</b>`, `<b>${sh(answer, numE)}</b>`], ["Xét mọi cặp i, j: <b>O(n²)</b>.", "Every pair i, j is looked at: <b>O(n²)</b>."], ["Quan hệ <b>bắc cầu</b> thì chỉ cần so với phần tử cuối: bài này là <b>dãy con tăng dài nhất</b> trá hình.", "With a <b>transitive</b> relation compare only with the last element: this is <b>longest increasing subsequence</b> in disguise."], { k: n, ok: 1 });
    return { answer, steps, A: sm ? A : [], Q: sm ? Q : [], Z, P, ch, gr, sm, n, answer };
  },

  draw(st, g, { A, Q, Z, P, ch, gr, sm, n }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", ["(quá nhiều số để vẽ)", "(too many numbers to draw)"]); else { const cw = Math.min(50, (W - 54) / n), x0 = (W + 46 - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, ya = y + 92, ord = st.raw ? Q.map((v) => A.indexOf(v)) : A.map((_, i) => i), at = {}; ord.forEach((i, q) => { at[i] = q; }); const good = new Set(st.ok ? ch : st.gr ? gr.map((v) => A.indexOf(v)) : []); A.forEach((v, i) => { const c = st.c === i, d = st.dv && st.dv.includes(i), gd = good.has(i); g.box("a" + i, X(at[i]), ya, cw - 6, 38, { t: String(v), size: 17, bold: true, r: 6, c: gd ? (st.gr ? "red" : "g2") : c ? "g1" : d ? (st.p === i ? "g2" : "g3") : "g0", fill: c || gd ? "solid" : "tint", on: d }); }); const ar = (key, i, j, c, w) => { const d = at[i] - at[j]; g.line(key, X(at[j]), ya - 21, X(at[i]), ya - 21, { c, w, arrow: true, bend: Math.min(60, 10 + d * 9) }); }; if (st.dv && !st.ok) st.dv.forEach((j) => ar("e" + j, st.c, j, st.p === j ? "g2" : "g3", st.p === j ? 3 : 1.6)); if (st.ok && !st.raw) for (let q = 1; q < ch.length; q++) ar("k" + q, ch[q], ch[q - 1], "g2", 2.8); y = ya + 26; if (!st.raw) { g.text("zl", x0 - 8, y + 18, g.t(["dài", "len"]), { size: 13, a: "end", c: "soft" }); g.text("pl", x0 - 8, y + 50, g.t(["trước", "prev"]), { size: 13, a: "end", c: "soft" }); A.forEach((_, i) => { const on = i < st.k; g.box("z" + i, X(i), y + 18, cw - 6, 27, { t: on ? String(Z[i]) : "", size: 15, bold: true, r: 5, c: !on ? "line" : st.c === i ? "g1" : good.has(i) ? "g2" : "g3", fill: on ? "tint" : "none", on: st.c === i }); g.box("p" + i, X(i), y + 50, cw - 6, 27, { t: on ? (P[i] < 0 ? "–" : String(A[P[i]])) : "", size: 14, r: 5, c: !on ? "line" : "soft", fill: on ? "pane" : "none" }); }); } y += 70; }
    g.text("floor", 0, y, "");
  },
};
