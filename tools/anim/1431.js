const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1431, Kids With the Greatest Number of Candies. The other children keep what they have, so beating everyone just means reaching the largest pile. One maximum answers every question. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 3 to 7 children.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 5, 1, 3], 3] },
    ex1: { name: ["Thêm ít quá", "Too few extras"], input: [[4, 2, 1, 1, 2], 1] },
    ex2: { name: ["Hai em bằng nhau", "A tie at the top"], input: [[12, 1, 12], 10] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => r(1, 12)), r(1, 7)];
  },
  code: [
    "best = max(candies)",
    "return [c + extra >= best for c in candies]",
  ],

  record([A, E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = Math.max(...A), answer = A.map((c) => c + E >= m), toy = n <= 8, yes = answer.filter(Boolean).length;
    if (answer.some((v, i) => v !== A.every((c, j) => j === i || A[i] + E >= c))) throw new Error("differs from comparing with everyone");
    const tie = A.findIndex((c) => c + E === m), res = answer.slice(0, 8).map((v) => (v ? "T" : "F")).join(" ");
    push(0, ["Ai có thể thành người nhiều kẹo nhất?", "Who could have the most candies?"], [`Có thêm ${num(E)} cái, cho <b>hết một em</b>. Hỏi với từng em: em đó có nhiều nhất không? Bằng nhau cũng tính.`, `There ${E === 1 ? "is" : "are"} ${numE(E)} extra, all given to <b>one child</b>. For each child: would it have the most? A tie counts.`]);
    push(0, [`${num(yes)} em làm được`, `${numE(yes)} of them could`], [`Mỗi em một câu trả lời riêng, vì mỗi lần hỏi lại <b>chia lại từ đầu</b>.`, "Each child gets its own answer, because every question <b>starts afresh</b>."], { upto: n });
    push(1, tie >= 0 ? ["Phải nhiều hơn hẳn?", "Must it be strictly more?"] : ["So với từng em khác?", "Compare with every other child?"], tie >= 0 ? [`Dùng dấu <b>&gt;</b> thì em ${num(tie + 1)} bị loại oan: ${num(A[tie])} + ${num(E)} = ${num(m)}, <b>bằng</b> người nhiều nhất là được rồi. So với từng em khác thì lại phí: O(n²).`.replace("&gt;", "lớn hơn"), `Using <b>greater than</b> wrongly rejects child ${numE(tie + 1)}: ${numE(A[tie])} + ${numE(E)} = ${numE(m)}, and a <b>tie</b> is enough. Comparing with every child is a waste too: O(n²).`] : ["Với 100 em là gần <b>10.000</b> lần so. Các em khác giữ nguyên số kẹo, nên không cần so hết.", "For 100 children that is nearly <b>10,000</b> comparisons. The others keep their candies, so there is no need."], tie >= 0 ? { upto: 0, now: tie, tie: true } : {});
    push(1, ["Chỉ cần so với người nhiều nhất", "Compare with the largest only"], [`Vượt được người nhiều nhất (<b>${num(m)}</b>) là vượt được tất cả.`, `Reaching the largest (<b>${numE(m)}</b>) means reaching everyone.`], { max: true });
    if (toy) { push(2, [`Nhiều nhất là ${num(m)}`, `The largest is ${numE(m)}`], ["Tìm một lần, dùng cho mọi em.", "Found once, used for every child."], { max: true, lines: [0], upto: 0 });
      A.forEach((c, i) => push(2, [`${num(c)} + ${num(E)} = ${num(c + E)}: ${answer[i] ? "được" : "chưa đủ"}`, `${numE(c)} + ${numE(E)} = ${numE(c + E)}: ${answer[i] ? "yes" : "not enough"}`], answer[i] ? [c + E === m ? `Vừa bằng ${num(m)}, vẫn tính.` : `Vượt mức ${num(m)}.`, c + E === m ? `Exactly ${numE(m)}, which counts.` : `Above ${numE(m)}.`] : [`Còn thiếu ${num(m - c - E)} so với ${num(m)}.`, `${numE(m - c - E)} short of ${numE(m)}.`], { max: true, now: i, upto: i + 1, lines: [1] })); }
    else push(2, ["So từng em với người nhiều nhất", "Compare each child with the largest"], [`${num(n)} em.`, `${numE(n)} children.`], { lines: [0, 1] });
    end([`<b>${num(yes)}</b> trong ${num(n)} em được.`, `<b>${numE(yes)}</b> of ${numE(n)} could.`], ["Một lượt tìm số lớn nhất, một lượt so: <b>O(n)</b>.", "One pass for the maximum, one to compare: <b>O(n)</b>."], ["Phải so với <b>mọi phần tử</b>? Tìm một đại diện thay cho cả nhóm: số lớn nhất, nhỏ nhất hay tổng.", "Must something beat <b>every element</b>? Find one that stands for them all: the maximum, the minimum or the sum."], { max: true, upto: n });
    return { answer, steps, A, E, n, m, toy };
  },

  draw(st, g, { A, E, n, m, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    if (!toy) note("b", ["(nhiều em quá, không vẽ)", "(too many children to draw)"]); else {
      const c = Math.min(56, (W - 14) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * c, H = 150, u = H / (m + E), base = y + H + 16;
      A.forEach((v, i) => {
        const on = i === st.now || st.done, ok = answer[i], w = c - 12, seen = i < (st.upto || 0);
        g.box("b" + i, X(i), base - v * u / 2, w, v * u, { t: v * u > 18 ? v : "", size: 15, bold: true, r: 4, ...look(v === m && st.max ? "g3" : "g0") });
        if (on) g.box("e" + i, X(i), base - v * u - E * u / 2, w, E * u, { t: E * u > 16 ? "+" + E : "", size: 14, bold: true, r: 4, ...look(ok ? "g2~" : "red~") });
        if (v * u <= 18) g.text("v" + i, X(i) , base + 12, v, { size: 13, bold: true }); 
        g.text("r" + i, X(i), base + 30, seen ? (ok ? ["được", "yes"] : ["không", "no"]) : "", { size: 13.5, bold: true, c: ok ? "g2" : "red" });
      });
      g.line("ax", X(0) - c / 2, base + 1, X(n - 1) + c / 2, base + 1, { c: "soft", w: 2 });
      if (st.max || st.tie) g.line("mx", X(0) - c / 2, base - m * u, X(n - 1) + c / 2, base - m * u, { c: "g3", w: 2, dash: true, layer: 2 });
      y = base + 42;
      note("k", st.max || st.tie ? [`đường tím: nhiều nhất, ${m}`, `purple line: the largest, ${m}`] : [" ", " "], { size: 13 });
    }
    if (st.done) { const t = answer.slice(0, 7).map((v) => (v ? "true" : "false")); if (toy) chips("an", t, (v) => (v === "true" ? "g2#" : "red"), { size: 13, h: 26 }); }
    g.text("floor", 0, y, "");
  },
};
