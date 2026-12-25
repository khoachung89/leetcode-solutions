const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1930, Unique Length-3 Palindromic Subsequences. Count results, not ways. For each outer letter use its first and last position, the widest window, and count the different letters between them. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bcabacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabca"] },
    ex1: { name: ["Không có chuỗi nào", "None at all"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 11), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["với mỗi chữ c:     đầu[c], cuối[c] = chỗ gặp lần đầu và lần cuối", "for each letter c:     first[c], last[c] = first and last position"],
    ["tổng = 0", "total = 0"],
    ["với mỗi chữ c có trong s:", "for each letter c in s:"],
    ["    tổng + số chữ KHÁC NHAU nằm giữa đầu[c] và cuối[c]", "    total + how many DIFFERENT letters lie between first[c] and last[c]"],
    ["trả về tổng", "return total"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, a = new Map(), b = new Map(); [...s].forEach((c, i) => { if (!a.has(c)) a.set(c, i); b.set(c, i); }); const T = []; let answer = 0, ways = 0; for (const [c, l] of a) { const h = b.get(c), m = [...new Set(s.slice(l + 1, h))]; answer += h - l >= 2 ? m.length : 0; T.push({ c, l, h, m: h > l ? m : [], tot: answer }); } const sm = n <= 13 && a.size <= 6; if (sm) for (let i = 0; i < n; i++) for (let k = i + 2; k < n; k++) if (s[i] === s[k]) ways += k - i - 1; const all = [], G = T.map((t) => t.m.map((x) => t.c + x + t.c)); G.forEach((x) => all.push(...x));
    push(0, ["Chuỗi đối xứng dài 3", "Palindromes of length 3"], ["Lấy 3 chữ theo thứ tự (bỏ qua các chữ khác) sao cho đọc xuôi ngược như nhau. Có bao nhiêu <b>chuỗi khác nhau</b>?", "Take 3 letters in order, skipping others, that read the same both ways. How many <b>different strings</b> are there?"], { L: [] });
    push(0, [`Có ${num(answer)} chuỗi`, `${numE(answer)} string${es(answer)}`], answer ? ["Mỗi chuỗi chỉ đếm một lần, dù có nhiều cách lấy.", "Each counts once, however many ways it can be taken."] : ["Không có chữ nào kẹp được một chữ khác.", "No letter surrounds another."], { L: sm ? all : [] });
    push(1, ["Đếm mọi cách lấy?", "Count every way to take them?"], sm && ways > answer ? [`Có <b>${ways}</b> cách lấy, nhưng nhiều cách cho <b>cùng một chuỗi</b>. Thử mọi bộ ba cũng mất O(n³).`, `There are <b>${ways}</b> ways, but many give <b>the same string</b>. Trying all triples also costs O(n³).`] : ["Nhiều cách lấy có thể cho <b>cùng một chuỗi</b>, và thử mọi bộ ba mất O(n³).", "Many ways may give <b>the same string</b>, and trying all triples costs O(n³)."], { L: [], ways: sm && ways > answer ? ways : null });
    push(2, ["Hai đầu giống nhau: chỉ cần chọn chữ c", "Equal ends: just choose the letter c"], ["Dùng <b>chữ c đầu tiên và cuối cùng</b>: khoảng giữa rộng nhất, nên có mọi chữ có thể kẹp được.", "Use <b>the first and the last c</b>: the widest gap, so it holds every letter that can go between."], { L: [], lines: [0] });
    if (sm) { let L = []; T.forEach((t, q) => { L = L.concat(G[q]); push(2, [`Chữ ${t.c} ở hai đầu`, `Letter ${t.c} at both ends`], t.h === t.l ? ["Chỉ xuất hiện một lần, không kẹp được gì.", "It appears only once, so nothing fits between."] : !t.m.length ? ["Hai chữ sát nhau, ở giữa không có gì.", "The two are adjacent, with nothing between."] : [`Ở giữa có <b>${t.m.length}</b> chữ khác nhau: ${t.m.join(", ")}.`, `<b>${t.m.length}</b> different letter${es(t.m.length)} between: ${t.m.join(", ")}.`], { L, l: t.l, h: t.h, nw: G[q].length, tot: t.tot, lines: [2, 3] }); }); } else push(2, ["Lần lượt từng chữ", "Letter by letter"], ["Nhiều nhất 26 chữ.", "At most 26 letters."], { L: [], lines: [2, 3] });
    end([`Có <b>${num(answer)}</b> chuỗi đối xứng dài 3.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> palindrome${es(answer)} of length 3.`], ["26 chữ, mỗi chữ quét một đoạn: <b>O(26 · n)</b>.", "26 letters, one stretch each: <b>O(26 · n)</b>."], ["Đếm kết quả khác nhau? <b>Liệt kê kết quả</b> (ở đây chỉ 676), rồi hỏi cái nào làm được.", "Counting different results? <b>List the results</b> (just 676 here) and ask which are possible."], { L: sm ? all : [], lines: [4] });
    return { answer, steps, s: s.slice(0, 13), n, sm, out: num(answer), answer };
  },

  draw(st, g, { s, n, sm, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const u = Math.min(40, (W - 10) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * u, yc = y + 66, seen = new Set(); if (st.l != null && st.h > st.l) g.line("arc", X(st.l), yc - 19, X(st.h), yc - 19, { c: "g1", w: 2.6, bend: Math.min(42, 14 + (st.h - st.l) * 5) }); [...s].forEach((c, i) => { const e = i === st.l || i === st.h, inn = st.l != null && i > st.l && i < st.h, f = inn && !seen.has(c); if (inn) seen.add(c); g.box("c" + i, X(i), yc, u - 5, 36, { t: c, size: Math.min(20, u - 7), bold: true, r: 6, c: e ? "g1" : f ? "g2" : inn ? "soft" : "g0", fill: e || f ? "tint" : "pane", on: e }); }); y = yc + 30; if (st.L.length) { chips("p", st.L, (v, i) => (st.nw && i >= st.L.length - st.nw ? "g2!" : "g2"), { size: 15, h: 28 }); } if (st.tot != null) chips("k", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g3", { size: 14, h: 27 }); if (st.ways) chips("w", [[`${st.ways} cách lấy`, `${st.ways} ways`]], () => "red", { size: 14, h: 27 }); }
    if (st.done) ans([out, out.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
