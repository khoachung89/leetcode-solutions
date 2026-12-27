const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2788, Split Strings by Separator. Cut every word at each separator and keep only the pieces that are not empty. Viewers play, pause, step or scrub, switch language, change speed and try random words with a random separator.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["$easy$", "to$$do"], "$"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["one.two", "four.five", "six"], "."] },
    ex1: { name: ["Toàn dấu phân cách", "Only separators"], input: [["|||"], "|"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = ".,|$#@"[r(0, 5)]; return [arr(r(1, 3), () => arr(r(3, 8), () => (r(0, 2) ? "abcdeghiknostu"[r(0, 13)] : s)).join("")), s];
  },
  code: [
    "result = []",
    "for w in words:",
    "    for part in w.split(separator):",
    "        if part:",
    "            result.append(part)",
    "return result",
  ],

  record([A, S]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const all = A.map((w) => w.split(S)), naive = all.flat(), answer = [], empt = naive.filter((p) => !p).length, chk = []; let buf = "";
    for (const ch of A.join(S) + S) { if (ch === S) { if (buf) chk.push(buf); buf = ""; } else buf += ch; }
    const nk = chk.length;
    push(0, [`Cắt mỗi chuỗi tại dấu ${S}`, `Cut each string at every ${S}`], ["Trả về mọi mảnh <b>không rỗng</b>, giữ đúng thứ tự.", "Return every piece that is <b>not empty</b>, in order."], { out: null });
    push(0, nk ? [`Được ${nk} mảnh`, `That gives ${nk} piece${es(nk)}`] : ["Không còn mảnh nào", "No pieces at all"], nk ? ["Dấu phân cách biến mất, chỉ còn các mảnh có chữ.", "The separators vanish; only pieces with letters stay."] : ["Chuỗi chỉ toàn dấu phân cách nên kết quả rỗng.", "There is nothing but separators, so the result is empty."], { out: chk, hi: 1 });
    push(1, ["Lấy hết kết quả của split?", "Keep everything split gives?"], empt ? [`Ra <b>${naive.length}</b> mảnh, ${empt === naive.length ? "tất cả đều" : `trong đó ${empt} mảnh`} <b>rỗng</b>. Mảnh rỗng sinh ra khi có dấu ở đầu, ở cuối chuỗi hoặc hai dấu liền nhau.`, `That is <b>${naive.length}</b> pieces, and ${empt === naive.length ? "all are" : empt === 1 ? "one is" : empt + " are"} <b>empty</b>. Empty pieces come from separators at the start, at the end, or side by side.`] : ["Lần này không có mảnh rỗng. Nhưng dấu ở đầu, ở cuối hay hai dấu liền nhau sẽ sinh ra <b>mảnh rỗng</b>.", "No empty pieces here. But a separator at the start, at the end, or two side by side makes an <b>empty piece</b>."], { out: naive, bad: 1 });
    push(1, ["Cắt xong thì lọc", "Cut, then filter"], ["Vẫn dùng split, nhưng chỉ giữ mảnh <b>có ít nhất một chữ</b>.", "Still use split, but keep a piece only if it <b>has at least one letter</b>."], { out: null });
    A.forEach((w, i) => { const P = all[i]; let at = 0;
      push(2, [`Cắt “${w}”`, `Split “${w}”`], [`Được ${P.length} mảnh, trong đó ${P.filter((p) => !p).length} mảnh rỗng.`, `It gives ${P.length} piece${es(P.length)}, ${P.filter((p) => !p).length} of them empty.`], { w: i, p: -1, out: [...answer], lines: i ? [1, 2] : [0, 1, 2] });
      P.forEach((p, j) => { if (p) answer.push(p); push(2, p ? [`“${p}” có chữ: giữ`, `“${p}” has letters: keep it`] : ["Mảnh rỗng: bỏ", "An empty piece: skip it"], p ? ["Thêm vào cuối kết quả.", "Add it to the end of the result."] : [w === S ? "Hai bên dấu phân cách không có gì." : P.length > 1 && j === 0 ? "Chuỗi mở đầu bằng dấu phân cách." : j === P.length - 1 ? "Chuỗi kết thúc bằng dấu phân cách." : "Hai dấu phân cách đứng liền nhau.", w === S ? "There is nothing on this side of the separator." : j === 0 ? "The string begins with a separator." : j === P.length - 1 ? "The string ends with a separator." : "Two separators stand side by side."], { w: i, p: j, a: at, b: at + p.length, out: [...answer], fresh: !!p, lines: p ? [3, 4] : [3] }); at += p.length + 1; }); });
    if (answer.join(S) !== chk.join(S) || answer.length !== nk) throw new Error("pieces differ");
    end(nk ? [`<b>${nk}</b> mảnh không rỗng.`, `<b>${nk}</b> non-empty piece${es(nk)}.`] : ["Danh sách <b>rỗng</b>.", "An <b>empty</b> list."], ["Đọc mỗi ký tự một lần: <b>O(tổng số ký tự)</b>.", "Each character is read once: <b>O(total characters)</b>."], ["Dùng split thì luôn hỏi: <b>mảnh rỗng</b> có được tính không? Trong Python, split() không tham số tự bỏ mảnh rỗng, nhưng nó cắt theo khoảng trắng.", "With split, always ask whether <b>empty pieces</b> count. Python's split() with no argument drops them, but it cuts on whitespace."], { out: [...answer], hi: 1, lines: [5] });
    return { answer, steps, A, S, all };
  },

  draw(st, g, { A, S, all }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    A.forEach((w, i) => cells("w" + i + "_", [...w], (ch, j) => (ch === S ? "red" + (st.w === i && st.p === undefined ? "!" : "") : st.w === i ? (j >= st.a && j < st.b ? "g1#" : "g0") : st.w === undefined ? "g0" : "g0-"), { idx: false, h: 32, max: 34, size: 18 }));
    y += 4;
    const nm = (p) => (p ? p : "“”");
    if (st.w !== undefined) { note("pl", ["các mảnh của chuỗi này", "pieces of this string"], { size: 13.5 }); chips("p" + st.w + "_", all[st.w].map(nm), (v, j) => (j === st.p ? (all[st.w][j] ? "g1#" : "red!~") : all[st.w][j] ? "g0" : "red~"), { min: 34 }); }
    if (st.out) { note("ol", ["kết quả", "result"], { size: 13.5, bold: true, c: "g2" }); if (st.out.length) chips("o", st.out.map(nm), (v, j) => (!st.out[j] ? "red!~" : st.fresh && j === st.out.length - 1 ? "g2#" : st.hi ? "g2#" : "g2"), { min: 34 }); else note("oe", ["[ ] (chưa có gì)", "[ ] (nothing)"].map((s, k) => (st.hi ? ["[ ] (rỗng)", "[ ] (empty)"][k] : s)), { c: "ink" }); }
    g.text("floor", 0, y, "");
  },
};
