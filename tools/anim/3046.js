const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3046, Split the Array. Each half takes a value at most once and there are only two halves, so the split works exactly when no value appears three times. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 4, 1, 2, 2, 3]] },
    ex1: { name: ["Một số có ba bản", "One value has three copies"], input: [[7, 5, 7, 7, 8, 6]] },
    ex2: { name: ["Số nào cũng có đôi", "Everything comes in pairs"], input: [[1, 2, 3, 1, 2, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(2, 4); return [arr(n, () => r(1, n))];
  },
  code: [
    "count = Counter()",
    "for x in nums:",
    "    count[x] += 1",
    "    if count[x] > 2:",
    "        return False",
    "return True",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, h = n / 2, K = [...new Set(A)].sort((a, b) => a - b), C = K.map(() => 0), S = []; let bad = -1;
    for (let i = 0; i < n && bad < 0; i++) { const j = K.indexOf(A[i]); C[j]++; if (C[j] > 2) bad = j; S.push({ i, j, C: [...C] }); }
    const answer = bad < 0;
    if (Math.max(...K.map((v) => A.filter((x) => x === v).length)) <= 2 !== answer) throw new Error("recorded run differs from counting afterwards");
    if (n <= 10) { let ok = false; for (let m = 0; m < 1 << n; m++) { const p = A.filter((_, i) => m >> i & 1), q = A.filter((_, i) => !(m >> i & 1)); if (p.length === h && new Set(p).size === h && new Set(q).size === h) ok = true; } if (ok !== answer) throw new Error("recorded run differs from trying every split"); }
    const seen = {}, side = Array(n).fill(-1), sz = [0, 0];
    if (answer) { A.forEach((v, i) => { if (A.indexOf(v) !== A.lastIndexOf(v)) { side[i] = seen[v] ? 1 : 0; seen[v] = 1; sz[side[i]]++; } }); A.forEach((v, i) => { if (side[i] < 0) { side[i] = sz[0] < h ? 0 : 1; sz[side[i]]++; } }); }
    const cut = A.map((_, i) => (i < h ? 0 : 1)), dupL = (l) => l.find((v, i) => l.indexOf(v) !== i), d1 = dupL(A.slice(0, h)), d2 = dupL(A.slice(h)), dup = d1 ?? d2;
    let ways = 1; for (let i = 1; i <= h; i++) ways = ways * (h + i) / i; ways = Math.round(ways);
    const big = ways > 1e9, trap = answer && dup !== undefined;
    push(0, ["Chia thành hai nửa không có số lặp", "Split into two halves without repeats"], [`Mỗi nửa <b>${h}</b> số. Trong mỗi nửa, các số phải <b>khác nhau hết</b>. Có chia được không?`, `Each half gets <b>${h}</b> number${es(h)}, and within a half all of them must be <b>different</b>. Can it be done?`], {});
    push(0, answer ? ["Ví dụ này: chia được", "This example: yes, it can"] : ["Ví dụ này: không chia được", "This example: no, it cannot"], answer ? ["Đây là một cách chia. Không nửa nào có số lặp lại.", "Here is one way to do it. Neither half has a repeat."] : ["Có số xuất hiện quá nhiều lần, xếp kiểu gì cũng bị trùng.", "One value appears too often, so any split has a repeat."], answer ? { side } : { badv: K[bad] });
    push(1, trap ? ["Cắt đôi ngay ở giữa?", "Just cut it in the middle?"] : ["Thử mọi cách chia?", "Try every split?"], trap ? [`Nửa ${d1 !== undefined ? "đầu" : "sau"} có hai số <b>${dup}</b>, nhưng thế chưa có nghĩa là không chia được. Còn thử hết thì có tới ${big ? "hơn một tỉ" : num(ways)} cách chọn.`, `The ${d1 !== undefined ? "first" : "second"} half has two <b>${dup}</b>s, yet that does not mean it is impossible. And trying them all means ${big ? "over a billion" : numE(ways)} choices.`] : [`Có ${big ? "<b>hơn một tỉ</b>" : `<b>${num(ways)}</b>`} cách chọn ra một nửa, và số cách tăng rất nhanh khi mảng dài thêm.`, `There are ${big ? "<b>over a billion</b>" : `<b>${numE(ways)}</b>`} ways to pick one half, and that grows very fast with the array.`], trap ? { side: cut, dup, half: d1 !== undefined ? 0 : 1 } : {});
    push(1, ["Mỗi số chỉ có hai chỗ để đi", "Every value has only two places to go"], ["Mỗi nửa nhận nó tối đa một lần, nên <b>ba bản là hết cách</b>. Nếu không số nào quá hai bản: số có đôi chia mỗi nửa một bản, số chỉ có một bản thì chia đều cho đủ.", "Each half takes it at most once, so <b>three copies are too many</b>. With at most two copies each: pairs go one to each half, and singles fill up both halves evenly."], {});
    push(2, ["Đếm số bản của từng giá trị", "Count the copies of each value"], ["Lúc đầu mọi số đếm đều bằng 0. Số nào đếm tới 3 là dừng.", "Every count starts at 0. Stop as soon as one reaches 3."], { i: -1, C: K.map(() => 0), lines: [0] });
    S.forEach((q) => { const c = q.C[q.j], x = A[q.i]; push(2, c > 2 ? [`Gặp ${x} lần thứ ba: không chia được`, `A third ${x}: impossible`] : [`Gặp ${x}: ${c} bản`, `Meet ${x}: ${c} cop${c === 1 ? "y" : "ies"}`], c > 2 ? ["Chỉ có hai nửa, bản thứ ba chắc chắn bị trùng. <b>Dừng ngay</b>.", "There are only two halves, so the third copy must repeat somewhere. <b>Stop here</b>."] : c === 2 ? ["Vừa đủ: mỗi nửa giữ một bản.", "Just fits: one copy for each half."] : ["Nửa nào nhận cũng được.", "Either half can take it."], { i: q.i, C: q.C, lines: c > 2 ? [1, 2, 3, 4] : [1, 2, 3] }); });
    end(answer ? ["<b>Chia được</b>: không số nào quá hai bản.", "<b>Yes</b>: no value has more than two copies."] : [`<b>Không chia được</b>: số ${K[bad]} có ba bản.`, `<b>No</b>: there are three copies of ${K[bad]}.`], [`Đếm một lượt: <b>O(n)</b>, thay vì thử ${big ? "hơn một tỉ" : num(ways)} cách.`, `One counting pass: <b>O(n)</b>, instead of ${big ? "over a billion" : numE(ways)} splits.`], ["Hỏi “chia được không?” thì đừng vội chia. Hãy hỏi <b>mỗi giá trị có thể đi đâu</b>, rồi đếm.", "Asked “can it be split?”, do not start splitting. Ask <b>where each value could go</b>, then count."], answer ? { side, lines: [5] } : { badv: K[bad], C: S.at(-1).C, i: -1, lines: [4] });
    return { answer, steps, A, n, h, K };
  },

  draw(st, g, { A, n, h, K, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    const c = Math.min(46, (W - 12) / Math.max(n, 1)), s = c - 5, X = (i) => W / 2 + (i - (n - 1) / 2) * c, bh = 38;
    const y0 = y + bh / 2, split = !!st.side; let ya = y0;
    if (split) { const gap = 22, sc = Math.min(46, (W - 12 - gap) / n), at = [0, 0];
      const order = A.map((_, i) => { const d = st.side[i]; return [d, at[d]++]; });
      const HX = (d, k) => W / 2 + (d ? gap / 2 + (k + .5) * sc : -gap / 2 - (h - k - .5) * sc);
      A.forEach((v, i) => { const [d, k] = order[i], hot = st.dup === v && st.half === d; g.box("a" + i, HX(d, k), ya, sc - 5, bh, { t: v, size: Math.min(19, sc * .45), bold: true, r: 7, c: hot ? "red" : st.dup !== undefined ? "g0" : "g2", fill: hot ? "solid" : "tint", ink: hot ? undefined : "ink" }); });
      g.line("mid", W / 2, ya - 24, W / 2, ya + 24, { c: "soft", w: 2, dash: true });
      g.text("h1", W / 2 - gap / 2 - h * sc / 2, ya + 34, ["nửa 1", "half 1"], { size: 14 });
      g.text("h2", W / 2 + gap / 2 + h * sc / 2, ya + 34, ["nửa 2", "half 2"], { size: 14 });
      y = ya + 48;
    } else { A.forEach((v, i) => { const now = i === st.i, bad = st.badv === v || (st.C && now && st.C[K.indexOf(v)] > 2); g.box("a" + i, X(i), ya, s, bh, { t: v, size: Math.min(19, s * .5), bold: true, r: 7, c: bad ? "red" : now ? "g1" : st.C && i > st.i && st.badv === undefined ? "line" : "g0", fill: bad || now ? "solid" : "tint", ink: bad || now ? undefined : "ink" }); }); y = ya + bh / 2 + 14; }
    if (st.C) {
      note("cl", ["số bản của mỗi giá trị", "copies of each value"], { size: 14 });
      y += 4;
      const cw = Math.min(50, (W - 12) / K.length), u = 24, base = y + 3 * u + 4, XK = (j) => W / 2 + (j - (K.length - 1) / 2) * cw;
      K.forEach((v, j) => { for (let q = 0; q < 3; q++) { const on = q < st.C[j]; if (on || q < 2) g.box(`k${j}_${q}`, XK(j), base - (q + .5) * u, cw - 10, u - 4, { t: "", r: 4, c: on ? (q === 2 ? "red" : "g0") : "line", fill: on ? (q === 2 ? "solid" : "tint") : "pane", dash: !on }); } g.text("kv" + j, XK(j), base + 13, v, { size: 16, bold: true, c: "ink" }); });
      g.line("cap", XK(0) - cw / 2, base - 2 * u, XK(K.length - 1) + cw / 2, base - 2 * u, { c: "g1", w: 2, dash: true });
      y = base + 28;
      note("lim", ["vạch cam: tối đa hai bản", "orange line: at most two copies"], { size: 13.5 });
    }
    if (st.done) ans(answer ? ["chia được (true)", "yes (true)"] : ["không chia được (false)", "no (false)"]);
    g.text("floor", 0, y, "");
  },
};
