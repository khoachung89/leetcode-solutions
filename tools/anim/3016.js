const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3016, Minimum Number of Pushes to Type Word II. Eight keys give eight seats that cost one push, eight that cost two, and so on. Only how often a letter appears matters, so the most frequent letters take the cheapest seats. Viewers play, pause, step or scrub, switch language, change speed and try random short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcdefghijkjkjkkbb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabbccddeeffgghhiiiiii"] },
    ex1: { name: ["Đủ chỗ hàng đầu", "All fit in the first row"], input: ["xyzxyzxyzxyz"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(9, 26), () => "abcdefghijkl"[r(0, 11)]).join("")];
  },
  code: [
    ["đếm mỗi chữ,     xếp số lần giảm dần", "count each letter,     sort the counts from high to low"],
    ["với chữ thứ i          (đếm từ 0):", "for the i-th letter          (from 0):"],
    ["    chỗ của nó tốn ⌊i / 8⌋ + 1 lần bấm          (8 phím, mỗi hàng 8 chỗ)", "    its seat costs ⌊i / 8⌋ + 1 pushes          (8 keys, 8 seats per row)"],
    ["    tổng += số lần × giá chỗ", "    total += count × seat cost"],
    ["trả về tổng", "return total"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = {}; for (const c of s) C[c] = (C[c] || 0) + 1; const AB = Object.keys(C).sort(), S = [...AB].sort((a, b) => C[b] - C[a] || (a < b ? -1 : 1)), cost = (L) => L.reduce((t, c, i) => t + C[c] * (Math.floor(i / 8) + 1), 0), answer = cost(S), nv = cost(AB), R = Math.ceil(S.length / 8), rows = Array.from({ length: R }, (_, q) => S.slice(q * 8, q * 8 + 8)); let tot = 0;
    push(0, ["Xếp chữ vào 8 phím", "Put letters on 8 keys"], ["Chữ đứng <b>thứ p</b> trên một phím phải bấm <b>p lần</b>. Xếp sao cho gõ hết từ tốn ít lần nhất.", "The <b>p-th</b> letter of a key takes <b>p pushes</b>. Arrange them to type the word with the fewest."], {});
    push(0, [`Ít nhất ${num(answer)} lần bấm`, `At least ${numE(answer)} push${answer === 1 ? "" : "es"}`], ["Bốn hàng chỗ ngồi: giá 1, 2, 3 và 4.", "Four rows of seats: cost 1, 2, 3 and 4."], { L: S, n: S.length });
    push(1, ["Xếp theo bảng chữ cái?", "Place them in alphabet order?"], nv > answer ? [`Tốn <b>${num(nv)}</b> lần: chữ hay gặp lại nằm hàng dưới.`, `That costs <b>${numE(nv)}</b>: a frequent letter ends up in a lower row.`] : [`Lần này cũng tốn ${num(nv)}, nhưng chỉ là <b>may mắn</b>.`, `Here it also costs ${numE(nv)}, but that is <b>luck</b>.`], { L: AB, n: AB.length, bad: true });
    push(2, ["Chỉ số lần xuất hiện là quan trọng", "Only the counts matter"], ["Chữ gặp f lần ở hàng p tốn <b>f × p</b>. Thứ tự trong từ không ảnh hưởng gì.", "A letter seen f times in row p costs <b>f × p</b>. Its places in the word do not matter."], { srt: false, CC: true, lines: [0] });
    push(2, ["Xếp chữ hay gặp lên trước", "Put frequent letters first"], ["Nếu chữ hiếm ngồi chỗ rẻ hơn, <b>đổi chỗ</b> hai chữ không bao giờ lỗ.", "If a rarer letter had the cheaper seat, <b>swapping</b> the two never loses."], { srt: true, CC: true, L: S, n: 0, lines: [0, 1] });
    rows.forEach((w, q) => { const c = w.reduce((t, l) => t + C[l], 0) * (q + 1); tot += c; push(2, [`Hàng ${q + 1}: mỗi lần gõ bấm ${q + 1} lần`, `Row ${q + 1}: ${q + 1} push${q ? "es" : ""} per letter typed`], [`${w.map((l) => C[l]).join(" + ")}${q ? ` rồi × ${q + 1}` : ""} = ${num(c)}. Tổng: <b>${num(tot)}</b>.`, `${w.map((l) => C[l]).join(" + ")}${q ? ` then × ${q + 1}` : ""} = ${numE(c)}. Total: <b>${numE(tot)}</b>.`], { srt: true, CC: true, L: S, n: Math.min(S.length, q * 8 + 8), q, tot: num(tot), lines: [1, 2, 3] }); });
    end([`Ít nhất <b>${num(answer)}</b> lần bấm.`, `At least <b>${numE(answer)}</b> push${answer === 1 ? "" : "es"}.`], ["Đếm một lượt: <b>O(n)</b>.", "One counting pass: <b>O(n)</b>."], ["Ghép số <b>lớn</b> với giá <b>nhỏ</b>: xếp một bên giảm, một bên tăng.", "Match <b>large</b> amounts with <b>small</b> prices: sort one down, one up."], { L: S, n: S.length, lines: [4] });
    return { answer, steps, s, C, AB, S, out: num(answer), outE: numE(answer), one: answer === 1 };
  },

  draw(st, g, { s, C, AB, S, out, outE, one }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (s.length <= 32) note("w", [`từ: ${s}`, `word: ${s}`], { size: 14, bold: true, c: "ink" }); if (st.CC) { note("cn", st.srt ? ["số lần, giảm dần:", "counts, high to low:"] : ["số lần của mỗi chữ:", "count of each letter:"], { size: 13 }); const L = st.srt ? S : AB; if (L.length > 14) table("c", [0, 1].map((q) => Array.from({ length: 13 }, (_, i) => (L[q * 13 + i] ? `${L[q * 13 + i]}${C[L[q * 13 + i]]}` : null))), (v) => (v === null ? "" : "g0"), { max: 38, h: 24, size: 12 }); else chips("c", L.map((c) => `${c}: ${C[c]}`), (_, i) => (st.n ? (st.q === Math.floor(i / 8) ? "g1!" : i < st.n ? "g0" : "-") : C[L[i]] > 1 ? "g1" : "g0"), { size: 13, h: 24, min: 36 }); }
    note("kn", ["các phím 2 đến 9 (chữ × số lần):", "keys 2 to 9 (letter × count):"], { size: 13 }); const L = st.L || [], R = Math.max(1, Math.ceil(S.length / 8)); table("k", Array.from({ length: R }, (_, q) => Array.from({ length: 8 }, (_, i) => { const z = q * 8 + i; return z < (st.n || 0) ? `${L[z]}×${C[L[z]]}` : ""; })), (v, q) => (v === "" ? "~" : st.bad ? (q ? "red" : "") : ["g2", "g4", "g1", "g3"][q] + (st.q === q ? "!" : "")), { top: [2, 3, 4, 5, 6, 7, 8, 9], side: Array.from({ length: R }, (_, q) => `×${q + 1}`), sw: 22, max: 44, h: 30, size: 12.5 }); if (st.tot != null) chips("z", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g2", { size: 13 });
    if (st.done) ans([`${out} lần bấm`, `${outE} ${one ? "push" : "pushes"}`]);
    g.text("floor", 0, y, "");
  },
};
