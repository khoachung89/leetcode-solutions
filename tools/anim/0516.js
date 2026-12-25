const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 516, Longest Palindromic Subsequence. Look at the two ends of a piece. Equal ends wrap around the best answer inside and add two, different ends mean that one of them is useless. Every piece is answered from shorter ones. Viewers play, pause, step or scrub, switch language, change speed and try random strings of three to eight letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abdbca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["bbbab"] },
    ex1: { name: ["Không chữ nào lặp", "No repeated letter"], input: ["abcde"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 8), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["dài[i][i] = 1;     đoạn rỗng: 0", "len[i][i] = 1;     empty piece: 0"],
    ["với i từ cuối về đầu, j từ i + 1 tới cuối:", "for i from the end back, j from i + 1 on:"],
    ["    s[i] = s[j]:     dài[i][j] = dài[i + 1][j − 1] + 2", "    s[i] = s[j]:     len[i][j] = len[i + 1][j − 1] + 2"],
    ["    khác nhau:     max(dài[i + 1][j], dài[i][j − 1])", "    different:     max(len[i + 1][j], len[i][j − 1])"],
    ["trả về dài[0][n − 1]", "return len[0][n − 1]"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, D = Array.from({ length: n + 1 }, () => Array(n).fill(0)); for (let i = n - 1; i >= 0; i--) { D[i][i] = 1; for (let j = i + 1; j < n; j++) D[i][j] = s[i] === s[j] ? (j > i + 1 ? D[i + 1][j - 1] : 0) + 2 : Math.max(D[i + 1][j], D[i][j - 1]); } const answer = D[0][n - 1], pk = []; { let i = 0, j = n - 1; while (i <= j) { if (i === j) { pk.push(i); break; } if (s[i] === s[j]) { pk.push(i, j); i++; j--; } else if (D[i + 1][j] >= D[i][j - 1]) i++; else j--; } } pk.sort((a, b) => a - b); const sub = pk.map((q) => s[q]).join(""), sm = n <= 10;
    push(0, ["Xóa bớt chữ để đọc xuôi ngược như nhau", "Delete letters until it reads both ways"], [`Từ <b>${s}</b>, xóa vài chữ, giữ thứ tự, sao cho phần còn lại <b>đối xứng</b> và dài nhất.`, `From <b>${s}</b> delete some letters, keep the order, so that the rest is a <b>palindrome</b>, as long as possible.`], { v: 0 });
    push(0, [`Dài nhất là ${answer}`, `The longest has length ${answer}`], [`Ví dụ giữ lại <b>${sub}</b>.`, `For example keep <b>${sub}</b>.`], { v: 0, pk });
    push(1, ["Thử mọi cách xóa?", "Try every way to delete?"], [`${n} chữ có <b>${num(2 ** n)}</b> cách; 1.000 chữ thì không đếm nổi. Cũng không phải là đoạn liền nhau, nên không mở rộng từ giữa ra được.`, `${n} letter${es(n)} give <b>${numE(2 ** n)}</b> ways; 1,000 letters are beyond counting. And the letters need not be adjacent, so growing from a centre fails.`], { v: 0 });
    push(2, ["Nhìn hai chữ ở hai đầu", "Look at the two end letters"], ["<b>Giống nhau</b>: bọc lấy đáp án phần bên trong, <b>thêm 2</b>. <b>Khác nhau</b>: ít nhất một đầu bị bỏ, lấy bên tốt hơn. Đoạn một chữ dài 1.", "<b>Equal</b>: they wrap the answer of the inside and <b>add 2</b>. <b>Different</b>: at least one end is dropped, so take the better side. One letter alone has length 1."], { v: 1, i: n, lines: [0] });
    if (sm) for (let i = n - 2; i >= 0; i--) { const e = Array.from({ length: n - i - 1 }, (_, q) => i + 1 + q).filter((j) => s[i] === s[j]).pop(), j = e ?? n - 1, eq = e !== undefined, ins = j > i + 1 ? D[i + 1][j - 1] : 0; push(2, [`Hàng ${i}: đoạn bắt đầu ở chữ ${s[i]}`, `Row ${i}: pieces starting at ${s[i]}`], eq ? [`Đoạn ${i} tới ${j}: hai đầu đều là ${s[i]}. Bên trong được ${ins}, thêm 2 là <b>${D[i][j]}</b>.`, `Piece ${i} to ${j}: both ends are ${s[i]}. Inside gives ${ins}, plus 2 makes <b>${D[i][j]}</b>.`] : [`Đoạn ${i} tới ${j}: ${s[i]} khác ${s[j]}. Bỏ trái được ${D[i + 1][j]}, bỏ phải được ${D[i][j - 1]}: lấy <b>${D[i][j]}</b>.`, `Piece ${i} to ${j}: ${s[i]} and ${s[j]} differ. Drop left: ${D[i + 1][j]}, drop right: ${D[i][j - 1]}. Take <b>${D[i][j]}</b>.`], { v: 1, i, j, eq, lines: [1, eq ? 2 : 3] }); } else push(2, ["Điền từ hàng dưới lên", "Fill from the bottom row up"], [`${num(n)} hàng.`, `${numE(n)} rows.`], { v: 1, i: 0, lines: [1, 2, 3] });
    push(2, ["Ô góc trên phải là cả chuỗi", "The top right cell is the whole string"], [`Đáp án: <b>${answer}</b>.`, `The answer: <b>${answer}</b>.`], { v: 1, i: 0, fin: 1, lines: [4] });
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Mỗi cặp hai đầu tính một lần: <b>O(n²)</b>. Chỉ cần nhớ hàng ngay dưới.", "Each pair of ends once: <b>O(n²)</b>. Only the row below must be kept."], ["Đối xứng thì nghĩ tới <b>hai đầu</b>: quy hoạch động theo <b>đoạn</b>, từ ngắn tới dài.", "For palindromes think of <b>the two ends</b>: dynamic programming over <b>pieces</b>, short to long."], { v: 1, i: 0, fin: 1, pk });
    return { answer, steps, s, n, D: sm ? D.slice(0, n) : [], sm, answer };
  },

  draw(st, g, { s, n, D, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const pk = st.pk || [], inn = (q) => st.j != null && q >= st.i && q <= st.j; cells("s", [...s], (v, q) => (pk.includes(q) ? "g2#" : st.j != null ? (q === st.i || q === st.j ? (st.eq ? "g2!" : "g1!") : inn(q) ? "g0" : "-") : st.pk ? "-" : "g0"), { max: 36, h: 32, size: 16, idx: false }); y += 8; const show = !!st.v; const rows = D.map((q, i) => q.map((v, j) => (!show || j < i ? "" : i === j || i >= st.i ? String(v) : ""))); table("t", rows, (v, i, j) => { if (j < i) return "line-"; if (st.fin && i === 0 && j === n - 1) return "g2#"; if (st.j != null) { if (i === st.i && j === st.j) return (st.eq ? "g2" : "g1") + "#"; if (st.eq && i === st.i + 1 && j === st.j - 1 && j >= i) return "g0!"; if (!st.eq && ((i === st.i + 1 && j === st.j) || (i === st.i && j === st.j - 1))) return "g0!"; } return v === "" ? "line" : i === st.i ? "g0" : ""; }, { top: [...s].map((c, i) => c), side: [...s].map((c, i) => i + " " + c), sw: 24, max: 38, h: 29, size: 14.5 }); note("lg", ["hàng: chữ đầu, cột: chữ cuối", "row: first letter, column: last letter"], { size: 13, c: "soft" }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
