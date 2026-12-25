const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 791, Custom Sort String. Count each letter once, then write them out in the given order, each as often as counted. Letters the order does not mention go to the end. Viewers play, pause, step or scrub, switch language, change speed and try random short random texts and orders.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cbeaf", "abdcabca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["cba", "abcd"] },
    ex1: { name: ["Không chữ nào được nhắc tới", "No letter is mentioned"], input: ["abc", "xyz"] },
  },
  raw: (x) => x,
  expected: (c) => (c.output && c.output["$check"] ? undefined : c.output),
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = [..."abcdefg"]; for (let i = 6; i > 0; i--) { const j = r(0, i); [L[i], L[j]] = [L[j], L[i]]; } return [L.slice(0, r(1, 6)).join(""), arr(r(1, 11), () => "abcdefg"[r(0, 6)]).join("")];
  },
  code: [
    ["đếm mỗi chữ của s có bao nhiêu lần", "count how often each letter of s occurs"],
    ["với mỗi chữ c theo thứ tự của order:", "for each letter c in the order given:"],
    ["    viết c đúng số lần đã đếm", "    write c as many times as counted"],
    ["viết nốt các chữ không có trong order", "write the letters that order does not mention"],
  ],

  record([od, s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, C = {}, sm = n <= 14 && od.length <= 12; [...s].forEach((c) => { C[c] = (C[c] || 0) + 1; }); const pos = Array(n).fill(-1), S = []; let k = 0, out = ""; const D = [...new Set(s)], place = (c) => { [...s].forEach((d, i) => { if (d === c) pos[i] = k++; }); }; [...od].forEach((c, q) => { const m = C[c] || 0; place(c); out += c.repeat(m); S.push({ c, q, m, k, pos: [...pos] }); }); const rest = D.filter((c) => !od.includes(c)), rs = rest.map((c) => c.repeat(C[c])).join(""); rest.forEach(place); const answer = out + rs, fin = [...pos]; { if ([...answer].sort().join("") !== [...s].sort().join("")) throw new Error("not a permutation"); const f = [...answer].filter((c) => od.includes(c)); for (let i = 1; i < f.length; i++) if (od.indexOf(f[i - 1]) > od.indexOf(f[i])) throw new Error("order broken"); } const N0 = Array(n).fill(-1), al = [...s].sort().join("");
    push(0, ["Xếp chữ theo một bảng chữ cái khác", "Sort by a different alphabet"], [`Xếp lại chuỗi dưới sao cho các chữ đi <b>đúng thứ tự của hàng trên</b>. Chữ nào hàng trên không nhắc tới thì đứng đâu cũng được.`, `Rearrange the text below so its letters follow <b>the order of the top row</b>. Letters the top row does not mention may stand anywhere.`], { q: -1, pos: N0 });
    push(0, ["Một kết quả đúng", "One right result"], [sm ? `<b>${answer}</b>. Có thể còn cách khác.` : "Có thể còn cách khác.", sm ? `<b>${answer}</b>. There may be others.` : "There may be others."], { q: -1, pos: fin });
    push(1, ["Sắp xếp bằng so sánh?", "Sort by comparing?"], [`${sm && al !== answer ? `Sắp theo bảng chữ cái thường ra "${al}", sai thứ tự. ` : ""}So sánh theo vị trí ở hàng trên thì đúng, nhưng tốn <b>n · log n</b> lần so sánh, trong khi chỉ có <b>26 loại chữ</b>.`, `${sm && al !== answer ? `The usual alphabet gives "${al}", the wrong order. ` : ""}Comparing by place in the top row is right, but takes <b>n · log n</b> comparisons although there are only <b>26 kinds of letters</b>.`], { q: -1, pos: N0 });
    push(2, ["Đếm rồi viết ra", "Count, then write out"], ["Đếm mỗi chữ có bao nhiêu lần. Sau đó đi dọc hàng trên, gặp chữ nào thì <b>viết chữ đó đúng số lần đã đếm</b>.", "Count how often each letter occurs. Then walk along the top row and <b>write each letter as often as counted</b>."], { q: -1, pos: N0, ct: 1, lines: [0] });
    if (sm) S.forEach((t) => push(2, t.m ? [`Chữ "${t.c}": viết ${t.m} lần`, `Letter "${t.c}": write it ${t.m} time${es(t.m)}`] : [`Chữ "${t.c}": không có trong chuỗi`, `Letter "${t.c}": not in the text`], t.m ? [`Đã xếp ${t.k} trên ${n} chữ.`, `${t.k} of ${n} letters placed.`] : ["Bỏ qua.", "Skip it."], { q: t.q, pos: t.pos, ct: 1, lines: [1, 2] })); else push(2, ["Viết theo thứ tự đã cho", "Write in the given order"], [`${num(n)} chữ, ${D.length} loại.`, `${numE(n)} letters, ${D.length} kind${es(D.length)}.`], { q: -1, pos: N0, lines: [1, 2] });
    push(2, rest.length ? ["Các chữ không được nhắc tới", "Letters not mentioned"] : ["Không còn chữ nào", "Nothing left"], rest.length ? [`Viết nốt ở cuối: ${rest.slice(0, 8).map((c) => `"${c}"`).join(", ")}.`, `Put at the end: ${rest.slice(0, 8).map((c) => `"${c}"`).join(", ")}.`] : ["Mọi chữ đều có trong hàng trên.", "Every letter was in the top row."], { q: od.length, pos: fin, ct: 1, lines: [3] });
    end([sm ? `<b>${answer}</b>.` : `Chuỗi ${num(n)} chữ, đúng thứ tự.`, sm ? `<b>${answer}</b>.` : `A text of ${numE(n)} letters in the right order.`], ["Đếm một lượt, viết một lượt: <b>O(n)</b>.", "One pass to count, one to write: <b>O(n)</b>."], ["Giá trị chỉ có vài loại thì <b>đếm</b> nhanh hơn so sánh, và muốn thứ tự nào cũng được.", "With few kinds of values, <b>counting</b> beats comparing, and any order works."], { q: od.length, pos: fin, ct: 1 });
    return { answer, steps, od: sm ? od : "", s: sm ? s : "", D, C, n, sm, answer };
  },

  draw(st, g, { od, s, D, C, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá dài để vẽ)", "(too long to draw)"]); else { const G = ["g0", "g1", "g2", "g3", "g4", "red"], col = (c) => (od.includes(c) ? G[od.indexOf(c) % 6] : "soft"); note("a1", ["thứ tự phải theo", "the order to follow"], { size: 12.5, c: "soft" }); cells("o", [...od], (v, i) => col(v) + (i === st.q ? "#" : i < st.q ? "-" : ""), { idx: false, max: 34, h: 34, size: 17 }); y += 4; note("a2", ["chuỗi ban đầu", "the text"], { size: 12.5, c: "soft" }); const u = Math.min(34, (W - 16) / n), x0 = (W - n * u) / 2, y1 = y + 20, y2 = y1 + 88, X = (i) => x0 + (i + 0.5) * u; for (let i = 0; i < n; i++) { g.box("p" + i, X(i), y1, u - 4, 32, { r: 6, c: "line", dash: true, fill: "none", layer: 0 }); g.box("u" + i, X(i), y2, u - 4, 32, { r: 6, c: "line", dash: true, fill: "none", layer: 0 }); } [...s].forEach((c, i) => { const z = st.pos[i], cur = z >= 0 && st.q >= 0 && !st.done && (od[st.q] === c || (st.q === od.length && !od.includes(c))); g.box("L" + i, X(z < 0 ? i : z), z < 0 ? y1 : y2, u - 4, 32, { t: c, size: 17, bold: true, r: 6, c: col(c), fill: "tint", on: cur }); }); g.text("a3", W / 2, y2 - 32, g.t(["kết quả", "result"]), { size: 12.5, c: "soft" }); y = y2 + 28; if (st.ct) chips("c", D.map((c) => `${c}: ${C[c]}`), (v, i) => col(D[i]) + (od[st.q] === D[i] ? "!" : ""), { size: 14, h: 26, min: 40 }); else note("cx", [" ", " "]); }
    if (st.done) ans(sm ? answer : [`${answer.length} chữ`, `${answer.length} letters`]);
    g.text("floor", 0, y, "");
  },
};
