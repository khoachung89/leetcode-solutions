const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3081, Replace Question Marks in String to Minimize Its Value. The value depends only on how often each letter appears, not on the order. So give every question mark the letter used least so far, then sort the chosen letters before filling them in. Viewers play, pause, step or scrub, switch language, change speed and try random short words with question marks.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["c?a?ab?"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a?a?"] },
    ex1: { name: ["Gần hết bảng chữ cái", "Nearly the whole alphabet used"], input: ["abcdefghijklmnopqrstuvwxy??"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(4, 10), () => (r(0, 9) < 4 ? "?" : "abcd"[r(0, 3)])); a[r(0, a.length - 1)] = "?"; return [a.join("")];
  },
  code: [
    ["đếm số lần của mỗi chữ đã có", "count each given letter"],
    ["với mỗi dấu ?:", "for each question mark:"],
    ["    chọn chữ đang có ít lần nhất          (bằng nhau thì lấy chữ nhỏ hơn),     tăng số đếm của nó", "    pick the letter used least          (the smaller one on ties),     raise its count"],
    ["sắp xếp các chữ đã chọn", "sort the picked letters"],
    ["điền chúng vào các dấu ? từ trái sang phải", "put them into the question marks from left to right"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = Array(26).fill(0), sm = n <= 30, L = (i) => String.fromCharCode(97 + i); let q = 0; for (const c of s) if (c === "?") q++; else C[c.charCodeAt(0) - 97]++; const C0 = [...C], P = [], T = []; for (let z = 0; z < q; z++) { let b = 0; for (let i = 1; i < 26; i++) if (C[i] < C[b]) b = i; C[b]++; P.push(L(b)); if (sm) T.push({ b, was: C[b] - 1, C: [...C], P: [...P] }); } const S = [...P].sort(); let p = 0; const answer = [...s].map((c) => (c === "?" ? S[p++] : c)).join(""), small = sm && q <= 8;
    push(0, ["Thay dấu ? để chuỗi có giá trị nhỏ nhất", "Fill in the ? for the smallest value"], ["Mỗi vị trí tốn bằng <b>số lần chữ đó đã xuất hiện trước nó</b>. Hoà nhau thì lấy chuỗi nhỏ nhất.", "Each place costs <b>how often its letter appeared before it</b>. On ties take the smallest word."], {});
    push(0, [`Có ${num(q)} dấu ? được điền`, `${numE(q)} question mark${es(q)} filled in`], q ? ["Các ô xanh lá là chữ vừa điền.", "Green cells are the new letters."] : ["Không có gì để điền.", "Nothing to fill in."], { R: sm ? answer : null });
    push(1, ["Điền luôn từ trái sang?", "Just fill from the left?"], ["Dễ sai: chữ đứng <b>sau</b> dấu ? cũng góp vào giá trị, và thứ tự điền có thể <b>chưa nhỏ nhất</b>.", "Risky: letters <b>after</b> a ? count too, and the order may <b>not be the smallest</b>."], {});
    push(2, ["Thứ tự không làm đổi giá trị", "The order does not change the value"], ["Chữ có f lần góp <b>f × (f − 1) / 2</b>. Thêm một bản nữa tốn đúng <b>f</b>.", "A letter used f times adds <b>f × (f − 1) / 2</b>. One more copy costs exactly <b>f</b>."], { C: C0, lines: [0] });
    if (small) T.forEach((t, z) => push(2, [`Dấu ? thứ ${z + 1}: chọn ${L(t.b)}`, `Question mark ${z + 1}: pick ${L(t.b)}`], [`Chữ ít dùng nhất, đang có <b>${t.was}</b> lần, nên tốn ${t.was}.`, `The least used, <b>${t.was}</b> so far, so it costs ${t.was}.`], { C: t.C, b: t.b, P: t.P, lines: [1, 2] })); else push(2, ["Mỗi dấu ? lấy chữ ít dùng nhất", "Each ? takes the least used letter"], ["Tối đa 26 phép so mỗi lần.", "At most 26 comparisons each."], sm ? { C: [...C], lines: [1, 2] } : { lines: [1, 2] });
    push(2, ["Sắp xếp rồi mới điền", "Sort, then fill in"], ["Giá trị không đổi, nên đặt chữ <b>nhỏ hơn trước</b> để chuỗi nhỏ nhất.", "The value stays the same, so put <b>smaller letters first</b> for the smallest word."], { C: sm ? [...C] : null, P: small ? S : null, R: sm ? answer : null, so: true, lines: [3, 4] });
    end(sm && n <= 12 ? [`Kết quả là <b>${answer}</b>.`, `The result is <b>${answer}</b>.`] : ["Đó là chuỗi có giá trị nhỏ nhất.", "That word has the smallest value."], ["26 phép so cho mỗi dấu ?: <b>O(26 · n)</b>.", "26 comparisons per question mark: <b>O(26 · n)</b>."], ["Tách hai việc: <b>chọn chữ nào</b> trước, <b>đặt ở đâu</b> sau.", "Split the job: first <b>which letters</b>, then <b>where they go</b>."], { R: sm ? answer : null, lines: [4] });
    return { answer, steps, s, n, sm, shown: sm && n <= 12 ? answer : "✓" };
  },

  draw(st, g, { s, n, sm, shown }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const w = n > 12 ? 9 : n, rows = []; for (let a = 0; a < n; a += w) rows.push(Array.from({ length: w }, (_, i) => (a + i < n ? (st.R || s)[a + i] : null))); table("s", rows, (c, i, j) => (s[i * w + j] === "?" ? (st.R ? "g2!" : "g1~") : "g0"), { max: 40, h: n > 12 ? 28 : 36 }); if (st.C) { y += 2; note("cn", ["số lần dùng mỗi chữ:", "how often each letter is used:"], { size: 13 }); const u = Math.min(30, (W - 4) / 13); for (let q = 0; q < 26; q++) { const X = W / 2 + ((q % 13) - 6) * u, Y = y + 22 + (q > 12 ? 46 : 0); g.text("l" + q, X, Y - 16, String.fromCharCode(97 + q), { size: 12.5, c: q === st.b ? "g1" : "soft", bold: q === st.b }); g.box("c" + q, X, Y + 2, u - 3, 23, { t: st.C[q], size: 13, bold: true, r: 4, ...look(q === st.b ? "g1!" : st.C[q] ? "g0" : "-") }); } y += 88; } if (st.P && st.P.length) { note("pn", st.so ? ["đã chọn, sau khi sắp xếp:", "picked, after sorting:"] : ["đã chọn:", "picked:"], { size: 13 }); chips("p", st.P, (_, i) => (st.so ? "g2!" : i === st.P.length - 1 ? "g1!" : "g1"), { size: 15, min: 30 }); } }
    if (st.done) ans([shown, shown]);
    g.text("floor", 0, y, "");
  },
};
