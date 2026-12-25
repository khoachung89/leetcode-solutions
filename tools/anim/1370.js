const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1370, Increasing Decreasing String. Sweep the letter counts up and then down, taking one of each letter left. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a counting bucket sweep visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["aaabbbccd"] },
    leet: { name: ["Từ có nghĩa", "A real word"], input: ["leetcode"] },
    once: { name: ["Mỗi chữ một lần", "Each letter once"], input: ["zyxa"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 6 + f(5) }, () => "abcde"[Math.min(f(5), f(5))]).join("")]; },
  code: [
    "count = how often each letter occurs",
    "while len(out) < len(s):",
    "    for c in 'a'..'z':",
    "        if count[c]: take one c",
    "    for c in 'z'..'a':",
    "        if count[c]: take one c",
    "return out",
  ],

  record([s]) {
    const n = s.length, steps = [], U = [...new Set(s)].sort(), left = U.map((c) => [...s].filter((x) => x === c).length), first = [...left], out = [];
    // Reference answer: follow the rules literally on a sorted list.
    let box = [...s].sort(), plain = "";
    while (box.length) for (const up of [true, false]) { let last = ""; const src = up ? [...box] : [...box].reverse(); for (const c of src) if (c !== last && (last === "" || (up ? c > last : c < last))) { plain += c; box.splice(box.indexOf(c), 1); last = c; } }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, left: [...left], out: out.map((o) => ({ ...o })), ...extra });

    push(0, ["Lên rồi xuống, lặp lại", "Up, then down, again and again"], ["Lấy chữ <b>từ nhỏ tới lớn</b>, mỗi loại một chữ. Rồi <b>từ lớn về nhỏ</b>, mỗi loại một chữ. Lặp tới khi hết.", "Take letters <b>from small to large</b>, one of each. Then <b>from large to small</b>, one of each. Repeat until none are left."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${plain}</b>`, `<b>${plain}</b>`]);
    push(1, ["Tìm chữ nhỏ nhất tiếp theo mỗi lần?", "Search for the next smallest every time?"], ["Dò lại cả chuỗi cho mỗi chữ: <b>O(n²)</b>.", "That rescans the string for each letter: <b>O(n²)</b>."]);
    push(1, ["Chỉ cần đếm", "Counting is enough"], ["Các chữ giống nhau thì như nhau. Xếp thành <b>các cột</b> theo thứ tự a…z, mỗi lượt quét lấy <b>một ô ở mỗi cột còn chữ</b>.", "Equal letters are interchangeable. Stack them in <b>columns</b> a…z; every sweep takes <b>one from each column</b> that still has some."]);

    push(2, ["Đếm từng chữ", "Count each letter"], [U.map((c, i) => `${c} × ${first[i]}`).join(", ") + ".", U.map((c, i) => `${c} × ${first[i]}`).join(", ") + "."], { lines: [0] });
    for (let up = true, r = 0; out.length < n; up = !up, r++) { const ids = U.map((_, i) => i).filter((i) => left[i]), seq = up ? ids : ids.reverse(); seq.forEach((i) => { left[i]--; out.push({ i, k: left[i], r }); }); const got = seq.map((i) => U[i]).join(""); push(2, up ? [`Quét lên: ${got}`, `Sweep up: ${got}`] : [`Quét xuống: ${got}`, `Sweep down: ${got}`], out.length < n ? [`Còn ${n - out.length} chữ.`, `${n - out.length} letter${n - out.length === 1 ? "" : "s"} left.`] : ["Đã lấy hết.", "All letters are taken."], { r, up, lines: up ? [1, 2, 3] : [4, 5] }); }
    const answer = out.map((o) => U[o.i]).join("");
    if (answer !== plain) throw new Error("recorded run differs from following the rules");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lượt quét xem 26 ô đếm: thời gian <b>O(26 · n)</b>, tức là O(n). Bộ nhớ ngoài kết quả <b>O(1)</b>.", "Each sweep reads 26 counters: <b>O(26 · n)</b>, that is O(n). Memory beyond the result is <b>O(1)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>thứ tự gốc không quan trọng</b>, thay chuỗi bằng bảng đếm rồi quét bảng đó.", "When <b>the original order does not matter</b>, replace the string by a table of counts and sweep it."]);
    return { s, U, first, answer, steps };
  },

  draw(st, g, { s, U, first }) {
    const { W } = g, n = s.length, m = U.length, top = Math.max(...first), h = Math.min(36, 150 / top), p = Math.min(62, (W - 20) / Math.max(m, 4)), base = 34 + top * h, X = (i) => W / 2 + (i - (m - 1) / 2) * p, C = ["g0", "g1", "g3", "g4", "g2"], q = Math.min(44, (W - 12) / Math.max(n, 6)), y2 = base + 66, w = Math.min(44, p - 10);
    U.forEach((c, i) => { for (let k = 0; k < st.left[i]; k++) g.box(`t${i}_${k}`, X(i), base - (k + .5) * h, w, h - 4, { t: c, size: Math.min(20, h * .58), r: 6, c: C[i % 5], fill: "tint" }); });
    g.line("fl", X(0) - p / 2, base + 2, X(m - 1) + p / 2, base + 2, { c: "line", w: 2 });
    if (st.up !== undefined && m > 1) g.line("sw", X(st.up ? 0 : m - 1), base + 16, X(st.up ? m - 1 : 0), base + 16, { arrow: true, c: "g2", w: 4 });
    st.out.forEach((o, j) => g.box(`t${o.i}_${o.k}`, W / 2 + (j - (n - 1) / 2) * q, y2, q - 5, q - 5, { t: U[o.i], size: q * .5, r: 6, c: C[o.i % 5], fill: st.r === o.r ? "tint" : "pane", on: st.r === o.r }));
    g.text("floor", 0, y2 + q / 2 + 10, "");
  },
};
