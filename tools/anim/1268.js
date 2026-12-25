const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1268, Search Suggestions System. In a sorted list, all words with the same prefix stand together. The block starts at the first word not smaller than the prefix, and the first three words of the block are the suggestions. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["mouse", "mobile", "moth", "milk", "mousepad", "money", "monitor"], "mousy"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["mobile", "mouse", "moneypot", "monitor", "mousepad"], "mouse"] },
    ex1: { name: ["Không có gì khớp", "Nothing matches"], input: [["apple", "ant"], "b"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = () => Array.from({ length: r(1, 4) }, () => "ab"[r(0, 1)]).join(""), a = [...new Set(arr(r(1, 7), w))]; return [a, Array.from({ length: r(1, 5) }, () => "ab"[r(0, 1)]).join("")];
  },
  code: [
    ["sắp xếp các sản phẩm theo từ điển", "sort the products in dictionary order"],
    ["đầu = 0,     đã gõ = \"\"", "start = 0,     typed = \"\""],
    ["với từng chữ của từ khoá:     thêm chữ vào \"đã gõ\"", "for each letter of the search word:     add it to typed"],
    ["    đầu = tìm nhị phân từ đầu tiên ≥ đã gõ          (từ vị trí cũ trở đi)", "    start = binary search for the first word ≥ typed          (from the old position on)"],
    ["    xem 3 từ kể từ đầu,     giữ những từ bắt đầu bằng \"đã gõ\"", "    look at 3 words from start,     keep those beginning with typed"],
  ],

  record([P, w]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const S = [...P].sort((a, b) => (a < b ? -1 : a > b ? 1 : 0)), n = S.length, answer = [], T = []; let s = 0, p = ""; for (const ch of w) { p += ch; let lo = s, hi = n; while (lo < hi) { const m = (lo + hi) >> 1; if (S[m] < p) lo = m + 1; else hi = m; } s = lo; const gp = S.slice(s, s + 3).filter((x) => x.startsWith(p)), all = S.filter((x) => x.startsWith(p)).length; answer.push(gp); if (T.length < 12) T.push({ p, s, gp, all }); } const L = Math.max(...S.map((x) => x.length)), sm = n <= 9 && L <= 9 && w.length <= 9 && T.length === w.length, last = T[T.length - 1];
    push(0, ["Gợi ý sau mỗi chữ vừa gõ", "Suggestions after every typed letter"], ["Tối đa <b>3 sản phẩm</b> bắt đầu bằng phần đã gõ, chọn những tên <b>nhỏ nhất theo từ điển</b>.", "At most <b>3 products</b> beginning with what was typed, the <b>first ones in dictionary order</b>."], { v: 0, t: 0 });
    push(0, sm ? [`Gõ "${T[0].p}" đã có ${T[0].gp.length} gợi ý`, `Typing "${T[0].p}" gives ${T[0].gp.length}`] : [`${num(w.length)} danh sách gợi ý`, `${numE(w.length)} suggestion list${es(w.length)}`], sm && T[0].gp.length ? [`${T[0].gp.join(", ")}. Mỗi chữ có một danh sách riêng.`, `${T[0].gp.join(", ")}. Every letter gets its own list.`] : ["Mỗi chữ có một danh sách riêng, có thể rỗng.", "Every letter gets its own list, maybe an empty one."], { v: 0, t: 0 });
    push(1, ["Mỗi lần gõ lại lọc và sắp xếp cả danh sách?", "Filter and sort everything at each letter?"], ["Tới 1.000 chữ × 1.000 sản phẩm, mà lần nào cũng làm lại việc cũ.", "Up to 1,000 letters × 1,000 products, redoing the same work each time."], { v: 0, t: 0 });
    push(2, ["Sắp xếp một lần", "Sort once"], ["Các từ <b>chung phần đầu đứng liền nhau</b>. Ba từ đầu của khối chính là ba gợi ý.", "Words with a <b>common beginning stand together</b>. The first three of the block are the suggestions."], { v: 1, t: 0, lines: [0, 1] });
    if (sm) T.forEach((t, i) => push(2, t.gp.length ? [`"${t.p}": khối có ${t.all} từ`, `"${t.p}": a block of ${t.all}`] : [`"${t.p}": không còn từ nào`, `"${t.p}": no word left`], t.gp.length ? [`Bắt đầu ở <b>${S[t.s]}</b>. Gợi ý: ${t.gp.join(", ")}.`, `It starts at <b>${S[t.s]}</b>. Suggest ${t.gp.join(", ")}.`] : [t.s < n ? `Từ đầu tiên ≥ "${t.p}" là ${S[t.s]}, không khớp. Danh sách rỗng.` : `Mọi từ đều nhỏ hơn "${t.p}". Danh sách rỗng.`, t.s < n ? `The first word ≥ "${t.p}" is ${S[t.s]}, which does not match. Empty list.` : `Every word is smaller than "${t.p}". Empty list.`], { v: 1, t: i + 1, s: t.s, all: t.all, lines: [2, 3, 4] })); else push(2, ["Mỗi chữ một lần tìm nhị phân", "One binary search per letter"], ["Rồi xem 3 từ kế tiếp.", "Then look at 3 words."], { v: 1, t: 0, lines: [2, 3, 4] });
    end(sm ? [T.map((t) => `"${t.p}": ${t.gp.length}`).join(", ") + " gợi ý.", T.map((t) => `"${t.p}": ${t.gp.length}`).join(", ") + " suggestions."] : [`${num(w.length)} danh sách.`, `${numE(w.length)} list${es(w.length)}.`], ["Sắp xếp một lần <b>O(n log n)</b>, mỗi chữ một lần tìm nhị phân <b>O(log n)</b> (phép so sánh chuỗi).", "One sort <b>O(n log n)</b>, one binary search <b>O(log n)</b> per letter (string comparisons)."], ["Tìm theo <b>phần đầu của từ</b>? Danh sách đã sắp xếp gom sẵn chúng thành một khối.", "Searching by <b>prefix</b>? A sorted list already keeps them in one block."], { v: 1, t: sm ? T.length : 0, s: sm ? last.s : 0, all: sm ? last.all : 0, lines: [] });
    return { answer, steps, P: sm ? P : [], S: sm ? S : [], w: sm ? w : "", L, sm, out: num(answer.length), outE: numE(answer.length), answer };
  },

  draw(st, g, { P, S, w, L, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(the list is too long to draw)"]); else { const uw = Math.min(30, (W - 70) / w.length), xw = W / 2 - (w.length * uw) / 2 + 24, y0 = y + 16; g.text("ty", xw - 8, y0, ["đã gõ", "typed"], { size: 13, c: "soft", a: "end" }); [...w].forEach((c, i) => g.box("w" + i, xw + (i + 0.5) * uw, y0, uw - 4, 28, { t: i < st.t ? c : "", size: 16, bold: true, r: 6, c: i < st.t ? "g3" : "line", fill: i < st.t ? "tint" : "pane", dash: i >= st.t, on: i === st.t - 1 && !st.done })); const u = Math.min(26, (W - 50) / L), h = 30, y1 = y0 + 26, x0 = W / 2 - (L * u) / 2 + 12; P.forEach((s, k) => { const row = st.v ? S.indexOf(s) : k, cy = y1 + (row + 0.5) * h, inB = st.t && row >= st.s && row < st.s + st.all, top = inB && row < st.s + 3; if (top) g.text("n" + k, x0 - 14, cy, String(row - st.s + 1), { size: 14, bold: true, c: "g2" }); [...s].forEach((c, i) => g.box("l" + k + "_" + i, x0 + (i + 0.5) * u, cy, u - 3, 25, { t: c, size: 14.5, bold: top || (inB && i < st.t), r: 5, c: inB && i < st.t ? "g3" : top ? "g2" : st.t && !inB ? "line" : "g0", fill: top || (inB && i < st.t) ? "tint" : "pane", dim: !!st.t && !inB })); }); y = y1 + P.length * h + 8; }
    if (st.done) ans([`${out} danh sách`, `${outE} list${answer.length === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
