const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3931, Check Adjacent Digit Differences. Only neighbouring digits matter: walk along the string, compare each digit with the next one, and stop at the first gap above 2. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["24653"] },
    ex1: { name: ["Dừng sớm", "Stops early"], input: ["135927"] },
    ex2: { name: ["Các chữ số bằng nhau", "All equal"], input: ["7777"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let d = r(0, 9); return [arr(r(4, 8), () => { const o = d; d = Math.max(0, Math.min(9, d + (r(0, 9) ? r(-2, 2) : r(-5, 5)))); return o; }).join("")];
  },
  code: [
    "for i in range(len(s) - 1):",
    "    if abs(ord(s[i]) - ord(s[i + 1])) > 2:",
    "        return False",
    "return True",
  ],

  record([T]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = T.split("").map(Number), n = D.length, G = D.slice(1).map((v, i) => Math.abs(v - D[i])), hit = G.findIndex((v) => v > 2), answer = hit < 0, hi = Math.max(...D), lo = Math.min(...D), sm = n <= 12;
    if (answer !== Math.max(...G) <= 2) throw new Error("the early stop differs from the largest gap");
    push(0, ["Hai chữ số kề nhau lệch không quá 2?", "Do neighbouring digits differ by at most 2?"], ["<b>Mọi</b> cặp đứng cạnh nhau đều phải thỏa.", "<b>Every</b> pair standing side by side must pass."], { k: -1 });
    push(0, answer ? ["Đúng: cặp nào cũng ổn", "True: every pair is fine"] : [`Sai: ${D[hit]} và ${D[hit + 1]} lệch ${G[hit]}`, `False: ${D[hit]} and ${D[hit + 1]} differ by ${G[hit]}`], [`Độ lệch lớn nhất giữa hai số kề nhau là <b>${Math.max(...G)}</b>.`, `The largest gap between neighbours is <b>${Math.max(...G)}</b>.`], { k: n });
    push(1, ["So số lớn nhất với số nhỏ nhất?", "Compare the largest with the smallest?"], [`Lớn nhất ${hi}, nhỏ nhất ${lo}, lệch ${hi - lo}. ` + (hi - lo > 2 && answer ? "Cách này báo <b>sai</b>, trong khi đáp án là đúng: hai số đó không kề nhau." : "Nhưng hai số đó <b>chưa chắc kề nhau</b>, nên con số này không trả lời được câu hỏi."), `Largest ${hi}, smallest ${lo}, ${hi - lo} apart. ` + (hi - lo > 2 && answer ? "This says <b>false</b>, yet the answer is true: the two are not neighbours." : "But those two <b>need not be neighbours</b>, so this number does not settle the question.")], { k: -1, ext: 1 });
    push(1, ["Ý chính: chỉ xét từng cặp kề nhau", "Key idea: look at neighbours only"], [`${n} chữ số chỉ có <b>${n - 1} cặp</b>. Gặp một cặp hỏng là dừng luôn.`, `${n} digits make just <b>${n - 1} pair${es(n - 1)}</b>. One bad pair is enough to stop.`], { k: -1 });
    const last = answer ? n - 2 : hit; for (let i = 0; i <= last; i++) push(2, [`|${D[i]} − ${D[i + 1]}| = ${G[i]}: ${G[i] > 2 ? "quá 2" : "được"}`, `|${D[i]} − ${D[i + 1]}| = ${G[i]}: ${G[i] > 2 ? "too much" : "fine"}`], G[i] > 2 ? [n - 2 - i ? "Trả về sai ngay, không xem các cặp còn lại." : "Trả về sai.", n - 2 - i ? "Return false at once and skip the remaining pairs." : "Return false."] : [i === n - 2 ? "Đây là cặp cuối cùng." : "Sang cặp tiếp theo.", i === n - 2 ? "That was the last pair." : "Go on to the next pair."], { k: i, now: i, lines: G[i] > 2 ? [0, 1, 2] : [0, 1] });
    end([answer ? "Không cặp nào lệch quá 2: <b>đúng</b>." : `Cặp ${D[hit]} và ${D[hit + 1]} lệch ${G[hit]}: <b>sai</b>.`, answer ? "No pair differs by more than 2: <b>true</b>." : `The pair ${D[hit]} and ${D[hit + 1]} differs by ${G[hit]}: <b>false</b>.`], ["Đi một lượt: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Điều kiện cho <b>mọi cặp kề nhau</b>: đi một lượt, hỏng một cặp là dừng. Mã của '0' đến '9' liền nhau nên trừ thẳng ký tự được.", "A rule for <b>all neighbours</b>: one pass, and stop at the first failure. The codes of '0' to '9' are consecutive, so characters can be subtracted directly."], { k: last, lines: [answer ? 3 : 2] });
    return { answer, steps, D, G, n, hi, lo, sm };
  },

  draw(st, g, { D, G, n, hi, lo, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 6;
    const R = bars("b", D, 96, (v, i) => (st.ext ? (v === hi || v === lo ? "red#" : "line") : st.now !== undefined && (i === st.now || i === st.now + 1) ? "g1#" : "g0"), { top: 9, max: 58 });
    y += 4;
    G.forEach((v, i) => { const on = i <= st.k, x = (R.X(i) + R.X(i + 1)) / 2; g.line("u" + i, R.X(i) + 4, y + 2, R.X(i + 1) - 4, y + 2, { c: on ? (v > 2 ? "red" : "g2") : "line", w: 2.5 }); g.box("g" + i, x, y + 22, Math.min(34, R.c - 6), 28, { t: on ? v : "", size: 16, bold: true, r: 6, c: on ? (v > 2 ? "red" : "g2") : "line", fill: on ? "tint" : "pane", on: st.now === i, dash: !on }); });
    y += 44;
    note("c", ["ô dưới mỗi cặp: độ lệch, tối đa 2", "the box under each pair: its gap, at most 2"], { size: 13 });
    if (st.done) ans(answer ? ["Đúng (true)", "True"] : ["Sai (false)", "False"]);
    g.text("floor", 0, y, "");
  },
};
