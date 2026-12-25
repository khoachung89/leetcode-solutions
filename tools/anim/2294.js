const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2294, Partition Array Such That Maximum Difference Is K. Put the numbers on a line. The smallest one needs a group, and that group can hold everything up to k above it, so take all of that. Then start again from the first number left over. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 12, 4, 3, 9, 10, 6], 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 6, 1, 2, 5], 2] },
    ex1: { name: ["k bằng 0", "k is zero"], input: [[2, 2, 4, 5], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => r(0, 15)), r(0, 5)];
  },
  code: [
    ["sắp xếp các số,     nhóm = 0,     đầu = chưa có", "sort the numbers,     groups = 0,     start = none"],
    ["với mỗi số x, từ nhỏ tới lớn:", "for each number x, from small to large:"],
    ["    chưa có đầu hoặc x − đầu > k:     nhóm += 1,     đầu = x", "    no start yet or x − start > k:     groups += 1,     start = x"],
    ["    không thì x vào nhóm đang mở", "    otherwise x joins the open group"],
    ["trả về nhóm", "return groups"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...A].sort((a, b) => a - b), Gp = [], n = A.length; S.forEach((x) => { if (!Gp.length || x - Gp[Gp.length - 1][0] > k) Gp.push([x, [x]]); else Gp[Gp.length - 1][1].push(x); }); const answer = Gp.length, lo = S[0], hi = Math.max(S[n - 1], Math.min(Gp[Gp.length - 1][0] + k, S[n - 1] + 4)), sm = hi - lo <= 22 && n <= 12, fx = new Set(S.map((x) => Math.floor(x / (k + 1)))).size;
    push(0, ["Chia thành ít nhóm nhất", "Split into the fewest groups"], [`Trong mỗi nhóm, số lớn nhất trừ số nhỏ nhất <b>không quá ${num(k)}</b>. Thứ tự ban đầu không quan trọng.`, `In each group, the largest minus the smallest is <b>at most ${numE(k)}</b>. The original order does not matter.`], { g: 0 });
    push(0, [`Cần ${num(answer)} nhóm`, `${numE(answer)} group${es(answer)} needed`], sm ? [Gp.map((q) => q[1].join(" ")).join(" | "), Gp.map((q) => q[1].join(" ")).join(" | ")] : ["Mỗi nhóm phủ một đoạn của trục số.", "Each group covers a stretch of the line."], { g: answer });
    push(1, ["Kẻ sẵn các đoạn bằng nhau?", "Use ready-made equal stretches?"], fx > answer ? [`Chia theo 0…${num(k)}, ${num(k + 1)}…${num(2 * k + 1)}, … thì cần <b>${num(fx)}</b> nhóm. Đoạn phải <b>bắt đầu ở một số có thật</b>.`, `With 0…${numE(k)}, ${numE(k + 1)}…${numE(2 * k + 1)}, … we need <b>${numE(fx)}</b>. A stretch should <b>start at a real number</b>.`] : ["Lần này không thiệt, nhưng đoạn nên <b>bắt đầu ở một số có thật</b> để khỏi phí chỗ.", "No loss here, but a stretch should <b>start at a real number</b> to waste no room."], { g: 0 });
    push(2, ["Số nhỏ nhất phải vào một nhóm", "The smallest number needs a group"], [`Nhóm của nó chứa được mọi số lớn hơn nó tới ${num(k)}. Cứ <b>lấy hết</b>: càng lấy nhiều, phần còn lại càng dễ.`, `Its group can hold everything up to ${numE(k)} above it. <b>Take it all</b>: the more it takes, the easier the rest.`], { g: 0, lines: [0] });
    if (sm) Gp.forEach(([s, q], z) => push(2, [`Nhóm ${z + 1}: từ ${s} tới ${s + k}`, `Group ${z + 1}: from ${s} to ${s + k}`], [`Lấy được <b>${q.join(", ")}</b>.${z < answer - 1 ? ` Số kế tiếp ${Gp[z + 1][0]} vượt quá ${s + k}.` : " Hết số."}`, `It takes <b>${q.join(", ")}</b>.${z < answer - 1 ? ` The next one, ${Gp[z + 1][0]}, is beyond ${s + k}.` : " Nothing is left."}`], { g: z + 1, cur: z, lines: [1, 2, 3] })); else push(2, ["Quét từ nhỏ tới lớn", "Scan from small to large"], ["Vượt quá đầu + k thì mở nhóm mới.", "Beyond start + k, open a new group."], { lines: [1, 2, 3] });
    end([`Ít nhất <b>${num(answer)}</b> nhóm.`, `At least <b>${numE(answer)}</b> group${es(answer)}.`], ["Sắp xếp rồi quét một lượt: <b>O(n log n)</b>.", "Sort, then one pass: <b>O(n log n)</b>."], ["Phủ các điểm bằng ít đoạn nhất? Đặt đoạn <b>từ điểm trái nhất</b> chưa phủ.", "Cover points with few stretches? Start at the <b>leftmost</b> uncovered point."], { g: answer, lines: [4] });
    return { answer, steps, S: sm ? S : [], st0: sm ? Gp.map((q) => q[0]) : [], k0: k, lo, hi, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { S, st0, k0, lo, hi, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(các số quá xa nhau để vẽ)", "(numbers too far apart to draw)"]); else { const u = Math.min(34, (W - 30) / (hi - lo + 1)), X = (v) => W / 2 + (v - (lo + hi) / 2) * u, r = Math.min(12.5, u / 2 - 0.5), kd = ["g0", "g1", "g3", "g4"], cn = {}; S.forEach((v) => { cn[v] = (cn[v] || 0) + 1; }); const mxs = Math.max(...Object.values(cn)), step = 2 * r + 2, base = y + mxs * step + 16, sn = {}; const gi = (v) => { let z = -1; st0.forEach((s, i) => { if (v >= s && v <= s + k0) z = z < 0 ? i : z; }); return z; }; st0.slice(0, st.g).forEach((s, z) => { const a = X(s) - u / 2 + 1, b = Math.min(X(s + k0) + u / 2 - 1, W - 6); g.box("g" + z, (a + b) / 2, base - (mxs * step) / 2 - 2, b - a, mxs * step + 12, { c: kd[z % 4], fill: "tint", r: 9, layer: 0, on: st.cur === z }); g.text("gt" + z, (a + b) / 2, base + 30, st0.length > 5 || b - a < 50 ? String(z + 1) : ["nhóm " + (z + 1), "group " + (z + 1)], { size: 12.5, bold: true, c: kd[z % 4] }); }); g.line("ax", X(lo) - u / 2, base + 8, X(hi) + u / 2, base + 8, { c: "soft", w: 1.5 }); for (let v = lo; v <= hi; v++) g.line("tk" + v, X(v), base + 5, X(v), base + 11, { c: "soft", w: 1.2 }); S.forEach((v, i) => { sn[v] = (sn[v] || 0) + 1; const z = gi(v), on = z >= 0 && z < st.g; g.box("p" + i, X(v), base - (sn[v] - 0.5) * step, 2 * r, 2 * r, { t: String(v), size: r < 10 ? 11 : 13, bold: true, r, c: on ? kd[z % 4] : "soft", fill: on ? "solid" : "pane" }); }); y = base + 46; }
    if (st.done) ans([`${out} nhóm`, `${outE} group${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
