const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3918, Sum of Primes Between Number and Its Reverse. Two small jobs: reverse the digits to find the other end, then sieve up to the larger end and add the primes between them. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [24] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [13] },
    ex1: { name: ["Số 0 ở cuối biến mất", "The trailing 0 vanishes"], input: [10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 60)];
  },
  code: [
    ["r = đảo chữ số của n", "r = the digits of n reversed"],
    ["a = min(n, r),   b = max(n, r)", "a = min(n, r),   b = max(n, r)"],
    ["sàng 2..b:  với mỗi p nguyên tố, p·p ≤ b", "sieve 2..b:  for each prime p with p·p ≤ b"],
    ["    gạch p·p, p·p + p, p·p + 2p, …", "    cross out p·p, p·p + p, p·p + 2p, …"],
    ["return tổng các số chưa gạch trong a..b", "return the sum of uncrossed numbers in a..b"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const R = +[...String(N)].reverse().join(""), a = Math.min(N, R), b = Math.max(N, R), at = Array(b + 1).fill(0), log = []; for (let p = 2; p * p <= b; p++) { if (at[p]) continue; let c = 0; for (let q = p * p; q <= b; q += p) if (!at[q]) { at[q] = p; c++; } log.push({ p, c }); }
    const Ps = []; for (let v = Math.max(2, a); v <= b; v++) if (!at[v]) Ps.push(v); const answer = Ps.reduce((x, y) => x + y, 0), sum = Ps.length > 9 ? `${Ps.slice(0, 5).join(" + ")} + … + ${Ps.at(-1)}` : Ps.join(" + ");
    push(0, ["Đảo ngược các chữ số", "Reverse the digits"], N % 10 ? [`${N} đảo lại thành <b>${R}</b>.`, `${N} reversed is <b>${R}</b>.`] : [`${N} đảo lại thành <b>${R}</b>: số 0 đứng đầu biến mất.`, `${N} reversed is <b>${R}</b>: a leading 0 disappears.`], { k: 0 });
    push(0, [`Cộng các số nguyên tố từ ${a} tới ${b}`, `Add the primes from ${a} to ${b}`], Ps.length ? [`Tính cả hai đầu. Tổng là <b>${num(answer)}</b>.`, `Both ends included. The sum is <b>${numE(answer)}</b>.`] : ["Đoạn này không có số nguyên tố nào: <b>0</b>.", "There is no prime in this range: <b>0</b>."], { k: 0, rng: true });
    push(1, ["Số nào lớn hơn?", "Which end is larger?"], [`Có khi n lớn hơn, có khi số đảo lớn hơn. Phải lấy <b>nhỏ hơn làm đầu, lớn hơn làm cuối</b>.`, `Sometimes n is larger, sometimes its reverse. <b>Start at the smaller, end at the larger</b>.`], { k: 0, rng: true });
    push(1, ["Số 1 có phải số nguyên tố?", "Is 1 a prime?"], ["<b>Không</b>. Gặp đoạn bắt đầu từ 1 rất dễ cộng nhầm.", "<b>No</b>. When the range starts at 1 it is easy to add it by mistake."], { k: 0, one: true });
    push(2, ["Tìm hai đầu", "Find both ends"], [`a = <b>${a}</b>, b = <b>${b}</b>. Cần biết số nào nguyên tố tới ${b}.`, `a = <b>${a}</b>, b = <b>${b}</b>. We need the primes up to ${b}.`], { k: 0, rng: true, lines: [0, 1] });
    log.forEach((l, i) => push(2, [`Gạch bội của ${l.p}`, `Cross out multiples of ${l.p}`], [`Bắt đầu từ ${l.p} × ${l.p} = <b>${l.p * l.p}</b>, vì bội nhỏ hơn đã bị gạch rồi. Thêm ${l.c} số bị gạch.`, `Start at ${l.p} × ${l.p} = <b>${l.p * l.p}</b>, since smaller multiples are already gone. ${l.c} more crossed out.`], { k: l.p, rng: true, lines: [2, 3] }));
    push(2, ["Số còn lại đều là nguyên tố", "What is left is prime"], log.length ? [`Số nguyên tố tiếp theo bình phương lên đã vượt ${b}, nên <b>dừng sàng</b>.`, `The next prime squared is beyond ${b}, so the <b>sieve is finished</b>.`] : [`2 × 2 = 4 đã vượt ${b}, <b>không phải gạch gì</b>.`, `2 × 2 = 4 is beyond ${b}: <b>nothing to cross out</b>.`], { k: 99, rng: true, lines: [2] });
    push(2, [`Cộng các số trong đoạn: ${num(answer)}`, `Add those in the range: ${numE(answer)}`], Ps.length > 1 ? [`${sum} = <b>${num(answer)}</b>.`, `${sum} = <b>${numE(answer)}</b>.`] : Ps.length ? [`Chỉ có số <b>${answer}</b>.`, `Only <b>${answer}</b>.`] : ["Không có số nào để cộng: <b>0</b>.", "Nothing to add: <b>0</b>."], { k: 99, rng: true, sum: true, lines: [4] });
    end([`Tổng là <b>${num(answer)}</b>.`, `The sum is <b>${numE(answer)}</b>.`], ["Đoạn không vượt quá 1000 nên sàng <b>xong ngay lập tức</b>.", "The range never passes 1000, so the sieve is <b>instant</b>."], ["Cần biết tính nguyên tố của <b>cả một dãy số</b>? Dùng sàng, đừng thử từng số.", "Need primality for <b>a whole range</b>? Use a sieve, not number-by-number tests."], { k: 99, rng: true, sum: true, lines: [4] });
    return { answer, steps, N, R, a, b, at };
  },

  draw(st, g, { N, R, a, b, at, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("n", [`n = ${N}`, [`đảo lại: ${R}`, `reversed: ${R}`]], (v, i) => (i ? "g3" : "g0"));
    const G = []; for (let v = 1; v <= b; v += 10) G.push(arr10(v)); function arr10(v) { return Array.from({ length: 10 }, (_, j) => (v + j <= b ? v + j : null)); }
    table("t", G, (v) => { const inn = v >= a && v <= b, x = v === 1 ? st.k > 0 : at[v] && at[v] <= st.k; if (v === 1 && st.one) return "red!"; if (v === st.k) return "g3!"; if (x) return at[v] === st.k ? "g1" : "-"; if (st.sum && inn) return "g2!"; return st.rng && inn ? "g0" : ""; }, { max: 32, h: b > 60 ? 24 : 28 });
    note("nn", st.sum ? ["xanh lá: các số được cộng", "green: the numbers added"] : ["xanh: trong đoạn; mờ: đã bị gạch", "blue: in the range; faded: crossed out"], { size: 13 });
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
