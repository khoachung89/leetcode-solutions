const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2607, Make K-Subarray Sums Equal. Two windows next to each other differ by one number leaving and one entering, so those two must be equal. Jumping k at a time round the circle links the positions into gcd(n, k) groups; each group moves to its median. Viewers play, pause, step or scrub, switch language, change speed and try random short circular arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 8, 5, 1, 6, 9], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 1, 3], 2] },
    ex1: { name: ["Tất cả vào một nhóm", "All in one group"], input: [[1, 2, 3, 4, 5], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 9); return [arr(n, () => r(1, 9)), r(1, n)];
  },
  code: [
    ["g = ước chung lớn nhất của n và k", "g = greatest common divisor of n and k"],
    ["với mỗi nhóm bắt đầu ở s = 0 … g − 1:", "for each group starting at s = 0 … g − 1:"],
    ["    nhóm = A[s], A[s + g], A[s + 2g], …,     sắp tăng dần", "    group = A[s], A[s + g], A[s + 2g], …,     sorted"],
    ["    giữa = số đứng giữa nhóm", "    mid = the middle number of the group"],
    ["    tổng += tổng các | x − giữa |", "    total += sum of | x − mid |"],
    ["trả về tổng", "return total"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, gc = (a, b) => (b ? gc(b, a % b) : a), g0 = gc(n, k), sm = n <= 12 && A.every((v) => v < 1000), T = []; let answer = 0; const F = [...A]; for (let s = 0; s < g0; s++) { const L = []; for (let i = s; i < n; i += g0) L.push(A[i]); L.sort((a, b) => a - b); const md = L[L.length >> 1], c = L.reduce((x, v) => x + Math.abs(v - md), 0); answer += c; for (let i = s; i < n; i += g0) F[i] = md; if (sm) T.push({ s, L, md, c, tot: answer, F: [...F] }); }
    const sum = (st) => { let v = 0; for (let q = 0; q < k; q++) v += A[(st + q) % n]; return v; };
    push(0, [`Mọi đoạn ${num(k)} số có tổng bằng nhau`, `Every ${numE(k)} in a row, the same sum`], ["Mảng nối thành <b>vòng tròn</b>. Mỗi thao tác tăng hoặc giảm một số đi 1.", "The array forms <b>a circle</b>. Each step raises or lowers one number by 1."], { w: [0, k] });
    push(0, [`Ít nhất ${num(answer)} thao tác`, `At least ${numE(answer)} step${es(answer)}`], ["Đây là vòng tròn sau khi sửa.", "Here is the circle after the changes."], { v: sm ? F : null, col: true });
    push(1, ["Sửa từng đoạn một?", "Fix one window at a time?"], k < n && n <= 5000 && sm ? [`Hai đoạn đầu có tổng ${sum(0)} và ${sum(1)}. Các đoạn <b>đè lên nhau</b>, sửa đoạn này thì hỏng đoạn kia.`, `The first two sums are ${sum(0)} and ${sum(1)}. Windows <b>overlap</b>: fixing one breaks another.`] : ["Các đoạn <b>đè lên nhau</b>, sửa đoạn này thì hỏng đoạn kia.", "Windows <b>overlap</b>: fixing one breaks another."], { w: [1 % n, k] });
    push(2, ["Trượt đoạn đi một ô", "Slide the window by one"], [`Số ở vị trí i ra, số ở vị trí <b>i + ${num(k)}</b> vào. Tổng không đổi nên hai số đó <b>phải bằng nhau</b>.`, `Position i leaves, position <b>i + ${numE(k)}</b> enters. The sum stays, so these two <b>must be equal</b>.`], { j: [0], lines: [0] });
    push(2, [`Tách thành ${num(g0)} nhóm`, `${numE(g0)} separate group${es(g0)}`], [`Nhảy ${num(k)} ô mãi quanh vòng sẽ nối các vị trí cùng màu. Mỗi nhóm phải <b>thành một số</b>.`, `Jumping ${numE(k)} again and again links the same colours. Each group must become <b>one number</b>.`], { col: true, j: "all", lines: [0, 1] });
    T.forEach((t) => push(2, [`Nhóm ${t.L.join(", ")}: về ${t.md}`, `Group ${t.L.join(", ")}: to ${t.md}`], [`Về số đứng giữa là rẻ nhất: tốn <b>${t.c}</b>. Tổng ${t.tot}.`, `Moving to the middle number is cheapest: <b>${t.c}</b>. Total ${t.tot}.`], { col: true, ...t, v: t.F, lines: [2, 3, 4] })); if (!T.length) push(2, ["Mỗi nhóm về số đứng giữa", "Each group to its middle"], ["Cộng chi phí các nhóm.", "Add up the costs."], { lines: [1, 2, 3, 4] });
    end([`Ít nhất: <b>${num(answer)}</b> thao tác.`, `Fewest: <b>${numE(answer)}</b> step${es(answer)}.`], ["Sắp xếp các nhóm: <b>O(n log n)</b>.", "Sorting the groups: <b>O(n log n)</b>."], ["Các tổng bằng nhau? <b>Trừ hai đoạn kề nhau</b> để lộ ra điều kiện thật.", "Equal sums? <b>Subtract two neighbouring windows</b> to see the real condition."], { v: sm ? F : null, col: true, lines: [5] });
    return { answer, steps, A, k, n, G0: g0, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, n, G0, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const kd = ["g0", "g1", "g3", "g4", "g2", "red"], V = st.v || A, w = st.w, inW = (i) => w && (i - w[0] + n) % n < w[1], js = st.j === "all" ? A.map((_, i) => i) : st.j || [], hot = new Set(js === st.j ? js.flatMap((i) => [i, (i + k) % n]) : []), R = ring("a", V, (_, i) => (w ? (inW(i) ? "g1" : "-") : hot.size ? (hot.has(i) ? "g1!" : "") : st.col ? kd[i % G0 % 6] + (st.s != null && i % G0 === st.s ? "!" : "") : ""), { R: 74 }); js.forEach((i) => { const b = (i + k) % n; if (b === i) return; const p = R.at(i, R.R - R.r - 3), q = R.at(b, R.R - R.r - 3); g.line("j" + i, p[0], p[1], q[0], q[1], { c: st.col ? kd[i % G0 % 6] : "g1", w: 2.2, arrow: true }); }); if (st.L) { note("ln", ["nhóm đã sắp, số giữa có viền đậm:", "the group sorted, middle one in bold:"], { size: 12.5 }); chips("L", st.L, (_, i) => (i === st.L.length >> 1 ? "g2!" : ""), { size: 15, h: 28, min: 34 }); } else if (w) note("n", [`cam: một đoạn ${k} số`, `orange: one window of ${k}`], { size: 12.5 }); else note("n", st.col ? ["mỗi màu là một nhóm", "each colour is a group"] : [`mũi tên: nhảy ${k} ô`, `arrow: a jump of ${k}`], { size: 12.5 }); }
    if (st.done) ans([`${out} thao tác`, `${outE} step${outE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
