const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3379, Transformed Array. Moving x steps from i on a circle of n places lands on (i + x) mod n. In languages where % keeps the sign, add n once more to stay in range. Viewers play, pause, step or scrub, switch language, change speed and try random circles of 3 to 7 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[-2, 4, 1, -6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, -2, 1, 1]] },
    ex1: { name: ["Có số 0 và bước dài", "A zero and long steps"], input: [[-100, 0, 100, -7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(-9, 9))];
  },
  code: [
    "n = len(nums)",
    "result = []",
    "for i, x in enumerate(nums):",
    "    j = (i + x) % n",
    "    result.append(nums[j])",
    "return result",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, J = A.map((x, i) => (((i + x) % n) + n) % n), answer = J.map((j) => A[j]);
    A.forEach((x, i) => { let p = i; for (let s = 0; s < Math.abs(x); s++) p = x > 0 ? (p + 1 === n ? 0 : p + 1) : (p === 0 ? n - 1 : p - 1); if (p !== J[i]) throw new Error("mod differs from walking step by step"); });
    const p = (x, f) => (x < 0 ? `− ${f(-x)}` : `+ ${f(x)}`), neg = A.findIndex((x, i) => i + x < 0 && (i + x) % n !== 0), over = A.findIndex((x, i) => i + x >= n), L = (f) => A.map((_, i) => f(answer[i])).slice(0, 12).join(", ") + (n > 12 ? ", …" : "");
    const way = (x, f) => (x === 0 ? [["đứng yên", "stay put"]][0] : [`đi ${num(Math.abs(x))} bước sang ${x > 0 ? "phải" : "trái"}`, `go ${numE(Math.abs(x))} step${es(Math.abs(x))} ${x > 0 ? "right" : "left"}`]), w0 = way(A[0]), total = A.reduce((s, x) => s + Math.abs(x), 0);
    push(0, ["Mỗi số bảo ta đi mấy bước", "Each number says how far to go"], [`Mảng là một <b>vòng tròn</b>. Từ vị trí i đi nums[i] bước: dương sang phải (theo chiều kim đồng hồ), âm sang trái. Lấy số ở <b>chỗ dừng</b>.`, `The array is a <b>circle</b>. From position i go nums[i] steps: positive to the right (clockwise), negative to the left. Take the number <b>where you stop</b>.`], { i: 0, j: -1, k: 0 });
    push(0, ["Mảng kết quả", "The resulting array"], [`<b>${L(num)}</b>. Ví dụ từ vị trí 0 ${w0[0]}, dừng ở vị trí ${J[0]} và lấy số ${num(answer[0])}.`, `<b>${L(numE)}</b>. For example, from position 0 ${w0[1]}, stop at position ${J[0]} and take ${numE(answer[0])}.`], { i: 0, j: J[0], k: n });
    push(1, ["Đi từng bước một?", "Walk one step at a time?"], [`Riêng ví dụ này đã phải đi ${num(total)} bước. Bước dài thì cứ <b>chạy vòng vòng</b> qua chỗ cũ.`, `This example alone takes ${numE(total)} step${es(total)}. Long moves just <b>run around</b> over the same places.`], { i: -1, j: -1, k: 0 });
    const q = neg >= 0 ? neg : over; push(1, neg >= 0 ? [`${neg} ${p(A[neg], num)} = ${num(neg + A[neg])}: ra ngoài mảng`, `${neg} ${p(A[neg], numE)} = ${numE(neg + A[neg])}: outside the array`] : ["Chia lấy dư để quay vòng", "Take the remainder to wrap"], neg >= 0 ? [`Chia lấy dư cho ${n} để quay vòng, được <b>${J[neg]}</b>. Python cho sẵn số không âm, còn JavaScript hay C# ra <b>${num((neg + A[neg]) % n)}</b>, phải <b>cộng thêm ${n}</b>.`, `Take the remainder by ${n} to wrap around: <b>${J[neg]}</b>. Python gives a non-negative one, but JavaScript or C# give <b>${numE((neg + A[neg]) % n)}</b>, so <b>add ${n}</b>.`] : [`Chỗ dừng là <b>(i + x) % ${n}</b>. Trong JavaScript hay C#, tổng âm cho số dư âm nên phải <b>cộng thêm ${n}</b>.`, `The stop is <b>(i + x) % ${n}</b>. In JavaScript or C#, a negative sum gives a negative remainder, so <b>add ${n}</b>.`], { i: q, j: q >= 0 ? J[q] : -1, k: 0 });
    A.forEach((x, i) => push(2, [`(${i} ${p(x, num)}) % ${n} = ${J[i]}: lấy ${num(answer[i])}`, `(${i} ${p(x, numE)}) % ${n} = ${J[i]}: take ${numE(answer[i])}`], x === 0 ? ["Số 0 thì đứng yên, lấy chính nó.", "A zero stays put and takes itself."] : [`Từ vị trí ${i} ${way(x)[0]}${J[i] === i ? ", quay về đúng chỗ cũ" : `, dừng ở vị trí ${J[i]}`}. Ghi ${num(answer[i])} vào <b>mảng mới</b>.`, `From position ${i} ${way(x)[1]}${J[i] === i ? ", back to where it began" : `, stop at position ${J[i]}`}. Write ${numE(answer[i])} into the <b>new array</b>.`], { i, j: J[i], k: i + 1, lines: i ? [2, 3, 4] : [0, 1, 2, 3, 4] }));
    end([`Kết quả: <b>${L(num)}</b>.`, `The result: <b>${L(numE)}</b>.`], ["Mỗi vị trí một phép tính, dù bước dài bao nhiêu: <b>O(n)</b>.", "One calculation per position, however long the step: <b>O(n)</b>."], ["Đi trên vòng tròn? Dùng <b>((i + x) % n + n) % n</b>, đúng ở mọi ngôn ngữ, kể cả khi x âm.", "Moving on a circle? Use <b>((i + x) % n + n) % n</b>, right in every language, even for negative x."], { i: -1, j: -1, k: n, lines: [5] });
    return { answer, steps, A };
  },

  draw(st, g, { A, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ring = (k, list, f = () => "", o = {}) => { const n = list.length, R = o.R || 84, r = o.r || Math.min(18, Math.PI * R / n * .82), cy = y + R + r + 4, at = (i, q = R) => { const a = -Math.PI / 2 + (i + .5 * (o.half || 0)) * 2 * Math.PI / n; return [(o.x || W / 2) + Math.cos(a) * q, cy + Math.sin(a) * q]; }; list.forEach((v, i) => { const [a, b] = at(i); g.box(k + i, a, b, 2 * r, 2 * r, { t: v, size: Math.min(16, sizeOf([v], 2 * r - 6, 16)), bold: true, r, ...look(f(v, i)) }); }); y = cy + R + r + 8; return { at, cy, r, R }; };
    y += 24; const n = A.length, f = (v) => String(v).replace("-", "−"), i = st.i, j = st.j;
    const R = ring("a", A.map(f), (v, t) => (t === j ? "g2#" : t === i ? "g1#" : "g0"), { R: 84, r: 20 });
    A.forEach((v, t) => { const [x, z] = R.at(t, 116); g.text("x" + t, x, z, t, { size: 12.5, c: "soft" }); });
    if (i >= 0 && j >= 0 && i !== j) { const [a, b] = R.at(i), [p, q] = R.at(j), L = Math.hypot(p - a, q - b), u = (p - a) / L, v = (q - b) / L; g.line("go", a + u * 23, b + v * 23, p - u * 25, q - v * 25, { c: "g2", w: 3, arrow: true }); }
    y += 18; note("lr", ["mảng mới", "new array"], { size: 13, c: "soft" });
    cells("r", A.map((_, t) => (t < st.k ? f(answer[t]) : "")), (v, t) => (t >= st.k ? "line~" : st.done || (t === i && st.part === 2) ? "g2#" : "g2"), { max: 46, h: 36 });
    g.text("floor", 0, y, "");
  },
};
