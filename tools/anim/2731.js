const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2731, Movement of Robots. Time runs downward and each robot leaves a trail. Two robots bouncing off each other leave the same trails as two that walk straight through, so collisions can be ignored. Then only the final positions are sorted and their distances added. Viewers play, pause, step or scrub, switch language, change speed and try random three to five robots and a few seconds.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 3, 7, 5], "RRLL", 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[-2, 0, 2], "RLL", 3] },
    ex1: { name: ["Không ai gặp ai", "Nobody meets"], input: [[3, 6], "LR", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const S = new Set(), n = r(2, 5); while (S.size < n) S.add(r(0, 10)); return [[...S], arr(n, () => "LR"[r(0, 1)]).join(""), r(1, 4)];
  },
  code: [
    ["vị trí cuối:   đi phải thì x + d,   đi trái thì x − d          (coi như đi xuyên qua nhau)", "final place:   x + d going right,   x − d going left          (as if they pass through)"],
    ["sắp các vị trí cuối", "sort the final places"],
    ["tổng = 0,     trước = 0", "total = 0,     before = 0"],
    ["với i = 0, 1, …:     tổng += i × p[i] − trước,     trước += p[i]", "for i = 0, 1, …:     total += i × p[i] − before,     before += p[i]"],
    ["trả về tổng mod 1.000.000.007", "return total mod 1,000,000,007"],
  ],

  record([A, s, d]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = 1000000007n, big = BigInt, V = [...s].map((c) => (c === "R" ? 1 : -1)), E = A.map((x, i) => x + V[i] * d), S = [...E].sort((a, b) => a - b), T = []; let tot = 0n, pre = 0n; S.forEach((p, i) => { const add = big(i) * big(p) - pre; tot += add; pre += big(p); if (i) T.push({ i, p, add: String(add), sm0: String(tot) }); }); const answer = Number(((tot % M) + M) % M), sm = n <= 5 && d >= 1 && d <= 5 && Math.max(...A) - Math.min(...A) <= 14, sg = (v) => String(v).replace("-", "−"); let meet = 0; for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (A[i] < A[j] && V[i] > V[j] && A[j] - A[i] < 2 * d) meet++;
    push(0, ["Robot chạm nhau thì quay đầu", "Robots that meet turn around"], [`Mỗi giây đi một bước. Sau <b>${num(d)}</b> giây, tính tổng khoảng cách giữa <b>mọi cặp</b> robot.`, `One step per second. After <b>${numE(d)}</b> second${es(d)}, add the distances between <b>all pairs</b>.`], { t: 0 });
    push(0, [`Tổng khoảng cách là ${num(answer)}`, `The total distance is ${numE(answer)}`], [`Các robot dừng ở <b>${S.slice(0, 5).map(sg).join(", ")}${n > 5 ? ", …" : ""}</b>.`, `They stop at <b>${S.slice(0, 5).map(sg).join(", ")}${n > 5 ? ", …" : ""}</b>.`], { t: d, md: 1 });
    push(1, ["Mô phỏng từng va chạm?", "Simulate every collision?"], ["d tới <b>1.000.000.000</b> giây, và có va chạm ở giữa hai điểm nguyên.", "d reaches <b>1,000,000,000</b> seconds, and some collisions happen between whole points."], { t: 0 });
    if (sm) push(2, ["Thực tế: chạm thì quay đầu", "In reality: they turn around"], [meet ? "Mỗi màu là một robot. Các vệt <b>gãy khúc</b> ở chỗ chạm nhau." : "Mỗi màu là một robot. Ở đây không ai chạm ai.", meet ? "Each colour is one robot. The trails <b>bend</b> where they meet." : "Each colour is one robot. Nobody meets here."], { t: d, md: 1, lines: [0] });
    push(2, ["Coi như đi xuyên qua nhau", "Pretend they pass through"], ["<b>Cùng các vệt đó</b>, chỉ đổi tên robot. Đề không hỏi robot nào ở đâu, nên va chạm không quan trọng.", "<b>The very same trails</b>, only the names swap. Nobody asks which robot is where, so collisions do not matter."], { t: d, md: 2, lines: [0] });
    push(2, ["Sắp các vị trí cuối", "Sort the final places"], [`x + ${num(d)} nếu đi phải, x − ${num(d)} nếu đi trái.`, `x + ${numE(d)} going right, x − ${numE(d)} going left.`], { t: d, md: 2, S: sm, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Vị trí ${sg(t.p)}: thêm ${sg(t.add)}`, `Place ${sg(t.p)}: adds ${sg(t.add)}`], [`Khoảng cách tới ${t.i} robot đứng trước cộng lại. Tổng <b>${t.sm0}</b>.`, `Its distances to the ${t.i} robot${es(t.i)} before it. Total <b>${t.sm0}</b>.`], { t: d, md: 2, S: true, i: t.i, lines: [2, 3] })); else push(2, ["Cộng dồn sau khi sắp", "Add up after sorting"], ["Mỗi vị trí cách i vị trí trước tổng cộng i × p − (tổng trước).", "Each place is i × p − (sum before) from the earlier ones."], { lines: [2, 3] });
    end([`Tổng khoảng cách: <b>${num(answer)}</b>.`, `The total distance: <b>${numE(answer)}</b>.`], ["Sắp xếp là nặng nhất: <b>O(n log n)</b>.", "Sorting dominates: <b>O(n log n)</b>."], ["Các vật <b>giống hệt nhau</b> va vào nhau? Coi như chúng đi xuyên qua.", "<b>Identical</b> objects collide? Treat them as passing through."], { t: d, md: 2, S: sm, lines: [4] });
    return { answer, steps, A, V, d, E, S0: S, sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, V, d, E, S0, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const lo = Math.min(...A, ...E), hi = Math.max(...A, ...E), u = (W - 44) / Math.max(1, hi - lo), X = (v) => 22 + (v - lo) * u, h = 30, y0 = y + 42, by = A.map((_, i) => i).sort((a, b) => A[a] - A[b]), rk = A.map((_, i) => by.indexOf(i)), pos = (t) => A.map((x, i) => x + V[i] * t); for (let v = lo; v <= hi; v++) { g.text("x" + v, X(v), y0 - 32, String(v).replace("-", "−"), { size: 11, c: "soft" }); } for (let t = 0; t <= d; t++) g.line("h" + t, 8, y0 + t * h, W - 8, y0 + t * h, { c: "soft", w: 0.8, dim: true }); if (st.md === 2) A.forEach((x, i) => g.line("p" + i, X(x), y0, X(E[i]), y0 + st.t * h, { c: "g" + (rk[i] % 5), w: 3 })); else if (st.md === 1) for (let q = 0; q < st.t * 2; q++) { const a = pos(q / 2).sort((m, k) => m - k), b = pos((q + 1) / 2).sort((m, k) => m - k); a.forEach((v, k) => g.line(`r${q}_${k}`, X(v), y0 + (q / 2) * h, X(b[k]), y0 + ((q + 1) / 2) * h, { c: "g" + (k % 5), w: 3 })); } A.forEach((x, i) => g.box("s" + i, X(x), y0 - 12, 24, 20, { t: V[i] > 0 ? "→" : "←", size: 14, bold: true, r: 6, ...look("g" + (rk[i] % 5) + "!") })); if (st.md) [...new Set(E)].forEach((v) => g.box("e" + v, X(v), y0 + d * h, 11, 11, { r: 6, ...look("ink#") })); y = y0 + d * h + 16; if (!st.S) note("nn", ["thời gian chạy từ trên xuống", "time runs downward"], { size: 12.5 }); else { note("sn", ["vị trí cuối đã sắp:", "final places, sorted:"], { size: 13 }); cells("c", S0.map((v) => String(v).replace("-", "−")), (_, i) => (st.i == null ? "g2" : i === st.i ? "g2!" : i < st.i ? "g1" : "-"), { max: 44, h: 30, idx: false }); } }
    if (st.done) ans([`tổng ${out}`, `total ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
