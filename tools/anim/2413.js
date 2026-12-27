const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2413, Smallest Even Multiple. The answer is the least common multiple of 2 and n: n itself when n is even, 2n when n is odd, because two odd piles pair up their left-over ones. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 1 to 15.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6] },
    ex1: { name: ["Số lẻ", "An odd number"], input: [5] },
    ex2: { name: ["Nhỏ nhất", "The smallest input"], input: [1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 15)];
  },
  code: [
    "def smallestEvenMultiple(n):",
    "    if n % 2 == 0:",
    "        return n",
    "    return 2 * n",
  ],

  record([n]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let plain = 1; while (plain % 2 || plain % n) plain++;
    const even = n % 2 === 0, answer = even ? n : 2 * n, k = Math.floor(n / 2);
    if (answer !== plain) throw new Error("recorded run differs from trying 1, 2, 3, ...");
    push(0, [`Số nhỏ nhất chia hết cho cả 2 và ${n}`, `The smallest number divisible by both 2 and ${n}`], [`Số cần tìm phải là số <b>chẵn</b> và là <b>bội của ${n}</b>.`, `The number we want must be <b>even</b> and a <b>multiple of ${n}</b>.`], { m: 1 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`${answer} : 2 = <b>${answer / 2}</b> và ${answer} : ${n} = <b>${answer / n}</b>, đều chia hết. Không số nào nhỏ hơn làm được vậy.`, `${answer} ÷ 2 = <b>${answer / 2}</b> and ${answer} ÷ ${n} = <b>${answer / n}</b>, with nothing left over. No smaller number can do that.`], { m: 1, hit: true });
    push(1, [`Cứ nhân đôi: ${2 * n}?`, `Just double it: ${2 * n}?`], even ? [`${2 * n} đúng là chia hết cho cả 2 và ${n}, nhưng <b>chưa nhỏ nhất</b>: ${n} đã chẵn sẵn, nhân đôi là thừa.`, `${2 * n} is divisible by both 2 and ${n}, but it is <b>not the smallest</b>: ${n} is even already, so doubling is too much.`] : [`Với ${n} thì đúng, nhưng với số chẵn thì sai: gặp 6, nhân đôi ra 12, trong khi <b>chính số 6</b> đã đủ.`, `It works for ${n} but not for even numbers: for 6, doubling gives 12, while <b>6 itself</b> is enough.`], { m: 1, bad: even ? 1 : -1 });
    push(1, ["Xếp thành đôi xem có dư không", "Pair up and look for a left-over"], [`Bội của ${n} là ${n}, ${2 * n}, ${3 * n}, … Chỉ cần tìm bội <b>đầu tiên</b> xếp được thành đôi vừa khít.`, `The multiples of ${n} are ${n}, ${2 * n}, ${3 * n}, … We need the <b>first</b> one that splits into pairs exactly.`], { m: 1 });
    push(2, [`Thử bội đầu tiên: ${n}`, `Try the first multiple: ${n}`], ["Đáp án phải là bội của số này nên không thể nhỏ hơn nó. Bắt đầu từ đây.", "The answer is a multiple of this number, so it cannot be smaller. Start here."], { m: 1, at: 0, lines: [0] });
    push(2, even ? [`${n} chia 2: vừa đủ ${k} đôi`, `${n} ÷ 2: exactly ${k} pair${es(k)}`] : [`${n} chia 2: dư 1`, `${n} ÷ 2: 1 left over`], even ? ["Không chấm nào lẻ đôi, vậy đây là số <b>chẵn</b>.", "No dot is left alone, so the number is <b>even</b>."] : ["Một chấm <b>không có đôi</b>, vậy đây là số lẻ, chưa dùng được.", "One dot <b>has no partner</b>, so the number is odd and will not do."], { m: 1, at: 0, pair: true, lines: [1] });
    if (even) push(2, [`Trả về luôn ${n}`, `Return ${n} right away`], [`${n} vừa là số chẵn, vừa là bội của chính nó.`, `${n} is even, and it is a multiple of itself.`], { m: 1, at: 0, pair: true, hit: true, lines: [2] });
    else { push(2, [`Thêm một nhóm ${n} chấm nữa`, `Add another ${n} dot${es(n)}`], [`Nhóm mới cũng dư đúng 1 chấm. <b>Hai chấm dư ghép thành một đôi</b>.`, `The new group also has 1 dot too many. <b>The two left-overs make a pair</b>.`], { m: 2, at: 1, pair: true, lines: [3] }); push(2, [`Trả về 2 × ${n} = ${2 * n}`, `Return 2 × ${n} = ${2 * n}`], [`${2 * n} chấm xếp vừa đủ ${n} đôi.`, `${2 * n} dots make exactly ${n} pair${es(n)}.`], { m: 2, at: 1, pair: true, hit: true, lines: [3] }); }
    end([`Số chẵn nhỏ nhất chia hết cho ${n} là <b>${answer}</b>.`, `The smallest even multiple of ${n} is <b>${answer}</b>.`], ["Một phép thử chẵn lẻ: <b>O(1)</b> thời gian và bộ nhớ.", "One parity test: <b>O(1)</b> time and memory."], ["“Chia hết cho cả hai” là <b>bội chung nhỏ nhất</b>: a × b chia cho ước chung lớn nhất. Khi một số là 2 thì chỉ cần xem chẵn hay lẻ.", "“Divisible by both” means the <b>least common multiple</b>: a × b divided by the greatest common divisor. When one number is 2, checking odd or even is enough."], { m: even ? 1 : 2, pair: true, hit: true });
    return { answer, steps, n };
  },

  draw(st, g, { n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("h", [`các bội của ${n}`, `multiples of ${n}`], { size: 13.5 });
    chips("m", [1, 2, 3, 4].map((q) => String(q * n)), (v, i) => (st.hit && +v === answer ? "g2#" : i === st.bad ? "red" : i === st.at ? "g1!" : i < st.at ? "red" : "g0"), { min: 48, h: 34, size: 17 });
    y += 10; const m = st.m * n, cols = Math.max(4, Math.ceil(m / 2)), p = Math.min(30, (W - 16) / cols), d = p - Math.min(6, p * .22), x0 = W / 2 - (Math.ceil(m / 2) - 1) * p / 2;
    note("d", st.m === 2 ? [`${n} + ${n} = ${m} chấm`, `${n} + ${n} = ${m} dots`] : [`${m} chấm`, `${m} dot${m === 1 ? "" : "s"}`], { size: 14, c: "ink", bold: true });
    y += 6; const top = y + p / 2;
    if (st.pair) for (let q = 0; q < Math.floor(m / 2); q++) g.line("p" + q, x0 + q * p, top, x0 + q * p, top + p, { c: st.hit ? "g2" : "g1", w: 4 });
    for (let i = 0; i < m; i++) { const lone = st.pair && m % 2 && i === m - 1; g.box("o" + i, x0 + Math.floor(i / 2) * p, top + (i % 2) * p, d, d, { t: "", r: d / 2, c: lone ? "red" : i >= n ? "g3" : "g0", fill: "solid", from: i >= n ? [W - 20, top + p / 2] : undefined }); }
    y = top + p * 1.5 + 6;
    note("l", !st.pair ? [" ", " "] : m % 2 ? [`${Math.floor(m / 2)} đôi, dư 1`, `${Math.floor(m / 2)} pair${m === 3 ? "" : "s"}, 1 left over`] : [`${m / 2} đôi, không dư`, `${m / 2} pair${m === 2 ? "" : "s"}, none left over`], { size: 14, bold: true, c: m % 2 ? "red" : "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
