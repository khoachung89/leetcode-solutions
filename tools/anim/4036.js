const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4036, Lexicographically Largest String After Pair Transformations. Two equal letters merge into the next one, so every letter stands for a power of two copies of 'a', and the best string is simply the binary form of x read from the top bit. Viewers play, pause, step or scrub, switch language, change speed and try random numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[13, 6, 24]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 5, 7]] },
    ex1: { name: ["Vượt quá 'z'", "Beyond 'z'"], input: [[67108869]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 4), () => (r(0, 5) ? r(1, 300) : r(1, 100000000)))];
  },
  code: [
    ["với mỗi số x trong nums:", "for each x in nums:"],
    ["    s = \"z\" lặp lại ⌊x / 2²⁵⌋ lần;   x = x mod 2²⁵", "    s = \"z\" repeated ⌊x / 2²⁵⌋ times;   x = x mod 2²⁵"],
    ["    với b = 24, 23, …, 0:", "    for b = 24, 23, …, 0:"],
    ["        nếu bit b của x là 1:  s += chữ thứ b", "        if bit b of x is 1:  s += letter number b"],
    ["    thêm s vào đáp án", "    append s to the answer"],
    ["return đáp án", "return answer"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Z = 1 << 25, ch = (b) => String.fromCharCode(97 + b), val = (b) => 2 ** b;
    const log = A.map((x, q) => { const S = []; let left = x; while (left >= Z) { left -= Z; S.push({ b: 25, left }); } for (let b = 24; b >= 0; b--) if (left >> b & 1) { left -= val(b); S.push({ b, left }); } return { q, x, S, s: S.map((t) => ch(t.b)).join("") }; }), answer = log.map((l) => l.s);
    const f = log[0], m = Math.min(f.S[0].b, 25), show = answer.map((s) => `"${s}"`).join(", ");
    push(0, ["Hai chữ giống nhau gộp thành chữ kế tiếp", "Two equal letters merge into the next"], [`Bắt đầu với x chữ a. "aa" thành <b>b</b>, "bb" thành <b>c</b>… riêng "zz" không gộp được.`, `Start with x copies of a. "aa" becomes <b>b</b>, "bb" becomes <b>c</b>… only "zz" cannot merge.`], { rule: true });
    push(0, ["Tìm chuỗi lớn nhất theo từ điển", "Find the largest string in dictionary order"], [`Với mỗi x, gộp sao cho chuỗi <b>lớn nhất</b>. Ở đây: ${show}.`, `For each x, merge to get the <b>largest</b> string. Here: ${show}.`], {});
    push(1, ["Chuỗi dài hơn thì lớn hơn?", "Is a longer string larger?"], ["Không. Từ điển so <b>chữ đầu tiên</b> trước: \"b\" lớn hơn \"aaaa\". Giữ chuỗi dài chẳng giúp gì.", "No. Dictionary order compares the <b>first letter</b> first: \"b\" beats \"aaaa\". Keeping it long does not help."], { cmp: true });
    push(1, ["Thử mọi thứ tự gộp?", "Try every merging order?"], ["x có thể tới <b>100 triệu</b> chữ a, không thể gộp thử từng cặp.", "x can be <b>100 million</b> letters, far too many to merge pair by pair."], {});
    push(2, ["Mỗi chữ đáng giá một lũy thừa của 2", "Each letter is worth a power of two"], ["a = 1, b = 2, c = 4, d = 8… Gộp hai chữ không đổi tổng giá trị, nên tổng <b>luôn bằng x</b>.", "a = 1, b = 2, c = 4, d = 8… Merging two letters keeps the total value, so the total is <b>always x</b>."], { rule: true });
    push(2, ["Chữ đầu phải lớn nhất có thể", "Make the first letter as large as possible"], ["Lấy chữ có giá trị <b>lớn nhất không vượt quá</b> phần còn lại, rồi lặp lại. Đó chính là cách viết x ở <b>hệ nhị phân</b>.", "Take the letter with the <b>largest value that still fits</b>, then repeat. That is exactly writing x in <b>binary</b>."], { lines: [1, 2, 3] });
    log.slice(0, 3).forEach((l) => { const few = l.S.length > 5; l.S.forEach((t, k) => { if (few && k > 1 && k < l.S.length - 1) return; const was = k ? l.S[k - 1].left : l.x, v = val(t.b), c = ch(t.b), last = k === l.S.length - 1, jump = few && last;
      push(2, jump ? [`x = ${num(l.x)}: tương tự tới hết`, `x = ${numE(l.x)}: the same until the end`] : [`x = ${num(l.x)}: lấy chữ ${c}`, `x = ${numE(l.x)}: take ${c}`], jump ? [`Cứ làm vậy ${l.S.length} lần, chữ cuối là ${c}. Được <b>${l.s}</b>.`, `Repeat for ${l.S.length} letters, ending with ${c}. The string is <b>${l.s}</b>.`] : [`Còn ${num(was)}: ${c} đáng giá <b>${num(v)}</b> là lớn nhất vừa đủ. Còn lại ${num(t.left)}${last ? `, xong: <b>${l.s}</b>` : ""}.`, `${numE(was)} left: ${c}, worth <b>${numE(v)}</b>, is the largest that fits. ${numE(t.left)} left${last ? `, done: <b>${l.s}</b>` : ""}.`], { q: l.q, k, lines: t.b === 25 ? [0, 1] : last ? [2, 3, 4] : [2, 3] }); }); });
    end([`Đáp án: <b>${show}</b>.`, `The answer: <b>${show}</b>.`], ["Khoảng <b>25</b> bước cho mỗi số, dù x lớn tới 100 triệu.", "About <b>25</b> steps per number, even when x is 100 million."], ["Khi hai món giống nhau gộp thành một món lớn hơn, hãy nghĩ tới <b>hệ nhị phân</b>.", "When two equal things merge into one bigger thing, think <b>binary</b>."], { all: true, lines: [5] });
    return { answer, steps, A, log, ch };
  },

  draw(st, g, { A, log, ch, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    chips("a", A, (v, i) => (i === st.q ? "g0!" : ""));
    if (st.rule) { table("v", [["a", "b", "c", "d", "e"], [1, 2, 4, 8, 16]], (v, i, j) => (i ? "" : "g" + j), { max: 54, h: 40 }); note("vn", ["mỗi chữ gấp đôi chữ đứng trước", "each letter is worth twice the one before"]); }
    if (st.cmp) { cells("p", ["b"], () => "g2!", { idx: false, max: 40 }); note("pn", ["lớn hơn", "is larger than"]); cells("o", ["a", "a", "a", "a"], () => "red", { idx: false, max: 40 }); }
    const l = st.q >= 0 && log[st.q];
    if (l) { const top = l.S[0].b, few = l.S.length > 5; if (top < 9) { const B = Array.from({ length: top + 1 }, (_, i) => top - i), got = l.S.slice(0, st.k + 1).map((t) => t.b); table("b", [B.map(ch), B.map((b) => 2 ** b), B.map((b) => (got.includes(b) ? 1 : b > l.S[st.k].b || st.k === l.S.length - 1 ? 0 : ""))], (v, i, j) => (B[j] === l.S[st.k].b ? "g1!" : got.includes(B[j]) ? "g2" : B[j] > l.S[st.k].b ? "-" : ""), { max: 46, h: 36 }); note("bn", ["hàng dưới: chữ số nhị phân của x", "bottom row: the binary digits of x"]); }
      else { const c = l.S[st.k].b; table("b", [[ch(c), String(2 ** c)]], () => "g1!", { max: 130, h: 40 }); note("bn", ["chữ vừa lấy và giá trị của nó", "the letter just taken and its value"]); }
      cells("s", l.S.map((t, i) => (i <= st.k ? ch(t.b) : "")), (v, i) => (i === st.k ? "g2!" : v ? "g2" : "-"), { idx: false, max: 40, size: l.S.length > 11 ? 13 : 18 }); chips("t", [[`còn lại ${l.S[st.k].left}`, `${l.S[st.k].left} left`]], () => (l.S[st.k].left ? "" : "g2")); }
    if (st.all) chips("r", log.map((q) => `${q.x} → ${q.s}`), () => "g0", { size: 15 });
    if (st.done) ans([`đáp án ở hàng trên`, `the answer is above`]);
    g.text("floor", 0, y, "");
  },
};
