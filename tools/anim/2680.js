const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2680, Maximum OR. Numbers are written in bits; doubling moves a row one place to the left. All k doublings go to one number, because that reaches the highest bit. Which number? Try each, OR-ing it with everything before and after it. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[9, 12, 10], 1] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[8, 1, 2], 2] },
    ex1: { name: ["Các số giống nhau", "All the same"], input: [[3, 3, 3], 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 5), () => r(1, 15)), r(1, 3)];
  },
  code: [
    ["sau[i] = OR của các số từ i đến hết", "after[i] = OR of the numbers from i on"],
    ["trước = 0,     tốt = 0", "before = 0,     best = 0"],
    ["với i từ 0 đến n − 1:", "for i from 0 to n − 1:"],
    ["    tốt = max(tốt,   trước OR (A[i] × 2ᵏ) OR sau[i + 1])", "    best = max(best,   before OR (A[i] × 2ᵏ) OR after[i + 1])"],
    ["    trước = trước OR A[i]", "    before = before OR A[i]"],
    ["trả về tốt", "return best"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, B = A.map(BigInt), suf = Array(n + 1).fill(0n), T = []; for (let i = n - 1; i >= 0; i--) suf[i] = suf[i + 1] | B[i]; let pre = 0n, bs = 0n, bi = 0; for (let i = 0; i < n; i++) { const v = pre | (B[i] << BigInt(k)) | suf[i + 1], up = v > bs; if (up) { bs = v; bi = i; } T.push({ i, v: Number(v), up, b: Number(bs) }); pre |= B[i]; } const answer = Number(bs), mx = A.indexOf(Math.max(...A)), sm = n <= 6 && answer < 1024, L = answer.toString(2).length, t0 = T[mx].v;
    push(0, [`Nhân đôi tối đa ${k} lần`, `Double up to ${k} time${es(k)}`], ["Có thể dồn vào một số. Làm cho <b>OR của cả mảng</b> lớn nhất.", "The doublings may all go to one number. Make <b>the OR of everything</b> largest."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Dồn cả ${k} lần vào <b>${num(A[bi])}</b>.`, `Spend all ${k} on <b>${numE(A[bi])}</b>.`], { i: bi, v: answer, ok: true });
    push(1, ["Cứ nhân đôi số lớn nhất?", "Just double the largest?"], t0 < answer ? [`Dồn vào ${num(A[mx])} chỉ được <b>${num(t0)}</b>, thua ${num(answer)}.`, `Spending on ${numE(A[mx])} gives only <b>${numE(t0)}</b>, less than ${numE(answer)}.`] : [`Ở đây thì đúng (${num(t0)}), nhưng nhiều số có cùng bit cao nhất thì <b>chưa chắc</b>.`, `It works here (${numE(t0)}), but <b>not always</b> when several share the top bit.`], { i: mx, v: t0, bad: true });
    push(2, ["Dồn hết vào một số", "Spend all on one number"], [`Nhân đôi là <b>dịch trái một bit</b>. Chia nhỏ ra thì không số nào lên tới bit cao nhất có thể.`, `Doubling <b>shifts left one bit</b>. If split up, no number reaches the highest possible bit.`], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Thử ${A[t.i]} → ${A[t.i] * 2 ** k}: được ${t.v}`, `Try ${A[t.i]} → ${A[t.i] * 2 ** k}: gives ${t.v}`], t.up ? [`OR với các số trước và sau nó. Tốt nhất đến giờ: <b>${t.b}</b>.`, `OR it with those before and after. The best so far: <b>${t.b}</b>.`] : [`Không hơn ${t.b}.`, `No better than ${t.b}.`], { i: t.i, v: t.v, ok: t.up, lines: [2, 3, 4] })); else push(2, ["Thử từng số", "Try each number"], ["OR phần trước và OR phần sau đã có sẵn nên mỗi lần thử chỉ O(1).", "The OR before and the OR after are ready, so each try is O(1)."], { lines: [2, 3, 4] });
    end([`OR lớn nhất: <b>${num(answer)}</b>.`, `The largest OR: <b>${numE(answer)}</b>.`], ["Hai lượt duyệt: <b>O(n)</b>.", "Two passes: <b>O(n)</b>."], ["OR không trừ ngược được. Cần \"tất cả trừ một\"? Dùng <b>phần trước và phần sau</b>.", "OR cannot be undone. Need \"all but one\"? Use <b>before and after</b> parts."], { i: bi, v: answer, ok: true, lines: [5] });
    return { answer, steps, A, k, sm, L, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, k, sm, L, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const bt = (v) => { const q = v.toString(2).padStart(L, "0"); return [...q]; }, V = A.map((v, i) => (i === st.i ? v * 2 ** k : v)), rows = V.map(bt); let hi = st.v != null; const o = hi ? bt(st.v) : Array(L).fill(""); table("t", [...rows, o], (v, i) => (i === A.length ? (!hi ? "~" : v === "1" ? (st.bad ? "red!" : st.ok ? "g2!" : "g4") : "-") : v === "1" ? (i === st.i ? "g1!" : "g0") : i === st.i ? "" : "-"), { side: [...V.map((v, i) => (i === st.i ? `${A[i]} → ${v}` : String(v))), hi ? `OR = ${st.v}` : "OR"], sw: 74, max: 34, h: 30, size: 14 }); note("n", st.i != null ? [`dòng cam: dịch trái ${k} bit`, `orange row: shifted left by ${k}`] : [`mỗi dòng: một số viết theo bit, k = ${k}`, `each row: a number in bits, k = ${k}`], { size: 12.5 }); }
    if (st.done) ans([`OR ${out}`, `OR ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
