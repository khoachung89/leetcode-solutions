const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1433, Check If a String Can Break Another String. If any pairing works, then pairing smallest with smallest, next with next, works too. So sort both words and check whether one of them is at least as large at every place. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of words of equal length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["hbead", "cafei"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", "xya"] },
    ex1: { name: ["Không bên nào thắng hết", "Neither wins everywhere"], input: ["abe", "acd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return (() => { const n = r(1, 7), w = () => arr(n, () => "abcdefg"[r(0, 6)]).join(""); return [w(), w()]; })();
  },
  code: [
    ["sắp xếp cả hai chuỗi          (đếm 26 chữ cái là đủ)", "sort both strings          (counting 26 letters is enough)"],
    ["trên thắng = đúng,     dưới thắng = đúng", "top wins = true,     bottom wins = true"],
    ["với mỗi vị trí i:", "for each place i:"],
    ["    trên[i] < dưới[i]:     trên thắng = sai", "    top[i] < bottom[i]:     top wins = false"],
    ["    trên[i] > dưới[i]:     dưới thắng = sai", "    top[i] > bottom[i]:     bottom wins = false"],
    ["trả về trên thắng hoặc dưới thắng", "return top wins or bottom wins"],
  ],

  record([s, t]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, so = (x) => { const c = Array(26).fill(0); for (const ch of x) c[ch.charCodeAt(0) - 97]++; return c.map((k, i) => String.fromCharCode(97 + i).repeat(k)).join(""); }, a = so(s), b = so(t); let A = true, B = true; const sm = n <= 10, T = [], id = Array.from({ length: n }, (_, i) => i), oa = sm ? [...id].sort((x, y) => (s[x] < s[y] ? -1 : s[x] > s[y] ? 1 : x - y)) : [], ob = sm ? [...id].sort((x, y) => (t[x] < t[y] ? -1 : t[x] > t[y] ? 1 : x - y)) : []; for (let i = 0; i < n; i++) { if (a[i] < b[i]) A = false; if (a[i] > b[i]) B = false; if (sm) T.push({ i, d: a[i] < b[i] ? -1 : a[i] > b[i] ? 1 : 0, A, B }); if (!A && !B) break; } const answer = A || B; let up = 0, dw = 0; for (let i = 0; i < n; i++) { if (s[i] > t[i]) up++; if (s[i] < t[i]) dw++; } const mix = up && dw, w = A && B ? ["Hai chuỗi như nhau", "Both are the same"] : A ? ["Dòng trên thắng", "The top wins"] : ["Dòng dưới thắng", "The bottom wins"];
    push(0, ["Có xếp để một bên luôn không thua?", "Can one side never lose?"], ["Được <b>đổi chỗ</b> các chữ trong mỗi chuỗi. Có cách nào để một chuỗi <b>không nhỏ hơn</b> chuỗi kia ở <b>mọi vị trí</b> không? Bên nào cũng được.", "You may <b>rearrange</b> the letters of each string. Can one string be made <b>at least as large</b> as the other at <b>every place</b>? Either side may win."], { r: 1 });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? [`${w[0]} khi xếp tăng dần.`, `${w[1]} once both are sorted.`] : ["Xếp kiểu nào mỗi bên cũng thua ở đâu đó.", "However they are arranged, each side loses somewhere."], { k: answer ? n : T.length });
    push(1, ["So luôn theo thứ tự có sẵn?", "Compare them as they stand?"], mix && answer ? ["Lúc hơn lúc kém, trông như không được. Nhưng <b>được đổi chỗ</b>, nên thứ tự có sẵn không nói lên gì.", "Now one side leads, now the other, so it looks impossible. But <b>rearranging is allowed</b>, so this order proves nothing."] : ["Thứ tự có sẵn không nói lên gì, vì <b>được đổi chỗ</b>. Mà thử mọi hoán vị thì quá nhiều.", "The given order proves nothing, as <b>rearranging is allowed</b>. And there are far too many orders to try."], { r: 1, k: n });
    push(2, ["Nhỏ ghép với nhỏ, lớn ghép với lớn", "Small with small, large with large"], ["Nếu có cách ghép được thì <b>gỡ các cặp bắt chéo</b> vẫn được. Gỡ hết thì ra đúng cách ghép <b>đã sắp xếp</b>. Chỉ cần thử mỗi cách đó.", "If some pairing works, <b>uncrossing two pairs</b> keeps it working. Uncross them all and you get the <b>sorted</b> pairing. So only that one needs checking."], { k: 0, lines: [0, 1] });
    if (sm) T.forEach((x) => push(2, [`${a[x.i]} ${x.d < 0 ? "<" : x.d > 0 ? ">" : "="} ${b[x.i]}`, `${a[x.i]} ${x.d < 0 ? "<" : x.d > 0 ? ">" : "="} ${b[x.i]}`], !x.A && !x.B ? ["Bên nào cũng đã thua một chỗ. <b>Không được</b>.", "Each side has now lost somewhere. <b>Impossible</b>."] : x.d === 0 ? ["Bằng nhau, không bên nào thua.", "Equal, so nobody loses."] : x.d < 0 ? ["Dòng trên thua, chỉ còn dòng dưới có thể thắng.", "The top loses here, only the bottom can still win."] : ["Dòng dưới thua, chỉ còn dòng trên có thể thắng.", "The bottom loses here, only the top can still win."], { k: x.i + 1, i: x.i, A: x.A, B: x.B, lines: [2, ...(x.d < 0 ? [3] : x.d > 0 ? [4] : [])] })); else push(2, ["So từng vị trí", "Compare place by place"], ["Dừng khi cả hai bên đều đã thua một chỗ.", "Stop once both sides have lost somewhere."], { k: 0, lines: [2, 3, 4] });
    end([answer ? "<b>Được</b>." : "<b>Không được</b>.", answer ? "<b>Yes</b>." : "<b>No</b>."], ["Đếm chữ rồi so: <b>O(n)</b>. Sắp xếp thường thì O(n log n).", "Count letters, then compare: <b>O(n)</b>. A plain sort is O(n log n)."], ["Ghép hai nhóm sao cho bên này luôn hơn bên kia? <b>Sắp xếp cả hai</b> rồi ghép theo thứ tự.", "Pairing two groups so one side always leads? <b>Sort both</b> and pair in order."], { k: T.length || n, A, B, lines: [5] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", oa, ob, n, sm, answer };
  },

  draw(st, g, { s, t, oa, ob, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const u = Math.min(48, (W - 20) / n), x0 = W / 2 - (n * u) / 2, X = (p) => x0 + (p + 0.5) * u, y0 = y + 22, y1 = y0 + 72, id = [...s].map((_, i) => i), pa = st.r ? id : oa, pb = st.r ? id : ob; for (let p = 0; p < n; p++) { const x = s[pa[p]], z = t[pb[p]], sh = st.k != null && p < st.k, d = x < z ? -1 : x > z ? 1 : 0, on = st.i === p; g.box("a" + pa[p], X(p), y0, u - 7, 36, { t: x, size: 18, bold: true, r: 7, c: sh ? (d > 0 ? "g2" : d < 0 ? "red" : "soft") : "g0", fill: "tint", on }); g.box("b" + pb[p], X(p), y1, u - 7, 36, { t: z, size: 18, bold: true, r: 7, c: sh ? (d < 0 ? "g2" : d > 0 ? "red" : "soft") : "g3", fill: "tint", on }); if (sh) g.text("s" + p, X(p), (y0 + y1) / 2, d < 0 ? "∧" : d > 0 ? "∨" : "=", { size: 17, bold: true, c: on ? "g1" : "soft" }); } y = y1 + 28; if (st.A != null) chips("fl", [g.t(["trên ", "top "]) + (st.A ? "✓" : "✗"), g.t(["dưới ", "bottom "]) + (st.B ? "✓" : "✗")], (v, i) => ((i ? st.B : st.A) ? "g2" : "red"), { size: 15, h: 31 }); }
    if (st.done) ans(answer ? ["Được", "Yes"] : ["Không được", "No"]);
    g.text("floor", 0, y, "");
  },
};
