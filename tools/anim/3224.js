const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3224, Minimum Array Changes to Make Differences Equal. For one mirror pair the price of a target difference X is a staircase of only 0, 1 or 2. Add the staircases of all pairs with a difference array and pick the cheapest X. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays of even length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 5, 0, 2, 3, 6, 0, 6], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 0, 1, 2, 4, 3], 4] },
    ex1: { name: ["Mọi hiệu đã bằng nhau", "All differences already equal"], input: [[0, 5, 5, 0], 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(3, 7); return [arr(2 * r(2, 4), () => r(0, k)), k];
  },
  code: [
    ["với mỗi cặp gương   a ≤ b,   d = b − a:", "for each mirror pair   a ≤ b,   d = b − a:"],
    ["    với tới = max(b,   k − a)          (hiệu lớn nhất nếu chỉ đổi 1 số)", "    reach = max(b,   k − a)          (largest difference with 1 change)"],
    ["    X = d tốn 0,     X ≤ với tới tốn 1,     còn lại tốn 2", "    X = d costs 0,     X ≤ reach costs 1,     the rest cost 2"],
    ["    ghi các bậc này vào mảng hiệu   (4 chỗ sửa)", "    write these steps into a difference array   (4 edits)"],
    ["cộng dồn để có giá của mọi X từ 0 tới k", "running sums give the price of every X from 0 to k"],
    ["trả về giá nhỏ nhất", "return the smallest price"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, h = n / 2, sm = k <= 8 && h <= 5, D = Array(k + 2).fill(0), T = []; for (let i = 0; i < h; i++) { let a = A[i], b = A[n - 1 - i]; if (a > b) [a, b] = [b, a]; const d = b - a, R = Math.max(b, k - a); D[0]++; D[R + 1]++; D[d]--; D[d + 1]++; if (sm) T.push({ i, a, b, d, R, row: Array.from({ length: k + 1 }, (_, x) => (x === d ? 0 : x <= R ? 1 : 2)) }); } let answer = n, c = 0, bx = 0; const S = []; for (let x = 0; x <= k; x++) { c += D[x]; if (sm) S.push(c); if (c < answer) { answer = c; bx = x; } }
    const rows = T.map((t) => t.row);
    push(0, ["Mọi cặp gương có cùng độ lệch", "Every mirror pair the same distance apart"], [`Được đổi một số thành giá trị bất kỳ từ 0 tới <b>${num(k)}</b>. Đổi ít số nhất.`, `A number may become anything from 0 to <b>${numE(k)}</b>. Change as few as possible.`], {});
    push(0, [`Đổi ít nhất ${num(answer)} số`, `Change at least ${numE(answer)}`], [`Chọn độ lệch chung <b>X = ${num(bx)}</b>.`, `Aim for the common difference <b>X = ${numE(bx)}</b>.`], {});
    push(1, ["Với mỗi X, xét mọi cặp?", "Check every pair for each X?"], ["Có <b>100.000</b> giá trị X và 50.000 cặp.", "That is <b>100,000</b> values of X times 50,000 pairs."], {});
    push(2, ["Giá của một cặp chỉ là 0, 1 hoặc 2", "A pair only costs 0, 1 or 2"], ["Nhìn giá đó theo X, ta có một <b>bậc thang</b> rất đơn giản.", "Seen as a function of X, it is a very simple <b>staircase</b>."], { T: 0, lines: [0] });
    T.forEach((t, z) => push(2, [`Cặp (${t.a}, ${t.b}): lệch ${t.d}, với tới ${t.R}`, `Pair (${t.a}, ${t.b}): gap ${t.d}, reach ${t.R}`], [`Đổi 1 số thì lệch được tới <b>max(${t.b}, ${k} − ${t.a}) = ${t.R}</b>.${t.R < k ? " Xa hơn phải đổi cả hai." : ""}`, `One change reaches up to <b>max(${t.b}, ${k} − ${t.a}) = ${t.R}</b>.${t.R < k ? " Beyond it, change both." : ""}`], { T: z + 1, i: t.i, lines: [1, 2, 3] })); if (!sm) push(2, ["Mỗi cặp là một bậc thang", "Each pair is a staircase"], ["Chỉ cần sửa 4 chỗ trong mảng hiệu.", "It takes 4 edits of a difference array."], { lines: [1, 2, 3] });
    push(2, ["Cộng các bậc thang lại", "Add the staircases"], [`Cột rẻ nhất là <b>X = ${num(bx)}</b>, giá ${num(answer)}.`, `The cheapest column is <b>X = ${numE(bx)}</b>, at ${numE(answer)}.`], { T: h, S, best: bx, lines: [4] });
    end([`Đổi ít nhất <b>${num(answer)}</b> số.`, `At least <b>${numE(answer)}</b> change${es(answer)}.`], ["Mỗi cặp 4 chỗ sửa, rồi cộng dồn: <b>O(n + k)</b>.", "4 edits per pair, then running sums: <b>O(n + k)</b>."], ["Mỗi phần góp một <b>bậc thang</b>? Hãy cộng bằng mảng hiệu.", "Each part adds a <b>staircase</b>? Sum them with a difference array."], { T: h, S, best: bx, lines: [5] });
    return { answer, steps, A, k, n, h, sm, rows };
  },

  draw(st, g, { A, k, n, h, sm, rows, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "g2"]; cells("a", A, (_, i) => { const p = Math.min(i, n - 1 - i); return st.T == null || st.done || st.best != null ? co[p] : p === st.i ? co[p] + "!" : p < st.T ? co[p] : ""; }, { max: 42, h: 34 }); if (st.T != null) { const R = rows.map((w, i) => (i < st.T ? w : Array(k + 1).fill(""))); if (st.S) R.push(st.S); table("t", R, (v, i, j) => (v === "" ? "-" : i === h ? (j === st.best ? "g2#" : "g2") : (v === 0 ? "g2!" : v === 1 ? "g4" : "red") + (st.i != null && i !== st.i ? "-" : "")), { top: Array.from({ length: k + 1 }, (_, x) => (x ? x : "X=0")), side: R.map((_, i) => (i === h ? ["tổng", "sum"] : i < st.T ? `${Math.min(A[i], A[n - 1 - i])}, ${Math.max(A[i], A[n - 1 - i])}` : "")), sw: 46, max: 34, h: 26 }); } }
    if (st.done) ans([`${answer} số cần đổi`, `${answer} change${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
