const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1220, Count Vowels Permutation. Strings of vowels grow one letter at a time and only five counters are kept, one per last letter. Viewers play, pause, step or scrub, switch language, change speed and try random lengths. It reads like a small dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính, n = 4", "Main example, n = 4"], input: [4] },
    two: { name: ["Ngắn, n = 2", "Short, n = 2"], input: [2] },
    six: { name: ["Dài hơn, n = 6", "Longer, n = 6"], input: [6] },
  },
  random() { return [1 + Math.floor(Math.random() * 9)]; },
  code: [
    "a = e = i = o = u = 1",
    "for _ in range(n - 1):",
    "    a, e, i, o, u = (",
    ["        e + i + u,   # a đứng sau e, i, u", "        e + i + u,   # a follows e, i, u"],
    ["        a + i,       # e đứng sau a, i", "        a + i,       # e follows a, i"],
    ["        e + o,       # i đứng sau e, o", "        e + o,       # i follows e, o"],
    ["        i,           # o đứng sau i", "        i,           # o follows i"],
    ["        i + o)       # u đứng sau i, o", "        i + o)       # u follows i, o"],
    "return (a + e + i + o + u) % MOD",
  ],

  record([n]) {
    const MOD = 1000000007, V = "aeiou", PRE = { a: "eiu", e: "ai", i: "eo", o: "i", u: "io" }, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, ix = (c) => V.indexOf(c), sum = (r) => r.reduce((t, x) => (t + x) % MOD, 0);
    const rows = [[1, 1, 1, 1, 1]]; while (rows.length < n) { const p = rows.at(-1); rows.push([...V].map((c) => sum([...PRE[c]].map((q) => p[ix(q)])))); }
    const answer = sum(rows.at(-1)), words = [[...V]]; while (words.length < Math.min(n, 7)) words.push(words.at(-1).flatMap((w) => [...V].filter((c) => PRE[c].includes(w.at(-1))).map((c) => w + c)));
    words.forEach((w, k) => { if (w.length !== sum(rows[k])) throw new Error(`length ${k + 1}: ${w.length} strings, not ${sum(rows[k])}`); });
    const eq = (k, j) => { const c = V[j], p = [...PRE[c]], v = p.map((q) => rows[k - 1][ix(q)]); return p.length > 1 ? `${c} = ${p.join(" + ")} = ${v.join(" + ")} = ${rows[k][j]}` : `${c} = ${p[0]} = ${rows[k][j]}`; };
    const show = words[n - 1] ? words[n - 1].slice(0, 5).join(", ") + (words[n - 1].length > 5 ? ", …" : "") : null;

    push(0, ["Luật: chữ nào đứng sau chữ nào", "The rule: which vowel follows which"], [`Mũi tên từ chữ trên xuống chữ được phép đứng <b>ngay sau</b> nó. Đếm số chuỗi <b>dài ${n}</b> theo đúng luật.`, `An arrow goes from a letter to one allowed <b>right after</b> it. Count the strings of <b>length ${n}</b> that obey this.`], { rule: true });
    if (show) push(0, ["Ví dụ vài chuỗi đúng", "A few valid strings"], [`Với n = ${n}: <b>${show}</b>`, `For n = ${n}: <b>${show}</b>`], { rule: true });
    push(1, ["Viết hết các chuỗi ra?", "Write every string out?"], ["Mỗi lần thêm một chữ, số chuỗi tăng <b>gần gấp đôi</b>. Với n = 20 000, số đó dài <b>hàng nghìn chữ số</b>.", "Each extra letter <b>nearly doubles</b> the strings. For n = 20,000 the count has <b>thousands of digits</b>."], { rule: true });
    push(2, ["Chỉ cần nhớ chữ cuối", "Only the last letter matters"], ["Muốn thêm một chữ chỉ cần biết <b>chữ cuối</b>. Nên giữ <b>5 con số</b>: có bao nhiêu chuỗi kết thúc bằng mỗi chữ.", "To add a letter you only need the <b>last letter</b>. So keep <b>5 numbers</b>: how many strings end in each vowel."], { k: 0 });
    push(2, ["Độ dài 1", "Length 1"], ["Mỗi chữ tự nó là <b>một chuỗi</b>, nên cả 5 số đều là 1.", "Each vowel alone is <b>one string</b>, so all 5 numbers are 1."], { k: 0, lines: [0] });
    const cap = Math.min(n, 12);
    if (n > 1) [...V].forEach((c, j) => { const p = [...PRE[c]], z = p.map((q) => q + c).join(", "); push(2, [`Độ dài 2, kết thúc bằng ${c}`, `Length 2, ending in ${c}`], [`Trước <b>${c}</b> có thể là ${p.join(", ")}. Các chuỗi: <b>${z}</b>.`, `Before <b>${c}</b> may come ${p.join(", ")}. The strings: <b>${z}</b>.`], { k: 1, j, lines: [1, 2, 3 + j] }); });
    for (let k = 2; k < cap; k++) push(2, [`Độ dài ${k + 1}: ${sum(rows[k])} chuỗi`, `Length ${k + 1}: ${sum(rows[k])} strings`], k === 2 ? ["Vẫn <b>năm phép cộng đó</b>, chỉ thay bằng các số vừa tính.", "The <b>same five sums</b>, using the numbers just found."] : [`Từ ${sum(rows[k - 1])} chuỗi thành <b>${sum(rows[k])}</b>.`, `From ${sum(rows[k - 1])} strings to <b>${sum(rows[k])}</b>.`], { k, lines: [1, 2, 3, 4, 5, 6, 7] });
    if (n > cap) push(2, [`Làm tiếp tới độ dài ${n}`, `Continue to length ${n}`], ["Mỗi độ dài thêm <b>năm phép cộng</b>, luôn chia lấy dư cho 10⁹ + 7.", "Each length takes <b>five sums</b>, always modulo 10⁹ + 7."], { k: n - 1, lines: [1, 2] });
    const fin = { k: n - 1, end: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`Cộng năm số cuối: <b>${rows.at(-1).join(" + ")} = ${answer}</b>${answer !== rows.at(-1).reduce((t, x) => t + x, 0) ? " (chia lấy dư)" : ""}.`, `Add the last five numbers: <b>${rows.at(-1).join(" + ")} = ${answer}</b>${answer !== rows.at(-1).reduce((t, x) => t + x, 0) ? " (modulo)" : ""}.`], { ...fin, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi độ dài chỉ vài phép cộng: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Each length takes a few additions: time <b>O(n)</b>, memory <b>O(1)</b>."], fin);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi bước tiếp theo chỉ phụ thuộc <b>phần cuối</b>, hãy đếm theo phần cuối, đừng giữ <b>cả chuỗi</b>.", "When the next step depends only on <b>the ending</b>, count by ending instead of keeping <b>whole strings</b>."], fin);
    return { answer, steps, rows, eq };
  },

  draw(st, g, { rows, eq }) {
    const { W } = g, side = W > 640, cx = W / 2, V = "aeiou", PRE = { a: "eiu", e: "ai", i: "eo", o: "i", u: "io" }, gap = side ? 110 : Math.min(70, (W - 8) / 5), X = (j) => cx + (j - 2) * gap, y1 = 44, y2 = 168, bw = gap - 14, C = (j) => `g${j}`;
    g.text("floor", 0, 316, "");
    const one = st.j !== undefined, first = st.k === 0, two = !first;
    if (two || st.rule) [...V].forEach((c, j) => [...PRE[c]].forEach((q) => { const i = V.indexOf(q), on = !one || st.j === j, dx = (j - i) * 5; g.line(`l${q}${c}`, X(i) + dx, y1 + 22, X(j) - dx, y2 - 24, { arrow: true, c: one ? (on ? C(j) : "soft") : st.end ? "soft" : C(j), w: one && on ? 3.5 : 1.8, dim: (one && !on) || !!st.end }); }));
    [...V].forEach((c, j) => {
      const up = st.rule ? c : `${c}: ${rows[two ? st.k - 1 : 0][j]}`;
      g.box("p" + c, X(j), y1, bw, 38, { t: up, size: 17, bold: true, c: C(j), fill: "tint", on: one && PRE[V[st.j]].includes(c), dim: (one && !PRE[V[st.j]].includes(c)) || (st.end && two) });
      if (st.rule || two) { const has = !one || j <= st.j; g.box("q" + c, X(j), y2, bw, 40, { t: st.rule ? c : has ? `${c}: ${rows[st.k][j]}` : c, size: 17, bold: true, c: has ? C(j) : "soft", fill: has ? "tint" : "pane", on: st.end || (one && st.j === j), dim: !has }); }
      if (two && !st.rule && !st.end && (!one || j <= st.j)) g.text("e" + c, cx, y2 + 42 + j * 21, eq(st.k, j), { size: 15, c: one && j < st.j ? "soft" : "ink", bold: one && j === st.j });
    });
    g.text("t1", cx, 14, st.rule ? ["chữ trước", "letter before"] : [`độ dài ${two ? st.k : 1}: chữ cuối và số chuỗi`, `length ${two ? st.k : 1}: last letter and count`], { size: 14 });
    if (st.rule) g.text("t2", cx, y2 + 36, ["chữ được đứng ngay sau", "letter allowed right after"], { size: 14 });
    if (two && st.end) g.text("t3", cx, y2 + 38, [`độ dài ${st.k + 1}`, `length ${st.k + 1}`], { size: 14 });
  },
};
