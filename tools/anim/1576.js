const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1576, Replace All ?'s to Avoid Consecutive Repeating Characters. A position has at most two neighbours, so among a, b and c one letter is always free. Fill from left to right. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 8 characters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["?a?b??c"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["ubv?w"] },
    ex1: { name: ["Toàn dấu hỏi", "Only question marks"], input: ["????"] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 8), t = []; for (let i = 0; i < n; i++) { let c = r(0, 1) ? "?" : "abcz"[r(0, 3)]; if (c !== "?" && c === t[i - 1]) c = "?"; t.push(c); } return [t.join("")];
  },
  code: [
    "for i in range(n):",
    "    if chars[i] == \"?\":",
    "        for c in \"abc\":",
    "            if c != left and c != right:    # both neighbours",
    "                chars[i] = c",
    "                break",
    "return \"\".join(chars)",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = [...s], S = [], toy = n <= 10; C.forEach((c, i) => { if (c !== "?") return; const L = C[i - 1] || "", R = C[i + 1] || "", x = [..."abc"].find((q) => q !== L && q !== R); C[i] = x; S.push({ i, L, R, x, C: [...C] }); });
    const answer = C.join(""); if ([...answer].some((c, i) => c === "?" || c === answer[i - 1] || (s[i] !== "?" && s[i] !== c))) throw new Error("two equal neighbours or a changed letter");
    const W1 = [...s]; W1.forEach((c, i) => { if (c === "?") W1[i] = [..."abc"].find((q) => q !== W1[i - 1]); }); const cl = W1.findIndex((c, i) => i && c === W1[i - 1]), bad = cl > 0, k = S.length;
    push(0, ["Thay dấu hỏi sao cho không có hai chữ kề giống nhau", "Replace each ? so that no two neighbours are equal"], ["Chữ có sẵn giữ nguyên. Có <b>nhiều đáp án</b>, cái nào đúng cũng được.", "The given letters stay. There are <b>many answers</b>, and any valid one is accepted."], { C: [...s] });
    push(0, [`Một đáp án: ${answer}`, `One answer: ${answer}`], ["Không có hai chữ kề nhau nào giống nhau.", "No two neighbours are the same."], { C, all: true });
    push(1, ["Chỉ cần khác chữ bên trái?", "Just differ from the left one?"], bad ? [`Ra “${W1.join("")}”: hai chữ “<b>${W1[cl]}</b>” dính nhau. Phải nhìn <b>cả bên phải</b>. Còn thử mọi cách thì có 26 mũ ${num(k)}.`, `That gives “${W1.join("")}” with two “<b>${W1[cl]}</b>” side by side. Look <b>to the right too</b>. Trying everything means 26 to the power ${numE(k)}.`] : ["Ở đây không sao, nhưng với “?a” thì chọn a là hỏng ngay. Phải nhìn <b>cả hai bên</b>.", "It does no harm here, but in “?a” choosing a fails at once. Look at <b>both sides</b>."], bad ? { C: W1, clash: cl } : { C: [...s] });
    push(1, ["Ba chữ a, b, c là đủ", "Three letters a, b, c are enough"], ["Mỗi ô có nhiều nhất <b>hai hàng xóm</b>, nên cấm nhiều nhất hai chữ. Trong ba chữ <b>luôn còn một</b>.", "A cell has at most <b>two neighbours</b>, so at most two letters are banned. Of three, <b>one is always free</b>."], { C: [...s] });
    if (toy) { S.forEach((e) => { const ban = [...new Set([e.L, e.R])].filter((q) => q && q !== "?"); push(2, [`Vị trí ${num(e.i)}: chọn “${e.x}”`, `Place ${numE(e.i)}: choose “${e.x}”`], ban.length ? [`Hàng xóm là ${ban.map((q) => `“${q}”`).join(" và ")}. Chữ đầu tiên trong a, b, c không bị cấm là <b>${e.x}</b>.`, `The neighbours are ${ban.map((q) => `“${q}”`).join(" and ")}. The first of a, b, c not banned is <b>${e.x}</b>.`] : ["Không có chữ nào bị cấm.", "No letter is banned."], { C: e.C, i: e.i, x: e.x, ban, lines: [0, 1, 2, 3, 4, 5] }); });
      if (!k) push(2, ["Không có dấu hỏi nào", "There is no question mark"], ["Giữ nguyên chuỗi.", "The string stays as it is."], { C, lines: [0, 1] }); push(2, ["Không còn dấu hỏi", "No question mark is left"], ["Trả về chuỗi đã điền.", "Return the filled string."], { C, all: true, lines: [6] }); }
    else push(2, ["Điền từ trái sang phải", "Fill from left to right"], [`${num(k)} dấu hỏi.`, `${numE(k)} question marks.`], { lines: [0, 1, 2, 3, 4, 5] });
    end([`Một đáp án đúng: “<b>${answer}</b>”.`, `One valid answer: “<b>${answer}</b>”.`], ["Mỗi ô thử nhiều nhất ba chữ: <b>O(n)</b>.", "At most three tries per cell: <b>O(n)</b>."], ["Chỉ có <b>ít ràng buộc</b> quanh mỗi ô? Điền tham lam là đủ, không cần quay lui. Bài 1042 tô vườn cũng vậy.", "Only <b>a few constraints</b> around each cell? Greedy filling is enough, with no backtracking. Problem 1042 colours gardens the same way."], { C, all: true });
    return { answer, steps, s, n, toy };
  },

  draw(st, g, { s, n, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(chuỗi dài, không vẽ)", "(string too long to draw)"]); else {
      y += 6; const R = cells("a", st.C, (c, i) => (st.clash && (i === st.clash || i === st.clash - 1) ? "red#" : i === st.i ? "g2#" : st.i !== undefined && Math.abs(i - st.i) === 1 ? "g1" : c === "?" ? "g3~" : s[i] === "?" ? "g2" : "g0"), { h: 40, max: 50 });
      y += 10;
      if (st.x) { note("h", ["thử lần lượt", "try in turn"], { size: 13.5 }); [..."abc"].forEach((q, i) => { const X = W / 2 + (i - 1) * 54, b = st.ban.includes(q); g.box("t" + q, X, y + 20, 42, 36, { t: q, size: 18, bold: true, r: 7, ...look(q === st.x ? "g2#" : b ? "red" : "line") }); if (b) g.line("x" + q, X - 14, y + 31, X + 14, y + 9, { c: "red", w: 2.2, layer: 2 }); }); y += 46; } else y += 26;
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
