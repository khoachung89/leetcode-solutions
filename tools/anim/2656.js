const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2656, Maximum Sum With Exactly K Elements. Always take the largest number. It comes back one larger, so it is still the largest, and the picks are m, m + 1, m + 2 and so on, a sum with a closed formula. Viewers play, pause, step or scrub, switch language, change speed and try random small arrays and numbers of picks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 5, 1, 4], 4] },
    ex1: { name: ["Các số bằng nhau", "Equal numbers"], input: [[5, 5, 5], 2] },
    ex2: { name: ["Chỉ lấy một lần", "A single pick"], input: [[7], 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 6), () => r(1, 9)), r(2, 6)];
  },
  code: [
    "m = max(nums)",
    "# m + (m+1) + ... + (m+k-1)",
    "return m * k + k * (k - 1) // 2",
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Math.max(...A), at = A.indexOf(m), answer = m * K + K * (K - 1) / 2, B = [...A], S = []; let sum = 0; for (let i = 0; i < K; i++) { const j = B.indexOf(Math.max(...B)); sum += B[j]; S.push({ v: B[j], sum, j }); B[j]++; } if (sum !== answer) throw new Error("the formula differs from the simulation");
    const so = [...A].sort((a, b) => b - a), top = so.slice(0, K), ts = top.reduce((a, v) => a + v, 0), pk = S.map((s) => s.v), show = (a) => (a.length > 7 ? a.slice(0, 3).join(" + ") + " + … + " + a.at(-1) : a.join(" + ")), tm = (k) => (k === 1 ? "once" : k === 2 ? "twice" : k + " times");
    push(0, [`Lấy đúng ${K} lần`, `Pick exactly ${tm(K)}`], ["Mỗi lần: lấy một số, cộng vào điểm, rồi trả lại số đó <b>cộng 1</b>. Tìm tổng điểm lớn nhất.", "Each time: take a number, add it to the score, and put it back <b>plus 1</b>. Find the largest total."], { B: A, pk: [] });
    push(0, [`Tổng lớn nhất: ${num(answer)}`, `The largest total: ${numE(answer)}`], [K === 1 ? `Chỉ lấy một lần, lấy số lớn nhất: <b>${m}</b>.` : `${show(pk)} = <b>${num(answer)}</b>.`, K === 1 ? `With one pick, take the largest: <b>${m}</b>.` : `${show(pk)} = <b>${numE(answer)}</b>.`], { B, pk, fin: 1, j: at });
    push(1, K === 1 ? ["Lấy các số lớn nhất ban đầu?", "Take the largest starting numbers?"] : [`Bẫy: lấy ${K} số lớn nhất ban đầu`, `The trap: the ${K} largest starting numbers`], K === 1 ? ["Với một lần lấy thì đúng. Từ lần thứ hai trở đi thì sai, vì số vừa lấy đã <b>quay lại và lớn hơn</b>.", "That works for one pick. From the second pick on it fails, because the number taken <b>comes back larger</b>."] : [`${A.length < K ? `Mảng chỉ có ${A.length} số, cộng lại` : show(top) + " ="} <b>${num(ts)}</b>, ít hơn ${num(answer)}. Số vừa lấy <b>quay lại và lớn hơn</b>, nên lấy lại được.`, `${A.length < K ? `The array has only ${A.length} number${es(A.length)}, adding up to` : show(top) + " ="} <b>${numE(ts)}</b>, less than ${numE(answer)}. A number taken <b>comes back larger</b>, so take it again.`], { B: A, pk: [], tr: 1 });
    push(1, ["Số lớn nhất vẫn cứ lớn nhất", "The largest stays the largest"], [`Lấy ${m} xong, nó thành ${m + 1}, vẫn không số nào vượt được. Vậy cứ lấy <b>mãi một số</b>.`, `After taking ${m} it becomes ${m + 1}, and still nothing beats it. So keep taking <b>the same one</b>.`], { B: A, pk: [], j: at });
    push(2, [`Số lớn nhất: m = ${m}`, `The largest: m = ${m}`], ["Chỉ cần tìm nó một lần.", "It has to be found only once."], { B: A, pk: [], j: at, sum: 0, lines: [0] });
    if (K <= 12) { const C = [...A]; S.forEach((s, i) => { C[s.j]++; push(2, [`Lần ${i + 1}: lấy ${s.v}`, `Pick ${i + 1}: take ${s.v}`], [`Tổng: <b>${s.sum}</b>. Số ${s.v} quay lại thành ${s.v + 1}.`, `Total: <b>${s.sum}</b>. The ${s.v} comes back as ${s.v + 1}.`], { B: [...C], pk: pk.slice(0, i + 1), j: s.j, sum: s.sum, up: 1, lines: [1] }); }); }
    push(2, ["Cộng nhanh bằng công thức", "Add it up with a formula"], [`${K} lần đều có ít nhất ${m}: ${m} × ${K} = ${num(m * K)}. Phần tăng thêm: ${K === 1 ? "0" : show(arr0(K)) + " = " + num(K * (K - 1) / 2)}. Tổng <b>${num(answer)}</b>.`, `${K === 1 ? "The single pick has" : K === 2 ? "Both picks have" : `All ${K} picks have`} at least ${m}: ${m} × ${K} = ${numE(m * K)}. The extra part: ${K === 1 ? "0" : show(arr0(K)) + " = " + numE(K * (K - 1) / 2)}. Total <b>${numE(answer)}</b>.`], { B, pk, j: at, sum: answer, split: 1, lines: [2] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest total: <b>${numE(answer)}</b>.`], ["Chỉ tìm số lớn nhất: <b>O(n)</b> thời gian, <b>O(1)</b> bộ nhớ, k lớn mấy cũng vậy.", "Only the maximum is searched for: <b>O(n)</b> time, <b>O(1)</b> memory, however large k is."], ["Khi tham lam sinh ra một dãy <b>đều đặn</b>, hãy viết dãy đó ra rồi dùng <b>công thức</b> thay vì mô phỏng.", "When a greedy choice yields a <b>regular</b> sequence, write it out and use a <b>formula</b> instead of simulating."], { B, pk, j: at, fin: 1 });
    function arr0(k) { return Array.from({ length: k }, (_, i) => i); }
    return { answer, steps, m, K, tops: so.slice(0, K).reduce((o, v) => { let j = A.findIndex((x, i) => x === v && !o.includes(i)); o.push(j); return o; }, []) };
  },

  draw(st, g, { m, K, tops, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    bars("b", st.B, 100, (v, i) => (st.tr ? (tops.includes(i) ? "red" : "g0") : i === st.j ? (st.up ? "g1#" : "g3") : "g0"), { top: m + K, max: 54 });
    y += 2;
    note("pl", st.split ? [`mỗi lần: ${m} cộng phần tăng thêm`, `each pick: ${m} plus the extra`] : ["các số đã lấy", "the numbers taken"], { size: 13.5, bold: true });
    const c = Math.min(52, (W - 14) / K);
    Array.from({ length: K }).forEach((_, i) => { const has = i < st.pk.length, x = W / 2 + (i - (K - 1) / 2) * c, t = has ? String(st.pk[i]) : ""; g.box("k" + i, x, y + 19, c - 5, 34, { t, size: Math.min(18, (c - 9) / Math.max(1, t.length) * 1.7), bold: true, r: 7, c: !has ? "line" : "g2", fill: !has ? "pane" : st.fin ? "solid" : "tint", ink: st.fin && has ? undefined : "ink", dash: !has }); if (st.split) g.text("e" + i, x, y + 48, "+" + i, { size: 13.5, bold: true, c: "g1" }); });
    y += st.split ? 60 : 42;
    if (st.sum !== undefined && !st.done) note("s", [`tổng: ${st.sum}`, `total: ${st.sum}`], { size: 15, bold: true, c: "ink" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
