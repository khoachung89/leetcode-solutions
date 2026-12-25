const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3084, Count Substrings Starting and Ending with Given Character. What lies between the two ends does not matter. Each occurrence of the letter can be the end for itself and every earlier occurrence, so the counts 1, 2, 3 up to m simply add up. Viewers play, pause, step or scrub, switch language, change speed and try random short words and one chosen letter.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcadaba", "a"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abada", "a"] },
    ex1: { name: ["Chữ đó không có mặt", "The letter is not there"], input: ["abc", "d"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 10), () => "aabc"[r(0, 3)]).join(""), "ab"[r(0, 1)]];
  },
  code: [
    ["m = số lần chữ c xuất hiện trong s", "m = how often c appears in s"],
    ["chọn chỗ đầu và chỗ cuối trong m vị trí          (được trùng nhau)", "choose a start and an end among the m places          (they may coincide)"],
    ["trả về m × (m + 1) / 2", "return m × (m + 1) / 2"],
  ],

  record([s, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, P = []; for (let i = 0; i < n; i++) if (s[i] === c) P.push(i); const m = P.length, sm = n <= 12, answer = (m * (m + 1)) / 2;
    push(0, [`Chuỗi con bắt đầu và kết thúc bằng ${c}`, `Substrings that start and end with ${c}`], ["Chỉ cần chữ <b>đầu</b> và chữ <b>cuối</b> đúng, ở giữa là gì cũng được. Đếm có bao nhiêu.", "Only the <b>first</b> and <b>last</b> letter matter, anything may lie between. Count them."], {});
    push(0, [`Có ${num(answer)} chuỗi con`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Chữ ${c} xuất hiện ${num(m)} lần.`, `The letter ${c} appears ${numE(m)} time${es(m)}.`], { mk: true });
    push(1, ["Xét mọi cặp đầu cuối?", "Check every start and end?"], ["Với 100.000 chữ là <b>5 tỉ</b> cặp.", "With 100,000 letters that is <b>5 billion</b> pairs."], {});
    push(2, [`Chỉ nhìn các vị trí của ${c}`, `Look only at the places of ${c}`], ["Lần lượt cho từng vị trí làm <b>chỗ kết thúc</b>, đếm xem có mấy chỗ bắt đầu.", "Let each place in turn be <b>the end</b> and count the possible starts."], { mk: true, t: 0, lines: [0] });
    if (sm) P.forEach((p, z) => push(2, [`Kết thúc ở vị trí ${p}: thêm ${z + 1}`, `Ending at place ${p}: ${z + 1} more`], z ? [`Bắt đầu ở <b>chính nó</b> hoặc một trong ${z} chữ ${c} trước đó.`, `Start at <b>itself</b> or at one of the ${z} earlier.`] : ["Chỉ bắt đầu được ở <b>chính nó</b>.", "The only start is <b>itself</b>."], { mk: true, z, t: ((z + 1) * (z + 2)) / 2, lines: [1] })); else push(2, ["Lần thứ j góp đúng j chuỗi con", "Occurrence j adds exactly j"], ["Cộng 1 + 2 + … + m.", "Add 1 + 2 + … + m."], { lines: [1] });
    push(2, [`1 + 2 + … + ${num(m)} = ${num(answer)}`.replace(/^1 \+ 2 \+ … \+ (0|1|2) /, (_, q) => (q === "2" ? "1 + 2 " : q + " ")), `1 + 2 + … + ${numE(m)} = ${numE(answer)}`.replace(/^1 \+ 2 \+ … \+ (0|1|2) /, (_, q) => (q === "2" ? "1 + 2 " : q + " "))], [`Có công thức: <b>${num(m)} × ${num(m + 1)} / 2</b>. Chỉ cần đếm m.`, `There is a formula: <b>${numE(m)} × ${numE(m + 1)} / 2</b>. Just count m.`], { mk: true, t: answer, lines: [2] });
    end([`Có <b>${num(answer)}</b> chuỗi con.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> substring${es(answer)}.`], ["Đếm một chữ trong một lượt: <b>O(n)</b>.", "Count one letter in one pass: <b>O(n)</b>."], ["Trước khi lập trình, hãy hỏi: <b>cái gì thật sự xác định</b> một chuỗi con?", "Before coding, ask: <b>what really determines</b> a substring here?"], { mk: true, lines: [2] });
    return { answer, steps, s, c, n, sm, P: sm ? P : [], out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, c, n, sm, P, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { const p = st.z != null ? P[st.z] : -1; y += 58; const X = cells("s", [...s], (v, i) => (!st.mk ? "" : v !== c ? "-" : p < 0 ? "g0" : i === p ? "g1!" : i < p ? "g0!" : "g0-"), { max: 42, h: 36 }); if (p >= 0) for (let q = 0; q < st.z; q++) g.line("a" + q, X.X(P[q]), X.y - 20, X.X(p) - 2, X.y - 20, { c: "g0", w: 2.2, arrow: true, bend: 12 + Math.min(34, 5 * (p - P[q])), layer: 2 }); if (st.z != null) { note("n", ["các chuỗi con kết thúc ở đây:", "substrings that end here:"], { size: 13 }); chips("w", P.slice(0, st.z + 1).reverse().map((q) => s.slice(q, p + 1)), () => "g2", { size: 13, h: 24 }); } if (st.t != null) chips("t", [[`tổng: ${st.t}`, `total: ${st.t}`]], () => "g4"); }
    if (st.done) ans([`${out} chuỗi con`, `${outE} substrings`]);
    g.text("floor", 0, y, "");
  },
};
