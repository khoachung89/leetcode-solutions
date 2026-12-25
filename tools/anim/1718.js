const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1718, Construct the Lexicographically Largest Valid Sequence. The earliest places decide the order, so fill from left to right and try big numbers first. When a number does not fit anywhere, undo the last choice. The first full array is the largest. Viewers play, pause, step or scrub, switch language, change speed and try random sizes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Bốn số", "Four numbers"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9)];
  },
  code: [
    ["điền(i):", "fill(i):"],
    ["    ô i đã có số:     sang ô kế", "    cell i is taken:     go to the next"],
    ["    hết ô:     xong,     trả về đúng", "    no cells left:     done,     return true"],
    ["    với v = n, n − 1, …, 1 chưa dùng:", "    for v = n, n − 1, …, 1 not used yet:"],
    ["        ô i + v còn trống          (v = 1 chỉ cần ô i):     đặt v vào cả hai", "        cell i + v is free          (v = 1 needs only cell i):     put v in both"],
    ["        điền(i + 1) được:     trả về đúng,     không thì gỡ v ra", "        fill(i + 1) works:     return true,     otherwise take v out"],
    ["    trả về sai", "    return false"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const N = 2 * n - 1, answer = Array(N).fill(0), us = Array(n + 1).fill(false), T = []; let tries = 0, undo = 0; const rec = (o) => { if (T.length < 40) T.push({ a: answer.slice(), ...o }); }; const go = (i) => { while (i < N && answer[i]) i++; if (i === N) return true; const no = []; for (let v = n; v; v--) { if (us[v]) continue; tries++; const j = v > 1 ? i + v : i; if (j >= N || answer[j]) { no.push(v); continue; } us[v] = true; answer[i] = answer[j] = v; rec({ i, j, v, no: no.slice() }); if (go(i + 1)) return true; us[v] = false; answer[i] = answer[j] = 0; undo++; rec({ i, j, v, un: true }); no.push(v); } return false; }; go(0); const sm = n <= 7 && T.length <= 14, fi = T.findIndex((t) => t.un), stuck = fi > 0 ? T[fi - 1].a : null;
    push(0, [`Xếp số từ 1 tới ${n} cho lớn nhất`, `Arrange 1 to ${n} as large as possible`], ["Số 1 dùng một lần. Mỗi số v khác dùng <b>hai lần, cách nhau đúng v ô</b>. Tìm dãy lớn nhất, so từ trái sang.", "Use 1 once. Every other v appears <b>twice, exactly v cells apart</b>. Find the largest array, comparing from the left."], { a: Array(N).fill(0) });
    push(0, ["Dãy lớn nhất", "The largest array"], [`${answer.join(", ")}.`, `${answer.join(", ")}.`], { a: answer, arcs: true });
    push(1, ["Cứ đặt số lớn nhất vừa chỗ?", "Just place the largest that fits?"], stuck ? ["Có lúc đi tiếp <b>không còn số nào vừa</b>. Phải biết quay lại gỡ bớt.", "Sometimes later <b>no number fits any more</b>. We must be able to step back."] : ["Ở đây thì trót lọt, nhưng với n khác có lúc <b>không còn số nào vừa</b>, phải biết quay lại.", "It works out here, but for other n sometimes <b>nothing fits</b> and we must step back."], { a: stuck || Array(N).fill(0), arcs: true, bad: !!stuck });
    push(2, ["Ô bên trái quyết định trước", "The left cells decide first"], ["Đi từ trái sang, mỗi ô thử số lớn trước. Dãy đầy đủ <b>đầu tiên</b> tìm được chính là lớn nhất, nên dừng ngay.", "Go left to right, trying big numbers first in each cell. The <b>first</b> complete array found is the largest, so stop there."], { a: Array(N).fill(0), lines: [0, 3] });
    if (sm) T.forEach((t) => push(2, t.un ? [`Gỡ số ${t.v} ở ô ${t.i}`, `Take ${t.v} out of cell ${t.i}`] : [t.v > 1 ? `Số ${t.v} vào ô ${t.i} và ${t.j}` : `Số 1 vào ô ${t.i}`, t.v > 1 ? `Put ${t.v} in cells ${t.i} and ${t.j}` : `Put 1 in cell ${t.i}`], t.un ? ["Đi tiếp thì <b>không số nào vừa</b>. Thử số nhỏ hơn ở ô này.", "Ahead, <b>nothing fits</b>. Try a smaller number here."] : [t.no.length ? `Số ${t.no.join(", ")} không vừa ở ô này.` : "Đây là số lớn nhất còn lại.", t.no.length ? `${t.no.join(", ")} ${t.no.length > 1 ? "do" : "does"} not fit here.` : "It is the largest one left."], { a: t.a, arcs: true, now: [t.i, t.j], un: t.un ? t.v : 0, lines: t.un ? [5] : [1, 3, 4] })); else push(2, ["Thử, hỏng thì gỡ ra", "Try, and undo when stuck"], [`Đặt thử ${num(tries)} lần, phải gỡ ${num(undo)} lần.`, `${numE(tries)} tries and ${numE(undo)} undo${undo === 1 ? "" : "s"}.`], { a: answer, arcs: true, lines: [1, 2, 3, 4, 5] });
    end([`Dãy lớn nhất: <b>${answer.join(", ")}</b>.`, `The largest: <b>${answer.join(", ")}</b>.`], ["Xấu nhất là hàm mũ, nhưng thử số lớn trước nên với n ≤ 20 xong <b>gần như ngay</b>.", "Exponential at worst, but trying big numbers first finishes <b>almost at once</b> for n ≤ 20."], ["Cần dãy lớn nhất? <b>Điền từ trái, thử lớn trước</b>, gặp lời giải đầu tiên là dừng.", "Want the largest array? <b>Fill from the left, biggest first</b>, and stop at the first solution."], { a: answer, arcs: true, lines: [2] });
    return { answer, steps, n, N, answer };
  },

  draw(st, g, { n, N, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = ["g0", "g0", "g1", "g3", "g4", "red", "g2", "g0", "g1", "g3"], u = Math.min(46, (W - 10) / N), X = (i) => W / 2 + (i - (N - 1) / 2) * u, bmax = Math.min(62, 20 + n * 6), ya = y + bmax + 26; const fst = {}; st.a.forEach((v, i) => { if (!v) return; if (fst[v] == null) fst[v] = i; else if (st.arcs) g.line("e" + v, X(fst[v]), ya - 18, X(i), ya - 18, { c: st.bad ? "soft" : C[v % 10], w: 2.6, bend: 10 + (bmax - 10) * (v / n) }); }); st.a.forEach((v, i) => { const now = st.now && st.now.includes(i), un = now && st.un; g.box("c" + i, X(i), ya, u - 4, 34, { t: v ? String(v) : "", size: u < 24 ? 13 : 18, bold: true, r: 6, c: un ? "red" : v ? C[v % 10] : st.bad ? "red" : "line", fill: v && !un ? "tint" : "pane", on: now, dash: !v }); if (N <= 13 || i % 2 === 0) g.text("i" + i, X(i), ya + 26, String(i), { size: 12, c: "soft" }); }); y = ya + 38; if (!st.done && st.part === 2) { const left = []; for (let v = n; v; v--) if (!st.a.includes(v)) left.push(v); chips("l", [[left.length ? `chưa dùng: ${left.join(", ")}` : "đã dùng hết", left.length ? `unused: ${left.join(", ")}` : "all used"]], () => "", { size: 14, h: 27 }); }
    if (st.done) ans(answer.join(", "));
    g.text("floor", 0, y, "");
  },
};
