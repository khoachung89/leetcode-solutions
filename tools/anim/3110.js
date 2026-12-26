const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3110, Score of a String. Add the absolute differences of the character codes of every two neighbours. Without the absolute value the terms cancel and only last minus first is left. Viewers play, pause, step or scrub, switch language, change speed and try random words of 3 to 7 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hello"] },
    ex1: { name: ["Lên xuống hết cỡ", "All the way up and down"], input: ["zaz"] },
    ex2: { name: ["Hai chữ giống nhau", "Two equal letters"], input: ["aa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join("")];
  },
  code: [
    "def scoreOfString(self, s):",
    "    score = 0",
    "    for a, b in zip(s, s[1:]):",
    "        score += abs(ord(a) - ord(b))",
    "    return score",
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = [...s].map((c) => c.charCodeAt(0)), d = C.slice(1).map((v, i) => Math.abs(v - C[i])), answer = d.reduce((a, v) => a + v, 0);
    let plain = 0; for (let k = 97; k < 122; k++) for (let i = 1; i < n; i++) if ((C[i] > k) !== (C[i - 1] > k)) plain++;
    if (plain !== answer) throw new Error("recorded run differs from counting the steps crossed");
    const net = C[n - 1] - C[0], sg = C.slice(1).map((v, i) => v - C[i]).map((v) => (v < 0 ? `(−${-v})` : v)).join(" + "), m = (v) => String(v).replace("-", "−");
    push(0, ["Cộng khoảng cách giữa hai chữ kề nhau", "Add the gaps between neighbours"], ["Điểm của chuỗi là tổng <b>độ chênh mã ASCII</b> của mọi cặp chữ đứng cạnh nhau. Cột càng cao thì mã càng lớn.", "The score is the sum of the <b>differences in ASCII code</b> over all neighbouring pairs. A taller bar means a larger code."], { k: 0 });
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], n > 2 ? [`${d.join(" + ")} = <b>${answer}</b>.`, `${d.join(" + ")} = <b>${answer}</b>.`] : [`Chỉ có một cặp, chênh nhau <b>${answer}</b>.`, `There is only one pair, <b>${answer}</b> apart.`], { k: n - 1 });
    push(1, ["Quên trị tuyệt đối thì mất điểm", "No absolute value, points go missing"], net !== answer ? [`Hiệu có dấu: ${n > 2 ? `${sg} = ` : ""}<b>${m(net)}</b>, không phải ${answer}. Cộng có dấu thì chỉ còn <b>chữ cuối trừ chữ đầu</b>.`, `Signed differences: ${n > 2 ? `${sg} = ` : ""}<b>${m(net)}</b>, not ${answer}. With signs, all that is left is <b>last minus first</b>.`] : [`Hiệu có dấu: ${n > 2 ? `${sg} = ` : ""}${m(net)}, ở đây vẫn đúng vì chuỗi không đi xuống. Nếu có chỗ xuống, lên và xuống sẽ <b>triệt tiêu nhau</b>.`, `Signed differences: ${n > 2 ? `${sg} = ` : ""}${m(net)}, right here because the word never goes down. With a descent, ups and downs would <b>cancel</b>.`], { k: 0, ends: true });
    push(1, [`Đi qua ${n - 1} cặp kề nhau`, `Walk over ${n - 1} neighbouring pair${es(n - 1)}`], [`Chuỗi ${n} chữ có <b>n − 1 = ${n - 1}</b> cặp. Mỗi cặp cộng <b>độ dài</b> bước nhảy, không cần biết lên hay xuống.`, `A word of ${n} letters has <b>n − 1 = ${n - 1}</b> pair${es(n - 1)}. Each adds the <b>length</b> of its jump, up or down.`], { k: 0 });
    push(2, ["Điểm bắt đầu là 0", "The score starts at 0"], [`Mã của từng chữ: ${[...s].map((c, i) => `${c} = ${C[i]}`).join(", ")}.`, `The codes: ${[...s].map((c, i) => `${c} = ${C[i]}`).join(", ")}.`], { k: 0, sum: 0, lines: [1] });
    let sum = 0;
    d.forEach((v, i) => { sum += v; const e = C[i + 1] - C[i]; push(2, [`${s[i]} → ${s[i + 1]}: |${C[i]} − ${C[i + 1]}| = ${v}`, `${s[i]} → ${s[i + 1]}: |${C[i]} − ${C[i + 1]}| = ${v}`], [e ? `${e > 0 ? "Đi lên" : "Đi xuống"} ${v} bậc. Tổng: <b>${sum}</b>.` : `Đứng yên, không cộng gì. Tổng: <b>${sum}</b>.`, e ? `${e > 0 ? "Up" : "Down"} by ${v}. Total: <b>${sum}</b>.` : `No change. Total: <b>${sum}</b>.`], { k: i + 1, now: i, sum, lines: [2, 3] }); });
    end([`Điểm của chuỗi: <b>${answer}</b>.`, `The score: <b>${answer}</b>.`], ["Mỗi cặp một phép trừ: <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One subtraction per pair: <b>O(n)</b> time, <b>O(1)</b> memory."], ["Tính <b>quãng đường</b> thì cộng trị tuyệt đối từng bước. Tính <b>độ dời</b> thì chỉ cần điểm cuối trừ điểm đầu.", "For the <b>distance travelled</b>, add the absolute steps. For the <b>displacement</b>, last minus first is enough."], { k: n - 1, sum, lines: [4] });
    return { answer, steps, s, C, d };
  },

  draw(st, g, { s, C, d, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = C.length, c = Math.min(62, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, hh = (i) => 14 + (C[i] - 97) * 4, base = 8 + Math.max(...C.map((_, i) => hh(i))), bw = Math.min(34, c - 12), z = Math.min(15, c * .32);
    for (let i = 0; i < n; i++) {
      const hot = st.now !== undefined && (i === st.now || i === st.now + 1), en = st.ends && (i === 0 || i === n - 1);
      g.box("b" + i, X(i), base - hh(i) / 2, bw, hh(i), { r: 4, ...look(hot ? "g1#" : en ? "red" : "g0") });
      g.text("l" + i, X(i), base + 16, s[i], { size: 19, bold: true, c: "ink" });
      g.text("c" + i, X(i), base + 36, C[i], { size: 13 });
    }
    y = base + 48;
    d.forEach((v, i) => { const seen = i < st.k; g.box("d" + i, (X(i) + X(i + 1)) / 2, y + 16, Math.min(40, c - 8), 28, { t: seen ? v : "", size: Math.max(12, z), bold: true, r: 7, ...look(!seen ? "line~" : i === st.now ? "g1" : "g2") }); });
    y += 38;
    if (!st.done) note("sum", st.sum === undefined ? " " : [`điểm: ${st.sum}`, `score: ${st.sum}`], { size: 16, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
