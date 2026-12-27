const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2475, Number of Unequal Triplets in Array. Group the equal values. A triplet of three different values has exactly one middle group, so each group adds elements before it times its size times elements after it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 4, 2, 4, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[4, 4, 2, 4, 3]] },
    ex1: { name: ["Mọi số bằng nhau", "All equal"], input: [[1, 1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 5))];
  },
  code: [
    "def unequalTriplets(nums):",
    "    before = result = 0",
    "    for c in Counter(nums).values():",
    "        after = len(nums) - before - c",
    "        result += before * c * after",
    "        before += c",
    "    return result",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, vals = [...new Set(A)], G = vals.map((v) => A.map((x, i) => i).filter((i) => A[i] === v)), order = G.flat(), small = n <= 12;
    let before = 0, answer = 0; const S = G.map((p) => { const c = p.length, after = n - before - c, add = before * c * after; answer += add; const q = { v: A[p[0]], c, b: before, a: after, add, sum: answer }; before += c; return q; });
    let plain = 0, first = null; for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) for (let k = j + 1; k < n; k++) if (A[i] !== A[j] && A[j] !== A[k] && A[i] !== A[k]) { plain++; first = first || [i, j, k]; } if (plain !== answer) throw new Error("recorded run differs from the triple loop");
    const tri = n * (n - 1) * (n - 2) / 6;
    push(0, ["Đếm bộ ba có ba giá trị khác nhau", "Count the triplets with three different values"], ["Chọn ba vị trí <b>i &lt; j &lt; k</b> sao cho ba số ở đó <b>đôi một khác nhau</b>.", "Pick three positions <b>i &lt; j &lt; k</b> whose numbers are <b>all different</b>."].map((s) => s.replace(/&lt;/g, "<")), {});
    push(0, [`Đáp án: ${num(answer)}`, `The answer: ${numE(answer)}`], first ? [`Ví dụ một bộ: <b>${first.map((i) => A[i]).join(", ")}</b> ở các vị trí ${first.join(", ")}.`, `One of them: <b>${first.map((i) => A[i]).join(", ")}</b> at positions ${first.join(", ")}.`] : ["Không đủ ba giá trị khác nhau.", "There are not three different values."], { pick: first || [] });
    push(1, [`Thử mọi bộ ba: ${num(tri)} bộ`, `Try every triplet: ${numE(tri)} of them`], [`Ba vòng lặp phải xem ${num(tri)} bộ để tìm ra ${num(answer)}. Với 100 số là <b>161.700</b> bộ: O(n³).`, `Three loops look at ${numE(tri)} triplets to find ${numE(answer)}. With 100 numbers that is <b>161,700</b>: O(n³).`], {});
    push(1, ["Ý chính: gom các số bằng nhau thành nhóm", "Key idea: put equal numbers into groups"], ["Thứ tự vị trí không quan trọng, chỉ cần ba số từ <b>ba nhóm khác nhau</b>. Mỗi bộ có đúng <b>một nhóm đứng giữa</b>.", "The positions do not matter, only that the three come from <b>three different groups</b>. Each triplet has exactly <b>one middle group</b>."], { grp: 1 });
    if (small) S.forEach((q, i) => push(2, [`Nhóm số ${q.v} đứng giữa: ${q.b} × ${q.c} × ${q.a} = ${q.add}`, `The ${q.v}s in the middle: ${q.b} × ${q.c} × ${q.a} = ${q.add}`], q.add ? [`Một số ở trước, một số trong nhóm, một số ở sau. Tổng: <b>${q.sum}</b>.`, `One number from before, one from the group, one from after. Total: <b>${q.sum}</b>.`] : [`${q.b ? "Phía sau" : "Phía trước"} không còn số nào nên nhóm này không đứng giữa được.${q.b ? "" : ` Có thêm ${q.c} số vào phần “trước”.`}`, `Nothing is ${q.b ? "after" : "before"} it, so this group cannot be the middle.${q.b ? "" : ` Its ${q.c} number${es(q.c)} join${q.c === 1 ? "s" : ""} the “before” part.`}`], { grp: 1, now: i, q, lines: [2, 3, 4, 5] })); else push(2, ["Lần lượt từng nhóm", "Group by group"], [`${vals.length} nhóm.`, `${vals.length} group${es(vals.length)}.`], { grp: 1, lines: [2, 3, 4, 5] });
    end(answer ? [`Cộng lại: ${S.filter((q) => q.add).slice(0, 8).map((q) => q.add).join(" + ")}${S.filter((q) => q.add).length > 1 ? ` = <b>${answer}</b>` : ""} bộ ba.`, `In total: ${S.filter((q) => q.add).slice(0, 8).map((q) => q.add).join(" + ")}${S.filter((q) => q.add).length > 1 ? ` = <b>${answer}</b>` : ""} triplet${es(answer)}.`] : ["Không có bộ nào: <b>0</b>.", "There is no such triplet: <b>0</b>."], ["Đếm nhóm rồi đi qua các nhóm một lượt: <b>O(n)</b>.", "Count the groups, then go through them once: <b>O(n)</b>."], ["Đếm bộ ba? Hãy <b>cố định phần tử ở giữa</b> rồi nhân số cách chọn bên trái với số cách chọn bên phải.", "Counting triplets? <b>Fix the middle one</b>, then multiply the choices on its left by the choices on its right."], { grp: 1, lines: [6] });
    return { answer, steps, A, n, G, S, small, order };
  },

  draw(st, g, { A, n, G, S, small, order, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!small) { note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); return; }
    const c = Math.min(46, (W - 12) / (n + (G.length - 1) * .35)), s = c - 4, cy = y + 40, col = ["g0", "g3", "g4", "g1", "g2"], gi = order.map((i) => G.findIndex((p) => p.includes(i))), tot = n * c + (st.grp ? (G.length - 1) * c * .35 : 0), xs = {};
    order.forEach((i, p) => { const pos = st.grp ? p : i; xs[i] = W / 2 - tot / 2 + (pos + .5) * c + (st.grp ? gi[p] * c * .35 : 0); });
    A.forEach((v, i) => { const k = G.findIndex((p) => p.includes(i)), pk = (st.pick || []).includes(i), now = st.now; g.box("a" + i, xs[i], cy, s, 38, { t: String(v), size: 18, bold: true, r: 7, ink: pk || now === k ? undefined : "ink", c: pk ? "g2" : now === undefined ? "g0" : k === now ? "g1" : k < now ? "g0" : "g3", fill: pk || now === k ? "solid" : "tint" }); if (!st.grp) g.text("i" + i, xs[i], cy + 31, String(i), { size: 12.5 }); });
    if (st.grp && st.now === undefined) G.forEach((p, k) => g.text("gc" + k, (xs[p[0]] + xs[p.at(-1)]) / 2, cy + 32, "×" + p.length, { size: 14, bold: true, c: "ink" }));
    y = cy + 48;
    if (st.q) { const q = st.q, u = Math.min(100, (W - 20) / 3), row = [["b", q.b, ["phía trước", "before"], "g0"], ["c", q.c, ["trong nhóm", "in group"], "g1"], ["d", q.a, ["phía sau", "after"], "g3"]]; row.forEach(([k, v, w, cc], i) => { const x = W / 2 + (i - 1) * u; g.text("w" + k, x, y + 6, w, { size: 13.5, c: cc, bold: true }); g.box("q" + k, x, y + 34, 46, 36, { t: String(v), size: 19, bold: true, c: cc, fill: "tint", ink: "ink", r: 7 }); if (i) g.text("x" + k, x - u / 2, y + 34, "×", { size: 20, bold: true, c: "ink" }); }); y += 62; note("s", [`= ${q.add},  tổng tới giờ: ${q.sum}`, `= ${q.add},  total so far: ${q.sum}`], { size: 15.5, bold: true, c: "g2" }); } else if (st.grp && !st.done) y += 0;
    if (st.done) { note("p", S.map((q) => `${q.b}×${q.c}×${q.a}`).join("  +  "), { size: 14.5, bold: true, c: "ink" }); ans(String(answer)); }
    g.text("floor", 0, y, "");
  },
};
