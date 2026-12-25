const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2789, Largest Element in an Array after Merge Operations. Merging only makes the right-hand number larger, and a larger one can swallow more on its left. So sweep from the right with one growing block; a number that is too big for it starts a new block. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 9, 3, 4, 5, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 3, 7, 9, 3]] },
    ex1: { name: ["Giảm dần: không gộp được", "Decreasing: nothing merges"], input: [[5, 4, 3, 2, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 8), () => r(1, 9))];
  },
  code: [
    ["khối = số cuối cùng,     tốt = khối", "block = last number,     best = block"],
    ["với i từ n − 2 về 0:", "for i from n − 2 down to 0:"],
    ["    nums[i] ≤ khối:   khối += nums[i]          (nuốt luôn)", "    nums[i] ≤ block:   block += nums[i]          (swallow it)"],
    ["    nếu không:   khối = nums[i]          (bắt đầu khối mới)", "    otherwise:   block = nums[i]          (start a new block)"],
    ["    tốt = max(tốt, khối)", "    best = max(best, block)"],
    ["trả về tốt", "return best"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 9 && A.every((v) => v < 1000), T = []; let c = A[n - 1], B = [[n - 1, n - 1, c]], best = c, W1 = [n - 1, n - 1, c]; for (let i = n - 2; i >= 0; i--) { const o = c, eat = A[i] <= c; if (eat) { c += A[i]; B[0] = [i, B[0][1], c]; } else { c = A[i]; B.unshift([i, i, c]); } const up = c > best; if (up) { best = c; W1 = [...B[0]]; } if (sm) T.push({ i, eat, o, c, up, B: B.map((e) => [...e]), b: best }); else if (B.length > 2) B.length = 2; } const answer = best; let G = null; if (sm) { G = A.map((v, i) => [i, i, v]); for (;;) { const q = G.findIndex((e, i) => i + 1 < G.length && e[2] <= G[i + 1][2]); if (q < 0) break; G.splice(q, 2, [G[q][0], G[q + 1][1], G[q][2] + G[q + 1][2]]); } } const gm = G ? Math.max(...G.map((e) => e[2])) : answer;
    push(0, ["Gộp để được một số thật lớn", "Merge to get one large number"], ["Chọn hai số kề nhau mà <b>số trái không lớn hơn số phải</b>, thay cả hai bằng tổng.", "Pick two neighbours where the <b>left is not larger than the right</b> and replace both by their sum."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], [`Gộp <b>${num(W1[1] - W1[0] + 1)}</b> số liền nhau.`, `It joins <b>${numE(W1[1] - W1[0] + 1)}</b> neighbouring number${es(W1[1] - W1[0] + 1)}.`], sm ? { B: [W1], w: 0 } : {});
    push(1, ["Gộp từ trái sang phải?", "Merge from left to right?"], gm < answer ? [`Chỉ được <b>${gm}</b>, kém ${answer}: gộp sớm bên trái làm số đó <b>quá lớn</b> để gộp tiếp.`, `That gives only <b>${gm}</b>, less than ${answer}: an early merge makes the left number <b>too large</b> to go on.`] : ["Gộp sớm bên trái có thể làm số đó <b>quá lớn</b> để gộp tiếp.", "An early merge on the left may make it <b>too large</b> to go on."], sm ? { B: G, bad: gm < answer } : {});
    push(2, ["Số bên phải càng lớn càng tốt", "A larger right side only helps"], ["Nó nuốt được nhiều số bên trái hơn. Vì vậy đi <b>từ phải sang trái</b>, nuốt được là nuốt ngay.", "It can swallow more on its left. So go <b>from right to left</b> and swallow whenever possible."], sm ? { B: [[n - 1, n - 1, A[n - 1]]], w: 0, i: n - 1, lines: [0] } : { lines: [0] });
    T.forEach((t) => push(2, t.eat ? [`${A[t.i]} ≤ ${t.o}: nuốt, khối ${t.c}`, `${A[t.i]} ≤ ${t.o}: swallow, block ${t.c}`] : [`${A[t.i]} > ${t.o}: khối mới`, `${A[t.i]} > ${t.o}: a new block`], t.eat ? [`${t.o} + ${A[t.i]} = <b>${t.c}</b>${t.up ? ", lớn nhất đến giờ" : ""}.`, `${t.o} + ${A[t.i]} = <b>${t.c}</b>${t.up ? ", the largest so far" : ""}.`] : [`Khối ${t.o} <b>không bao giờ</b> nuốt được ${A[t.i]}. Bắt đầu lại từ ${A[t.i]}.`, `The block ${t.o} can <b>never</b> swallow ${A[t.i]}. Start again from ${A[t.i]}.`], { ...t, w: 0, lines: t.eat ? [1, 2, 4] : [1, 3, 4] })); if (!sm) push(2, ["Một khối lớn dần từ phải sang", "One block growing leftward"], ["Không nuốt được thì bắt đầu khối mới.", "When it cannot swallow, a new block starts."], { lines: [1, 2, 3, 4] });
    end([`Số lớn nhất: <b>${num(answer)}</b>.`, `The largest number: <b>${numE(answer)}</b>.`], ["Đi một lượt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Thao tác chỉ có lợi cho <b>một phía</b>? Quét từ phía đó.", "An operation that helps only <b>one side</b>? Sweep from that side."], sm ? { B: [W1], w: 0, lines: [5] } : { lines: [5] });
    return { answer, steps, A, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); else { const B = st.B, inb = (i) => (B ? B.findIndex((e) => i >= e[0] && i <= e[1]) : -1), C = cells("a", A, (_, i) => { const k = inb(i); if (!B) return ""; if (k < 0) return "-"; if (st.bad != null) return "g" + (k % 5); return k === 0 ? (st.i != null && i === st.i ? "g1!" : "g2") : "soft"; }, { max: 46, idx: false }); if (B) { const mx = Math.max(...B.map((e) => e[2])); B.forEach((e, k) => { const a = C.X(e[0]) - C.c / 2 + 2, b = C.X(e[1]) + C.c / 2 - 2; g.box("b" + e[1], (a + b) / 2, y + 18, b - a, 30, { t: String(e[2]), size: 16, bold: true, ...look(st.bad != null ? (e[2] === mx && st.bad ? "red!" : "") : k === 0 ? "g2!" : "") }); }); y += 42; note("nn", ["hàng dưới: các khối và tổng của chúng", "lower row: the blocks and their sums"], { size: 12.5 }); } if (st.b != null) chips("z", [[`lớn nhất: ${st.b}`, `largest: ${st.b}`]], () => (st.up ? "g3!" : "g3"), { size: 13 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
