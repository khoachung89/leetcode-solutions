const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 784, Letter Case Permutation. Build the strings one character at a time. A digit makes every beginning longer in one way, a letter in two ways, so the list doubles at each letter. Viewers play, pause, step or scrub, switch language, change speed and try random short strings of letters and digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["a1Bc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["a1b2"] },
    ex1: { name: ["Toàn chữ số", "Digits only"], input: ["12345"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(1, 5); let k = 0; return [arr(n, () => { if (k < 3 && r(0, 1)) { k++; return "abcXYZ"[r(0, 5)]; } return "0123456789"[r(0, 9)]; }).join("")];
  },
  code: [
    ["kết quả = [chuỗi rỗng]", "results = [empty string]"],
    ["với mỗi ký tự c của s:", "for each character c of s:"],
    ["    c là chữ số:     nối c vào mọi chuỗi đang có", "    c is a digit:     add c to every string so far"],
    ["    c là chữ cái:     mỗi chuỗi tách làm hai, thêm chữ thường và chữ hoa", "    c is a letter:     each string splits in two, small and capital"],
    ["trả về kết quả", "return results"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let R = [""]; const V = [[""]], isL = (c) => /[a-z]/i.test(c); [...s].forEach((c) => { R = isL(c) ? R.flatMap((p) => [p + c.toLowerCase(), p + c.toUpperCase()]) : R.map((p) => p + c); V.push(R); }); const answer = R, L = [...s].filter(isL).length, k = R.length, sm = k <= 8 && s.length <= 6;
    push(0, ["Chữ nào hoa, chữ nào thường?", "Which letters are capitals?"], [`Mỗi <b>chữ cái</b> trong "<b>${s}</b>" được viết hoa hay thường tùy ý, chữ số giữ nguyên. Liệt kê mọi chuỗi có thể.`, `Each <b>letter</b> of "<b>${s}</b>" may be small or capital, digits stay. List every possible string.`], { d: 0 });
    push(0, [`Có ${num(k)} chuỗi`, `There ${k === 1 ? "is" : "are"} ${numE(k)}`], [L ? `${L} chữ cái, mỗi chữ 2 lựa chọn: ${L > 1 ? `2<sup>${L}</sup> = ` : ""}<b>${num(k)}</b>.` : "Không có chữ cái nào nên chỉ có chính nó.", L ? `${L} letter${es(L)} with 2 choices each: ${L > 1 ? `2<sup>${L}</sup> = ` : ""}<b>${numE(k)}</b>.` : "There are no letters, so only the string itself."], { d: 0, all: 1 });
    push(1, ["Viết thường hết rồi viết hoa hết?", "All small, then all capital?"], L > 1 ? [`Chỉ được <b>2</b> trên ${num(k)}, thiếu các kiểu <b>xen kẽ</b>. Mỗi chữ cái phải được chọn <b>độc lập</b> với chữ khác.`, `That gives just <b>2</b> of ${numE(k)} and misses the <b>mixed</b> ones. Every letter chooses <b>on its own</b>.`] : ["Từ hai chữ cái trở lên là thiếu các kiểu <b>xen kẽ</b>. Mỗi chữ cái phải được chọn <b>độc lập</b> với chữ khác.", "With two or more letters this misses the <b>mixed</b> ones. Every letter chooses <b>on its own</b>."], { d: 0, tw: L > 1 ? 1 : 0 });
    push(2, ["Dài thêm từng ký tự một", "Grow by one character at a time"], ["Giữ danh sách mọi phần đầu đã có. Gặp <b>chữ số</b>: nối vào, vẫn chừng ấy chuỗi. Gặp <b>chữ cái</b>: mỗi chuỗi <b>tách làm hai</b>.", "Keep the list of all beginnings so far. At a <b>digit</b> add it, and the number stays. At a <b>letter</b> each string <b>splits in two</b>."], { d: 0, lines: [0] });
    [...s].forEach((c, i) => push(2, isL(c) ? [`"${c}" là chữ cái: ${num(V[i].length)} thành ${num(V[i + 1].length)}`, `"${c}" is a letter: ${numE(V[i].length)} become${V[i].length === 1 ? "s" : ""} ${numE(V[i + 1].length)}`] : [`"${c}" là chữ số: vẫn ${num(V[i].length)}`, `"${c}" is a digit: still ${numE(V[i].length)}`], V[i + 1].length <= 4 ? [`Đang có: ${V[i + 1].join(", ")}.`, `So far: ${V[i + 1].join(", ")}.`] : [`Mỗi nhánh rẽ ${isL(c) ? "hai" : "một"}.`, `Every branch goes on in ${isL(c) ? "two ways" : "one way"}.`], { d: i + 1, lines: isL(c) ? [1, 3] : [1, 2] }));
    end([`Có <b>${num(k)}</b> chuỗi.`, `<b>${numE(k)}</b> string${es(k)}.`], ["2<sup>L</sup> chuỗi với L chữ cái, mỗi chuỗi dài n: <b>O(2<sup>L</sup> · n)</b>, đúng cỡ của kết quả.", "2<sup>L</sup> strings for L letters, each of length n: <b>O(2<sup>L</sup> · n)</b>, the size of the output."], ["Các lựa chọn <b>độc lập</b> thì thêm từng lựa chọn một, danh sách tự <b>nhân lên</b>.", "With <b>independent</b> choices add them one by one, and the list <b>multiplies</b>."], { d: s.length, all: 1 });
    return { answer, steps, s, V: sm ? V : [], k, sm, answer };
  },

  draw(st, g, { s, V, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    cells("s", [...s], (v, i) => (i === st.d - 1 && !st.done ? "g1!" : i < st.d && !st.done ? "soft-" : /[a-z]/i.test(v) ? "g0" : ""), { idx: false, max: 36, h: 32, size: 17 }); if (!sm) note("bb", [`(${k} chuỗi, quá nhiều để vẽ)`, `(${k} strings, too many to draw)`]); else { const n = s.length, dy = 46, t0 = y + 14, u = Math.min(74, (W - 12) / k), wx = (d, i) => { const m = k / V[d].length; return W / 2 + ((i + 0.5) * m - k / 2) * u; }; for (let d = 0; d <= n; d++) { const on = d <= st.d || st.all; V[d].forEach((p, i) => { if (!on) return; const x = wx(d, i), cy = t0 + d * dy, m = d ? V[d].length / V[d - 1].length : 1, sel = st.d === d && d > 0 && !st.done, ch = p.slice(-1); if (d) g.line("e" + d + "_" + i, wx(d - 1, Math.floor(i / m)), cy - dy + 13, x, cy - 13, { c: sel ? "g1" : "soft", w: sel ? 3 : 1.8, layer: 0 }); if (d) g.box("n" + d + "_" + i, x, cy, 27, 27, { t: ch, size: 15, bold: true, r: 13.5, c: m === 1 ? "soft" : /[a-z]/.test(ch) ? "g0" : "g3", fill: "tint", on: sel, layer: 1 }); else g.box("n0_0", x, cy, 14, 14, { r: 7, c: "ink", fill: "solid", layer: 1 }); }); } y = t0 + n * dy + 24; const tw = [s.toLowerCase(), s.toUpperCase()]; if (st.all) chips("r", answer, () => "g2", { size: 13.5, h: 25 }); else if (st.tw) chips("r", tw, () => "red", { size: 13.5, h: 25 }); else if (st.d && st.d < n) note("ct", [`${V[st.d].length} chuỗi`, `${V[st.d].length} string${V[st.d].length === 1 ? "" : "s"}`], { size: 14, bold: true }); else if (st.d === n) chips("r", answer, () => "g2", { size: 13.5, h: 25 }); }
    if (st.done) ans([`${k} chuỗi`, `${k} string${k === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
