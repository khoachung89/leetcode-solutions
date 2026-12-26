const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3099, Harshad Number. Peel off the digits with % 10 and // 10 to get their sum, then test whether the original number is divisible by it. Viewers play, pause, step or scrub, switch language, change speed and try random numbers from 10 to 99.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [47] },
    ex1: { name: ["Chia hết", "It divides evenly"], input: [84] },
    ex2: { name: ["Ba chữ số", "Three digits"], input: [100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(10, 99)];
  },
  code: [
    "def sumOfTheDigitsOfHarshadNumber(self, x):",
    "    s, v = 0, x",
    "    while v:",
    "        s += v % 10",
    "        v //= 10",
    "    return s if x % s == 0 else -1",
  ],

  record([x]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = []; let s = 0, v = x; while (v) { D.push(v % 10); s += v % 10; v = Math.floor(v / 10); }
    const sum = s, rem = x % sum, q = (x - rem) / sum, answer = rem ? -1 : sum, digits = [...String(x)].map(Number);
    if (digits.reduce((a, d) => a + d, 0) !== sum || (answer > 0) !== Number.isInteger(x / sum)) throw new Error("recorded run differs from reading the digits as text");
    const plus = digits.join(" + ");
    push(0, ["Chia hết cho tổng các chữ số?", "Divisible by the sum of its digits?"], [`Số như vậy gọi là số <b>Harshad</b>. Nếu ${x} chia hết thì trả về tổng chữ số, không thì trả về <b>−1</b>.`, `Such a number is called a <b>Harshad</b> number. If ${x} is one, return the digit sum, otherwise return <b>−1</b>.`], {});
    push(0, [`Đáp án: ${rem ? "−1" : sum}`, `The answer: ${rem ? "−1" : sum}`], rem ? [`Tổng chữ số ${plus}${digits.length > 1 ? ` = ${sum}` : ""}, mà ${x} chia ${sum} <b>còn dư ${rem}</b>.`, `The digit sum is ${plus}${digits.length > 1 ? ` = ${sum}` : ""}, and ${x} divided by ${sum} <b>leaves ${rem}</b>.`] : [`Tổng chữ số ${plus}${digits.length > 1 ? ` = ${sum}` : ""}, và ${x} = ${sum} × ${q}.`, `The digit sum is ${plus}${digits.length > 1 ? ` = ${sum}` : ""}, and ${x} = ${sum} × ${q}.`], { grp: true, s: sum });
    push(1, ["Tách chữ số xong thì số đã về 0", "After peeling digits, the number is 0"], [`Bỏ dần chữ số ngay trên x thì cuối cùng x = 0, mà 0 chia hết cho mọi số. Khi đó số nào cũng \"đạt\": ${rem ? `trả về <b>${sum}</b>, <b>sai</b>` : "ở đây đúng chỉ do may mắn"}.`, `Peel digits off x itself and x ends at 0, which every number divides. Then everything \"passes\": ${rem ? `it returns <b>${sum}</b>, <b>wrong</b>` : "right here only by luck"}.`], { zero: true });
    push(1, ["Tách trên bản sao v, giữ nguyên x", "Peel a copy v, keep x intact"], ["<b>v % 10</b> cho chữ số cuối, <b>v // 10</b> bỏ chữ số đó đi. Tổng luôn từ 1 trở lên nên không sợ chia cho 0.", "<b>v % 10</b> gives the last digit, <b>v // 10</b> drops it. The sum is at least 1, so we never divide by 0."], { v: x, s: 0 });
    push(2, [`v = ${x}, tổng = 0`, `v = ${x}, sum = 0`], ["Bắt đầu với bản sao của x.", "Start with a copy of x."], { v: x, s: 0, k: 0, lines: [1] });
    v = x; s = 0;
    D.forEach((d, i) => { const o = v; s += d; v = Math.floor(v / 10); push(2, [`Chữ số cuối của ${o} là ${d}: tổng ${s}`, `The last digit of ${o} is ${d}: sum ${s}`], [`Bỏ chữ số ${d} đi, v còn <b>${v}</b>.${v ? "" : " Hết chữ số, dừng vòng lặp."}`, `Drop the ${d}, v is now <b>${v}</b>.${v ? "" : " No digits left, the loop ends."}`], { v, s, k: i + 1, lines: [2, 3, 4] }); });
    push(2, rem ? [`${x} chia ${sum} dư ${rem}`, `${x} divided by ${sum} leaves ${rem}`] : [`${x} chia hết cho ${sum}`, `${x} is divisible by ${sum}`], rem ? [`Chia thành nhóm ${sum}: được ${q} nhóm, thừa <b>${rem}</b>. Không phải số Harshad.`, `In groups of ${sum}: ${q} full group${es(q)} and <b>${rem}</b> left over. Not a Harshad number.`] : [`Chia thành nhóm ${sum}: được đúng <b>${q}</b> nhóm, không thừa.`, `In groups of ${sum}: exactly <b>${q}</b> group${es(q)}, nothing left over.`], { v: 0, s, k: D.length, grp: true, lines: [5] });
    end(rem ? ["Không chia hết: trả về <b>−1</b>.", "It does not divide evenly: return <b>−1</b>."] : [`Chia hết: trả về tổng chữ số, <b>${sum}</b>.`, `It divides evenly: return the digit sum, <b>${sum}</b>.`], ["Mỗi vòng bỏ một chữ số: <b>O(log x)</b>, bộ nhớ <b>O(1)</b>.", "Each round drops one digit: <b>O(log x)</b> time, <b>O(1)</b> memory."], ["Cần từng chữ số thì dùng <b>% 10</b> và <b>// 10</b>. Vòng lặp phá hỏng biến của nó, nên <b>giữ lại giá trị gốc</b> nếu còn dùng. Họ hàng: 9, 202, 1281.", "For digits, use <b>% 10</b> and <b>// 10</b>. The loop destroys its variable, so <b>keep the original</b> if you still need it. Relatives: 9, 202, 1281."], { v: 0, s, k: D.length, grp: true, lines: [5] });
    return { answer, steps, x, D, sum, rem, q };
  },

  draw(st, g, { x, D, sum, rem, q, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const slot = (k, cx, name, v, l) => { g.text(k + "n", cx, 14, name, { size: 14, bold: true }); g.box(k, cx, 48, 76, 44, { t: v, size: 22, bold: true, r: 8, ...look(l) }); }, p = Math.min(110, W / 3.1);
    slot("x", W / 2 - p, "x", st.zero ? "0" : x, st.zero ? "red#" : "g0#");
    if (st.v !== undefined) slot("v", W / 2, "v", st.v, "g1");
    if (st.s !== undefined || st.zero) slot("s", W / 2 + p, g.t(["tổng", "sum"]), st.zero ? sum : st.s, "g3");
    y = 78;
    const m = D.length, dx = (i) => W / 2 + ((m - 1) / 2 - i) * 46;
    if (st.k !== undefined) { D.forEach((d, i) => g.box("d" + i, dx(i), y + 20, 38, 34, { t: d, size: 18, bold: true, r: 7, ...look(i < st.k ? (i === st.k - 1 && !st.grp ? "g1#" : "g3") : "line") })); y += 46; }
    if (st.grp) {
      y += 4;
      note("gl", rem ? [`${x} = ${sum} × ${q} + ${rem}`, `${x} = ${sum} × ${q} + ${rem}`] : [`${x} = ${sum} × ${q}`, `${x} = ${sum} × ${q}`], { size: 16, bold: true, c: rem ? "red" : "g2" });
      const G = Math.ceil(x / sum), wide = sum >= G, cols = wide ? sum : G, rows = wide ? G : sum, c = Math.min(17, (W - 16) / cols), h = Math.max(c, 12), x0 = W / 2 - (cols - 1) / 2 * c, y0 = y + h / 2 + 2;
      for (let i = 0; i < x; i++) { const a = Math.floor(i / sum), b = i % sum, X = x0 + (wide ? b : a) * c, Y = y0 + (wide ? a : b) * (h + (wide ? 3 : 0)); g.box("u" + i, X, Y, Math.max(1.6, c - (c > 8 ? 3 : 1.2)), h - 3, { t: "", r: c > 8 ? 3 : 0, ...look(a >= q ? "red#" : a % 2 ? "g2" : "g2#") }); }
      y = y0 + (rows - 1) * (h + (wide ? 3 : 0)) + h / 2 + 8;
    }
    if (st.done) ans(answer < 0 ? "−1" : String(answer));
    g.text("floor", 0, y, "");
  },
};
