const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1678, Goal Parser Interpretation. The text has only three kinds of piece. One look at the current character, and at most one ahead, tells which piece it is. Viewers play, pause, step or scrub, switch language, change speed and try random 3 to 5 pieces.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["G()(al)"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["(al)G()()"] },
    ex1: { name: ["Lặp nhiều chữ o", "Many o's"], input: ["G()()()"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 5), () => ["G", "()", "(al)"][r(0, 2)]).join("")];
  },
  code: [
    "i = 0",
    "while i < len(command):",
    "    if command[i] == \"G\":",
    "        out += \"G\"; i += 1",
    "    elif command[i + 1] == \")\":",
    "        out += \"o\"; i += 2",
    "    else:",
    "        out += \"al\"; i += 4",
    "return out",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, S = []; let i = 0, out = ""; while (i < n) { const t = s[i] === "G" ? "G" : s[i + 1] === ")" ? "()" : "(al)", o = t === "G" ? "G" : t === "()" ? "o" : "al"; out += o; S.push({ i, t, o, out }); i += t.length; } const answer = out, toy = n <= 18; if (s.split("()").join("o").split("(al)").join("al") !== answer) throw new Error("differs from replacing");
    const sh = (t) => (t.length > 16 ? t.slice(0, 15) + "…" : t), amb = S.find((e) => e.t !== "G"), wrong = s.replace(/[()]/g, ""), bad = wrong !== answer;
    push(0, ["Dịch chuỗi lệnh", "Translate the command"], ["Chuỗi chỉ ghép từ ba mảnh: <b>G</b> → G, <b>()</b> → o, <b>(al)</b> → al.", "The text is built from three pieces: <b>G</b> → G, <b>()</b> → o, <b>(al)</b> → al."], {});
    push(0, [`Kết quả: ${sh(answer)}`, `The result: ${sh(answer)}`], [`Từ ${num(S.length)} mảnh.`, `From ${numE(S.length)} piece${es(S.length)}.`], { k: S.length, all: true });
    push(1, ["Cứ bỏ hết dấu ngoặc?", "Just drop the brackets?"], bad ? [`Ra “<b>${sh(wrong)}</b>”: mảnh () <b>biến mất</b> thay vì thành chữ o.`, `That gives “<b>${sh(wrong)}</b>”: the () pieces <b>vanish</b> instead of becoming o.`] : ["Ở đây không sao, nhưng mảnh () sẽ <b>biến mất</b> thay vì thành chữ o.", "It does no harm here, but a () piece would <b>vanish</b> instead of becoming o."], bad ? { red: true } : {});
    push(1, ["Nhìn thêm một ký tự là biết", "One character ahead is enough"], ["Gặp <b>G</b> thì xong. Gặp <b>(</b> thì nhìn ký tự kế: <b>)</b> là mảnh (), còn lại là (al). Rồi <b>nhảy qua cả mảnh</b>.", "<b>G</b> is settled at once. At <b>(</b>, look at the next one: <b>)</b> means (), anything else means (al). Then <b>jump the whole piece</b>."], amb ? { peek: amb.i + 1, at: amb.i } : {});
    if (toy) S.forEach((e, q) => push(2, e.t === "G" ? ["Gặp G: ghi G", "G: write G"] : e.t === "()" ? ["Sau ( là ): ghi o", "( then ): write o"] : ["Sau ( là a: ghi al", "( then a: write al"], [`Nhảy ${num(e.t.length)} ký tự. Được “${e.out}”.`, `Jump ${numE(e.t.length)} character${es(e.t.length)}. Now “${e.out}”.`], { k: q + 1, now: q, peek: e.t === "G" ? undefined : e.i + 1, lines: e.t === "G" ? [...(q ? [] : [0]), 1, 2, 3] : e.t === "()" ? [...(q ? [] : [0]), 1, 2, 4, 5] : [...(q ? [] : [0]), 1, 2, 4, 6, 7] }));
    else push(2, ["Đọc từng mảnh", "Read piece by piece"], [`${num(S.length)} mảnh.`, `${numE(S.length)} pieces.`], { lines: [1, 2, 3, 4, 5, 6, 7] });
    end([`“<b>${sh(answer)}</b>”.`, `“<b>${sh(answer)}</b>”.`], ["Đi qua chuỗi một lần: <b>O(n)</b>.", "One pass over the text: <b>O(n)</b>."], ["Đây là một <b>bộ phân tích</b> nhỏ: nhận ra mảnh, ghi kết quả, nhảy qua cả mảnh. Thay chuỗi hai lần cũng đúng và ngắn hơn.", "This is a tiny <b>parser</b>: recognise a piece, write the result, jump over it. Replacing text twice is also right, and shorter."], { k: S.length, all: true });
    return { answer, steps, s, n, S, toy };
  },

  draw(st, g, { s, n, S, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(text too long to draw)"]); else {
      const c = Math.min(38, (W - 8) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, sz = Math.min(18, c * .58), Y0 = y + 20, Y1 = y + 96, K = (e) => (e.t === "G" ? "g0" : e.t === "()" ? "g3" : "g4"), k = st.k || 0;
      S.forEach((e, q) => { [...e.t].forEach((ch, j) => { const i = e.i + j; g.box("s" + i, X(i), Y0, c - 4, 36, { t: ch, size: sz, bold: true, r: 5, ...look(st.red ? (e.t === "G" ? "line" : ch === "(" || ch === ")" ? "red" : "line") : i === st.peek ? "g1#" : q === st.now || i === st.at ? "g1" : K(e)) }); });
        if (q < k) { const x = X(e.i + (e.t.length - 1) / 2); g.line("l" + q, x, Y0 + 22, x, Y1 - 24, { c: q === st.now ? "g1" : "soft", w: 2, arrow: true }); g.box("o" + q, x, Y1, Math.max(c - 4, e.o.length * 15), 36, { t: e.o, size: 18, bold: true, r: 6, ...look(q === st.now ? "g2#" : "g2") }); } });
      y = Y1 + 26; note("k", ["mỗi mảnh cho một phần kết quả", "each piece gives one part"], { size: 13 });
    }
    if (st.done) ans(answer.length <= 20 ? answer : answer.length + " …");
    g.text("floor", 0, y, "");
  },
};
