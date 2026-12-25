const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2507, Smallest Value After Replacing With Sum of Prime Factors. Break the number into primes, add them, repeat. For a composite number the sum is always smaller than the product, except for 4, so the chain only goes down until it stands still. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 2 to 1000.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [84] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [15] },
    ex1: { name: ["Số 4 đứng yên", "4 stands still"], input: [4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(2, 1000)];
  },
  code: [
    ["lặp:", "repeat:"],
    ["    tổng = 0,     x = n", "total = 0,     x = n"],
    ["    với p = 2,   3,   4, …   khi p × p ≤ x:", "    for p = 2,   3,   4, …   while p × p ≤ x:"],
    ["        chừng nào p chia hết x:   tổng += p,     x = x / p", "        while p divides x:   total += p,     x = x / p"],
    ["    x > 1:   tổng += x          (phần còn lại là số nguyên tố)", "    x > 1:   total += x          (what is left is prime)"],
    ["    tổng = n:   trả về n,     không thì n = tổng", "    total = n:   return n,     otherwise n = total"],
  ],

  record([n0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const fac = (x) => { const F = []; for (let p = 2; p * p <= x; p++) while (x % p === 0) { F.push(p); x /= p; } if (x > 1) F.push(x); return F; }, T = []; let n = n0; for (;;) { const F = fac(n), s = F.reduce((a, b) => a + b, 0); T.push({ n, F, s }); if (s === n) break; n = s; } const answer = n, pr = T.length === 1;
    push(0, ["Thay số bằng tổng các thừa số nguyên tố", "Replace a number by the sum of its primes"], [`Lặp mãi, bắt đầu từ <b>${num(n0)}</b>. Giá trị nhỏ nhất gặp được là bao nhiêu? Thừa số lặp lại thì cộng lại.`, `Repeat forever, starting from <b>${numE(n0)}</b>. What is the smallest value reached? Repeated primes count again.`], { u: -1 });
    push(0, [`Nhỏ nhất là ${num(answer)}`, `The smallest is ${numE(answer)}`], pr ? [n0 === 4 ? "4 = 2 × 2 và 2 + 2 cũng là 4." : `${num(n0)} là số nguyên tố nên thay mãi vẫn vậy.`, n0 === 4 ? "4 = 2 × 2 and 2 + 2 is 4 again." : `${numE(n0)} is prime, so it never changes.`] : [`Dãy: <b>${T.map((t) => num(t.n)).join(" → ")}</b>.`, `The chain: <b>${T.map((t) => numE(t.n)).join(" → ")}</b>.`], { u: -1, ch: true });
    push(1, ["Lặp mãi thì bao giờ dừng?", "Does it ever stop?"], ["Phải biết dãy <b>có tăng lại hay chạy vòng</b> không, nếu không thì không dám dừng.", "We must know whether it can <b>go up again or loop</b>, or we dare not stop."], { u: -1, ch: true });
    push(2, ["Tổng không bao giờ lớn hơn tích", "The sum never exceeds the product"], ["Với a, b ≥ 2 thì <b>a + b ≤ a × b</b>, chỉ bằng nhau khi 2 và 2. Vậy hợp số luôn <b>giảm</b>, trừ số 4.", "For a, b ≥ 2, <b>a + b ≤ a × b</b>, equal only for 2 and 2. So composites always <b>drop</b>, except 4."], { u: -1, pf: true });
    T.forEach((t, i) => push(2, t.s === t.n ? [`${num(t.n)}: tổng vẫn là ${num(t.n)}, dừng`, `${numE(t.n)}: the sum is still ${numE(t.n)}, stop`] : [`${num(t.n)} thành ${num(t.s)}`, `${numE(t.n)} becomes ${numE(t.s)}`], t.F.length === 1 ? ["Đây là <b>số nguyên tố</b>, từ đây không đổi nữa.", "This is a <b>prime</b>; it never changes again."] : [`${t.F.map(num).join(" + ")} = <b>${num(t.s)}</b>.`, `${t.F.map(numE).join(" + ")} = <b>${numE(t.s)}</b>.`], { u: i, lines: t.F.length === 1 ? [0, 1, 4, 5] : t.F.length > 1 && t.F[t.F.length - 1] > 1 ? [0, 1, 2, 3, 4, 5] : [0, 1, 2, 3, 5] }));
    end([`Dừng ở <b>${num(answer)}</b>, cũng là số nhỏ nhất.`, `It stops at <b>${numE(answer)}</b>, also the smallest.`], ["Mỗi bước chia thử tới √n, mà dãy giảm rất nhanh: khoảng <b>O(√n)</b> mỗi bước.", "Trial division up to √n per step, and the chain is short: about <b>O(√n)</b> each."], ["Lặp một phép biến đổi? Chứng minh nó <b>chỉ giảm</b> là biết lúc dừng.", "Repeating a transformation? Prove it <b>only decreases</b> and you know when to stop."], { u: T.length - 1 });
    return { answer, steps, T, m: T.length, answer };
  },

  draw(st, g, { T, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.pf) { const q = [[2, 2], [2, 3], [2, 7], [3, 5]]; note("ph", ["thử vài cặp a, b", "a few pairs a, b"], { size: 12.5 }); table("pf", [q.map((v) => String(v[0] * v[1])), q.map((v) => String(v[0] + v[1]))], (_, i, j) => (j === 0 ? "g3!" : i ? "g2" : "g0"), { top: q.map((v) => v.join(", ")), side: ["a × b", "a + b"], sw: 44, max: 50, h: 32, size: 16 }); } else if (st.u < 0) { const L = st.ch ? T.map((t) => t.n) : [T[0].n], bw = Math.min(54, (W - 16 * (L.length - 1) - 8) / L.length), tot = bw * L.length + 16 * (L.length - 1), x0 = W / 2 - tot / 2 + bw / 2, cy = y + 26; L.forEach((v, i) => { const x = x0 + i * (bw + 16); g.box("c" + i, x, cy, bw, 36, { t: String(v), size: Math.min(17, bw / (String(v).length * 0.62)), bold: true, c: st.ch && i === L.length - 1 ? "g2" : "g0", fill: "tint" }); if (i) g.line("ca" + i, x - bw / 2 - 15, cy, x - bw / 2 - 2, cy, { c: "soft", w: 2, arrow: true }); }); y = cy + 24; } else { const h = 38, nx = 34, y0 = y + 20, shown = st.u; for (let i = 0; i <= shown; i++) { const t = T[i], cy = y0 + i * h, cur = i === shown && !st.done; g.box("n" + i, nx, cy, 56, 28, { t: String(t.n), size: 15, bold: true, c: i === m - 1 ? "g2" : cur ? "g1" : "g0", fill: "tint", on: cur || (st.done && i === m - 1) }); g.text("e" + i, nx + 38, cy, "=", { size: 15, c: "soft" }); let x = nx + 50; const F = t.F, fw = Math.min(40, (W - x - 78 - 13 * (F.length - 1)) / F.length); F.forEach((p, j) => { const w = Math.min(fw, String(p).length * 9 + 14); if (j) { g.text(`m${i}_${j}`, x + 6, cy, "×", { size: 13, c: "soft" }); x += 13; } g.box(`f${i}_${j}`, x + w / 2, cy, w, 25, { t: String(p), size: Math.min(14, w / (String(p).length * 0.62)), bold: true, c: "g3", fill: "tint", r: 12 }); x += w; }); g.text("s" + i, W - 34, cy, ["tổng " + t.s, "sum " + t.s], { size: 13.5, bold: true, c: cur ? "g1" : "soft" }); if (i) g.line("d" + i, nx, cy - h + 14, nx, cy - 15, { c: "soft", w: 2, arrow: true }); } y = y0 + shown * h + 18; }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
