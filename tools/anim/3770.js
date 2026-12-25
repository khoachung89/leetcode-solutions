const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3770, Largest Prime from Consecutive Prime Sum. Sieve all primes up to n once, then add them up in order. The running sums pass n very quickly, and each one is checked by a single lookup in the same sieve. Viewers play, pause, step or scrub, switch language, change speed and try random values of n.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [60] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [20] },
    ex1: { name: ["Không có số nguyên tố nào", "No prime at all"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 70)];
  },
  code: [
    ["sàng các số nguyên tố tới n", "sieve the primes up to n"],
    ["tổng = 0,   tốt nhất = 0", "sum = 0,   best = 0"],
    ["với mỗi số nguyên tố q = 2, 3, 5, …:", "for each prime q = 2, 3, 5, …:"],
    ["    tổng += q", "    sum += q"],
    ["    nếu tổng > n:   dừng", "    if sum > n:   stop"],
    ["    nếu tổng là số nguyên tố:   tốt nhất = tổng", "    if sum is prime:   best = sum"],
    ["return tốt nhất", "return best"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = Array(n + 1).fill(true), sv = []; S[0] = S[1] = false; for (let p = 2; p * p <= n; p++) if (S[p]) { for (let q = p * p; q <= n; q += p) S[q] = false; sv.push(p); } const L = []; let t = 0, best = 0, last = null; for (let q = 2; q <= n; q++) if (S[q]) { t += q; if (t > n) { last = { q, t }; break; } if (S[t]) best = t; L.push({ q, t, ok: S[t], best }); } const answer = best, small = n <= 70, dv = (v) => { for (let p = 2; p * p <= v; p++) if (v % p === 0) return p; return v; };
    push(0, ["Cộng dồn các số nguyên tố", "Add up primes in order"], ["2, rồi 2 + 3, rồi 2 + 3 + 5, … Tổng nào <b>≤ n</b> và <b>cũng là số nguyên tố</b> thì được tính.", "2, then 2 + 3, then 2 + 3 + 5, … A sum counts if it is <b>≤ n</b> and <b>prime itself</b>."], { t: 0 });
    push(0, answer ? [`Lớn nhất: ${num(answer)}`, `The largest: ${numE(answer)}`] : ["Không có: 0", "None: 0"], answer ? [`${L.filter((l) => l.t <= answer).slice(0, 9).map((l) => l.q).join(" + ")}${L.filter((l) => l.t <= answer).length > 9 ? " + …" : ""} = <b>${num(answer)}</b>.`, `${L.filter((l) => l.t <= answer).slice(0, 9).map((l) => l.q).join(" + ")}${L.filter((l) => l.t <= answer).length > 9 ? " + …" : ""} = <b>${numE(answer)}</b>.`] : ["Số nguyên tố nhỏ nhất là 2, đã <b>lớn hơn n</b>.", "The smallest prime is 2, already <b>above n</b>."], { t: L.length });
    push(1, ["Phải xét mọi đoạn số nguyên tố?", "Consider every run of primes?"], ["Không, tổng luôn <b>bắt đầu từ 2</b>. Chỉ có một dãy tổng duy nhất.", "No, the sum always <b>starts from 2</b>. There is just one sequence of sums."], { t: 0 });
    push(1, ["Dãy tổng có dài không?", "Is that sequence long?"], ["Tổng tăng rất nhanh: chỉ <b>vài trăm</b> số nguyên tố là vượt 500.000.", "The sums grow fast: a <b>few hundred</b> primes already exceed 500,000."], { t: 0 });
    push(2, [`Viết các số từ 2 đến ${num(n)}`, `Write the numbers from 2 to ${numE(n)}`], n < 2 ? ["Không có số nào.", "There are none."] : ["Sẽ gạch bỏ các <b>bội số</b> của từng số nguyên tố.", "We will cross out <b>multiples</b> of each prime."], { t: 0, sv: 0, lines: [0] });
    sv.slice(0, 6).forEach((p, i) => push(2, [`Gạch bội của ${p}`, `Cross out multiples of ${p}`], [`Bắt đầu từ ${p} · ${p} = <b>${p * p}</b>, các bội nhỏ hơn đã bị gạch.`, `Start at ${p} · ${p} = <b>${p * p}</b>; smaller multiples are gone already.`], { t: 0, sv: i + 1, p, lines: [0] }));
    if (n > 1) push(2, ["Số còn lại là số nguyên tố", "What is left is prime"], ["Bảng này dùng <b>hai lần</b>: lấy số để cộng, và tra xem tổng có nguyên tố không.", "The table serves <b>twice</b>: to supply the primes and to check the sums."], { t: 0, sv: sv.length, lines: [0, 1] });
    L.slice(0, 12).forEach((l, i) => push(2, [`${num(l.t - l.q)} + ${l.q} = ${num(l.t)}`, `${numE(l.t - l.q)} + ${l.q} = ${numE(l.t)}`], l.ok ? [`${num(l.t)} là số nguyên tố: <b>tốt nhất = ${num(l.best)}</b>.`, `${numE(l.t)} is prime: <b>best = ${numE(l.best)}</b>.`] : [`${num(l.t)} = ${dv(l.t)} · ${num(l.t / dv(l.t))}, <b>không phải số nguyên tố</b>.`, `${numE(l.t)} = ${dv(l.t)} · ${numE(l.t / dv(l.t))}, <b>not prime</b>.`], { t: i + 1, at: l.t, q: l.q, lines: l.ok ? [2, 3, 5] : [2, 3] }));
    if (last) push(2, [`${num(last.t - last.q)} + ${last.q} = ${num(last.t)} > ${num(n)}`, `${numE(last.t - last.q)} + ${last.q} = ${numE(last.t)} > ${numE(n)}`], ["Vượt n, <b>dừng</b>: các tổng sau còn lớn hơn.", "Past n, <b>stop</b>: later sums are larger still."], { t: L.length, q: last.q, over: last.t, lines: [2, 3, 4] });
    end([`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`], ["Sàng tốn <b>O(n log log n)</b>, vòng cộng rất ngắn.", "The sieve costs <b>O(n log log n)</b>; the summing loop is tiny."], ["Cần kiểm tra nguyên tố nhiều lần? <b>Sàng một lần</b> rồi tra bảng.", "Many primality checks? <b>Sieve once</b>, then look up."], { t: L.length, lines: [6] });
    return { answer, steps, n, S, L, sv };
  },

  draw(st, g, { n, S, L, sv, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const done = st.sv == null ? sv.length : st.sv, crossed = (v) => sv.slice(0, done).some((p) => v % p === 0 && v >= p * p), sums = new Set(L.slice(0, st.t).map((l) => l.t));
    chips("n", [`n = ${n}`], () => "g3", { size: 14 }); const N = n - 1, cols = 10, c = Math.min(32, (W - 6) / cols), h = Math.min(28, c - 2), x0 = W / 2 - cols * c / 2, y0 = y; for (let v = 2; v <= n; v++) { const k = v - 1, x = x0 + (k % cols + 0.5) * c, yy = y0 + (Math.floor(k / cols) + 0.5) * h, pr = !crossed(v) && (st.sv == null || done === sv.length), l = v === st.at ? (S[v] ? "g2#" : "red!") : v === st.q ? "g1!" : crossed(v) ? (st.p && v % st.p === 0 && v >= st.p * st.p ? "red~" : sums.has(v) ? "red" : "-") : st.done && v === answer ? "g2#" : sums.has(v) ? "g2!" : pr ? "g0" : ""; g.box("v" + v, x, yy, c - 4, h - 4, { t: v, size: 13, bold: !crossed(v), r: 5, ...look(l) }); }
    y = y0 + Math.ceil(n / cols) * h + 6; if (st.t) { note("sn", ["các tổng (xanh: nguyên tố)", "the sums (green: prime)"], { size: 13 }); chips("s", L.slice(0, st.t).map((l) => l.t).concat(st.over ? [st.over] : []), (v, i) => (i >= st.t ? "red~" : (L[i].ok ? "g2" : "") + (v === st.at ? "!" : "")), { size: 14, min: 34 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
