const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2457, Minimum Addition to Make Integer Beautiful. Adding a little only makes the digit sum grow; it drops when a digit rolls over to 0 and carries. So round up to the next multiple of 10, then 100, then 1000, until the sum is small enough. Viewers play, pause, step or scrub, switch language, change speed and try random numbers and digit-sum limits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [34887, 10] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [467, 6] },
    ex1: { name: ["Nhớ dồn một mạch", "A long carry"], input: [9996, 5] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 9) < 2 ? r(1, 99) : r(100, 999999), r(1, 14)];
  },
  code: [
    ["x = n,     p = 10", "x = n,     p = 10"],
    ["chừng nào tổng chữ số của x > ngưỡng:", "while digit sum of x > target:"],
    ["    x = (x chia nguyên p + 1) × p          (làm tròn lên bội kế tiếp của p)", "    x = (x div p + 1) × p          (round up to the next multiple of p)"],
    ["    p = p × 10", "    p = p × 10"],
    ["trả về x − n", "return x − n"],
  ],

  record([n, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const ds = (x) => [...String(x)].reduce((a, c) => a + +c, 0), T = [{ x: n, s: ds(n) }]; let x = n, p = 10; while (ds(x) > k) { const o = x; x = (Math.floor(x / p) + 1) * p; T.push({ x, s: ds(x), p, o }); p *= 10; } const answer = x - n, n1 = n + 1, s0 = ds(n);
    push(0, [`Làm tổng chữ số không quá ${num(k)}`, `Bring the digit sum down to ${numE(k)}`], ["Cộng thêm vào n một số <b>nhỏ nhất có thể</b>, được cộng 0.", "Add the <b>smallest possible</b> amount to n; adding 0 is allowed."], { u: 0 });
    push(0, answer ? [`Cộng thêm ${num(answer)}`, `Add ${numE(answer)}`] : ["Không cần cộng gì", "Nothing to add"], answer ? [`${num(n)} + ${num(answer)} = <b>${num(x)}</b>, tổng chữ số là ${ds(x)}.`, `${numE(n)} + ${numE(answer)} = <b>${numE(x)}</b>, digit sum ${ds(x)}.`] : [`Tổng chữ số đã là ${s0}.`, `The digit sum is already ${s0}.`], { u: 0, fin: answer > 0 });
    push(1, ["Cộng dần từng 1?", "Add 1 at a time?"], [`${num(n1)} có tổng chữ số ${ds(n1)}${ds(n1) > s0 ? ", còn <b>lớn hơn</b>" : ""}. Có khi phải thử tới <b>10¹²</b> số.`, `${numE(n1)} has digit sum ${ds(n1)}${ds(n1) > s0 ? ", even <b>larger</b>" : ""}. It could take <b>10¹²</b> tries.`], { u: 0, one: n1, os: ds(n1) });
    push(2, ["Tổng chỉ giảm khi có nhớ", "The sum drops only on a carry"], ["Một chữ số tràn thành 0 và đẩy 1 sang trái. Rẻ nhất là <b>làm tròn lên</b> bội số kế tiếp của 10, rồi 100, rồi 1000…", "A digit rolls to 0 and pushes 1 to the left. The cheapest way is to <b>round up</b> to the next multiple of 10, then 100, then 1000…"], { u: 0, lines: [0] });
    T.forEach((t, i) => push(2, i ? [`Tròn ${num(t.p)}: ${num(t.x)}`, `Round to ${numE(t.p)}: ${numE(t.x)}`] : [`Bắt đầu: tổng ${t.s}`, `Start: digit sum ${t.s}`], t.s > k ? [`Tổng chữ số ${t.s} > ${num(k)}: <b>chưa đủ nhỏ</b>.`, `Digit sum ${t.s} > ${numE(k)}: <b>still too large</b>.`] : [`Tổng chữ số ${t.s} ≤ ${num(k)}: <b>xong</b>.`, `Digit sum ${t.s} ≤ ${numE(k)}: <b>done</b>.`], { u: i, cur: true, lines: i ? [1, 2, 3] : [1] }));
    end([`${num(x)} − ${num(n)} = <b>${num(answer)}</b>.`, `${numE(x)} − ${numE(n)} = <b>${numE(answer)}</b>.`], ["Nhiều nhất một lần làm tròn cho mỗi chữ số: <b>O(d²)</b>, d ≤ 13.", "At most one rounding per digit: <b>O(d²)</b>, d ≤ 13."], ["Xét <b>khi nào giá trị mới giảm</b>, rồi chỉ thử đúng những chỗ đó.", "See <b>when the value can drop</b>, then try only those places."], { u: T.length - 1, lines: [4] });
    return { answer, steps, T, k0: k, n, x1: x, w0: Math.max(...T.map((t) => String(t.x).length)), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { T, k0, n, x1, w0, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = st.fin ? [T[0], T[T.length - 1]] : st.one ? [T[0], { x: st.one, s: st.os, p: 1 }] : T.slice(0, st.u + 1), L = String(st.one || 0).length > w0 ? w0 + 1 : w0, D = R.map((t) => String(t.x).padStart(L, " ").split("")), z = R.map((t) => (t.p ? String(t.p).length - 1 : 0)); note("k", [`cần tổng ≤ ${k0}`, `need a sum ≤ ${k0}`], { size: 13.5, bold: true }); const C = table("t", D.map((q, i) => [...q.map((c) => (c === " " ? null : c)), String(R[i].s)]), (v, i, j) => { if (j === L) return (R[i].s <= k0 ? "g2" : "red") + (i === R.length - 1 && !st.done ? "!" : ""); if (!i) return "g0"; if (st.one) return D[0][j] === v ? "" : "g1"; const zz = L - 1 - j < z[i] || (st.fin && v === "0"); return zz ? "-" : D[i - 1][j] !== v ? "g1!" : ""; }, { top: [...Array(L).fill(""), ["tổng", "sum"]], max: 36, h: 32, size: 17 }); note("lg", R.length > 1 ? ["cam: chữ số vừa tăng, mờ: đã về 0", "orange: just went up, faded: rolled to 0"] : ["cột cuối: tổng các chữ số", "last column: the digit sum"], { size: 12.5 });
    if (st.done) ans([`cộng ${out}`, `add ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
