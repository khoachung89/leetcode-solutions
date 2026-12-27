const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1913, Maximum Product Difference Between Two Pairs. To make a × b − c × d as large as possible, multiply the two largest numbers and subtract the product of the two smallest, all found in one pass. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4 to 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 2, 5, 9, 7, 4, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 6, 2, 7, 4]] },
    ex1: { name: ["Các số bằng nhau", "All numbers equal"], input: [[1, 1, 1, 1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 8), () => r(1, 20))];
  },
  code: [
    "big1 = big2 = 0",
    "small1 = small2 = inf",
    "for x in nums:",
    "    if x > big1: big1, big2 = x, big1",
    "    elif x > big2: big2 = x",
    "    if x < small1: small1, small2 = x, small1",
    "    elif x < small2: small2 = x",
    "return big1 * big2 - small1 * small2",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, srt = [...A].sort((a, b) => a - b), plain = srt[n - 1] * srt[n - 2] - srt[0] * srt[1], ways = n * (n - 1) * (n - 2) * (n - 3);
    if (n <= 8) { let m = -Infinity; for (let a = 0; a < n; a++) for (let b = 0; b < n; b++) for (let c = 0; c < n; c++) for (let d = 0; d < n; d++) if (new Set([a, b, c, d]).size === 4) m = Math.max(m, A[a] * A[b] - A[c] * A[d]); if (m !== plain) throw new Error("the greedy choice is not the best"); }
    const none = { b: [-1, -1], s: [-1, -1] }, V = (i, e) => (i < 0 ? e : String(A[i]));
    let b = [-1, -1], s = [-1, -1]; const S = [];
    A.forEach((x, i) => { const B = [b[0] < 0 ? 0 : A[b[0]], b[1] < 0 ? 0 : A[b[1]]], M = [s[0] < 0 ? Infinity : A[s[0]], s[1] < 0 ? Infinity : A[s[1]]]; const q = { i, x, up: 0, dn: 0 }; if (x > B[0]) { q.up = 1; b = [i, b[0]]; } else if (x > B[1]) { q.up = 2; b = [b[0], i]; } if (x < M[0]) { q.dn = 1; s = [i, s[0]]; } else if (x < M[1]) { q.dn = 2; s = [s[0], i]; } S.push({ ...q, b: [...b], s: [...s] }); });
    const answer = A[b[0]] * A[b[1]] - A[s[0]] * A[s[1]]; if (answer !== plain) throw new Error("recorded run differs from the plain way");
    const [b1, b2, s1, s2] = [A[b[0]], A[b[1]], A[s[0]], A[s[1]]], eq = `${num(b1)} × ${num(b2)} − ${num(s1)} × ${num(s2)}`, eqE = `${numE(b1)} × ${numE(b2)} − ${numE(s1)} × ${numE(s2)}`;
    push(0, ["Tích cặp này trừ tích cặp kia", "One pair's product minus the other's"], ["Chọn bốn vị trí khác nhau, chia thành hai cặp, sao cho <b>a × b − c × d</b> lớn nhất. Các số đều dương.", "Pick four different positions and split them into two pairs so that <b>a × b − c × d</b> is as large as possible. All numbers are positive."], { ...none, i: -1 });
    push(0, [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`], [`${eq} = ${num(b1 * b2)} − ${num(s1 * s2)} = <b>${num(answer)}</b>.`, `${eqE} = ${numE(b1 * b2)} − ${numE(s1 * s2)} = <b>${numE(answer)}</b>.`], { b, s, i: -1, mark: 1 });
    push(1, ["Thử mọi cách chọn bốn số?", "Try every choice of four?"], [`Chỉ ${num(n)} số đã có ${num(n)} × ${num(n - 1)} × ${num(n - 2)} × ${num(n - 3)} = <b>${num(ways)}</b> cách. Với 10.000 số là khoảng <b>10¹⁶</b> cách.`, `Just ${numE(n)} numbers give ${numE(n)} × ${numE(n - 1)} × ${numE(n - 2)} × ${numE(n - 3)} = <b>${numE(ways)}</b> ways. With 10,000 numbers it is about <b>10¹⁶</b>.`], { ...none, i: -1 });
    push(1, ["Hai tích không cản nhau", "The two products do not compete"], ["Muốn hiệu lớn thì <b>a × b lớn nhất</b> và <b>c × d nhỏ nhất</b>. Đó là hai số lớn nhất và hai số nhỏ nhất.", "For a large difference, make <b>a × b largest</b> and <b>c × d smallest</b>. Those are the two largest and the two smallest numbers."], { ...none, i: -1 });
    push(2, ["Bốn chỗ còn trống", "Four empty places"], ["Đi qua mảng một lần, luôn giữ <b>hai số lớn nhất</b> và <b>hai số nhỏ nhất</b> đã gặp.", "Go through the array once, keeping the <b>two largest</b> and the <b>two smallest</b> numbers seen so far."], { ...none, i: -1, box: 1, lines: [0, 1] });
    S.forEach((q) => { const x = num(q.x), xe = numE(q.x), u = [null, [`<b>${x}</b> là số lớn nhất mới, số cũ lùi xuống thứ nhì.`, `<b>${xe}</b> is the new largest; the old one drops to second.`], [`<b>${x}</b> là số lớn thứ nhì.`, `<b>${xe}</b> is the second largest.`]][q.up], d = [null, [`<b>${x}</b> là số nhỏ nhất mới, số cũ lùi xuống thứ nhì.`, `<b>${xe}</b> is the new smallest; the old one drops to second.`], [`<b>${x}</b> là số nhỏ thứ nhì.`, `<b>${xe}</b> is the second smallest.`]][q.dn];
    const text = q.i === 0 ? ["Số đầu tiên vừa lớn nhất, vừa nhỏ nhất.", "The first number is both the largest and the smallest."] : u && d ? [`${u[0]} ${d[0]}`, `${u[1]} ${d[1]}`] : u || d || ["Không vào nhóm nào.", "It joins neither group."];
    push(2, u && d ? [`${x}: vào cả hai nhóm`, `${xe}: joins both groups`] : u ? [`${x}: vào nhóm lớn`, `${xe}: joins the largest`] : d ? [`${x}: vào nhóm nhỏ`, `${xe}: joins the smallest`] : [`${x}: bỏ qua`, `${xe}: passed over`], text, { b: q.b, s: q.s, i: q.i, up: q.up, dn: q.dn, box: 1, lines: [2, ...(q.up ? [2 + q.up] : []), ...(q.dn ? [4 + q.dn] : [])] }); });
    end([`${eq} = <b>${num(answer)}</b>.`, `${eqE} = <b>${numE(answer)}</b>.`], ["Mỗi số xem một lần: <b>O(n)</b>. Sắp xếp rồi lấy hai đầu cũng đúng, tốn O(n log n).", "Each number is seen once: <b>O(n)</b>. Sorting and taking both ends also works, in O(n log n)."], ["Biểu thức tách thành <b>hai phần không cản nhau</b>? Tối ưu từng phần riêng. Cách này cần các số <b>dương</b>.", "Does the expression split into <b>two parts that do not compete</b>? Optimise each alone. This relies on <b>positive</b> numbers."], { b, s, i: -1, box: 1, mark: 1, lines: [7] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const R = cells("a", A.map(String), (v, i) => (i === st.i ? "g1#" : st.mark && st.b.includes(i) ? "g2#" : st.mark && st.s.includes(i) ? "g3#" : st.i >= 0 && i > st.i ? "soft" : "g0"), { h: 42, max: 52 });
    if (st.box) { y += 10; const col = [W * 0.27, W * 0.73], c = ["g2", "g3"], ttl = [["hai số lớn nhất", "two largest"], ["hai số nhỏ nhất", "two smallest"]], q = [st.b, st.s], hot = [st.up, st.dn];
      for (let k = 0; k < 2; k++) { g.text("h" + k, col[k], y + 8, ttl[k], { size: 13.5, bold: true, c: c[k] }); for (let j = 0; j < 2; j++) { const id = q[k][j]; g.box("p" + k + j, col[k] + (j ? 32 : -32), y + 42, 56, 42, { t: id < 0 ? (k ? "∞" : "0") : String(A[id]), size: 18, bold: true, c: id < 0 ? "line" : c[k], dash: id < 0, fill: hot[k] === j + 1 ? "solid" : id < 0 ? "none" : "tint", ink: hot[k] === j + 1 ? undefined : "ink" }); } }
      y += 74; }
    if (st.done) ans([String(answer).replace(/\B(?=(\d{3})+(?!\d))/g, "."), String(answer).replace(/\B(?=(\d{3})+(?!\d))/g, ",")]);
    g.text("floor", 0, y, "");
  },
};
