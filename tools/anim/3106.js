const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3106, Lexicographically Smallest String After Operations With Constraint. The earliest place decides, so spend the budget from the left. Each letter takes the shorter way around the circle to a; the first one that cannot afford it just moves down with all that is left. Viewers play, pause, step or scrub, switch language, change speed and try random short words with a budget.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["ycaxpe", 14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["zbbz", 3] },
    ex1: { name: ["Ngân sách bằng 0", "A budget of zero"], input: ["lol", 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => "abcdefghijklmnopqrstuvwxyz"[r(0, 25)]).join(""), r(0, 30)];
  },
  code: [
    ["với mỗi chữ từ trái sang phải,   c = khoảng cách từ a:", "for each letter from left to right,   c = distance from a:"],
    ["    về a tốn   min(c,   26 − c)          (đi lùi, hoặc vòng qua z)", "    reaching a costs   min(c,   26 − c)          (down, or around through z)"],
    ["    k đủ:   đổi thành a,     k −= chi phí", "    k is enough:   make it a,     k −= cost"],
    ["    k không đủ:   lùi k bước,     k = 0", "    k is not enough:   move down k steps,     k = 0"],
    ["trả về chuỗi mới", "return the new word"],
  ],

  record([s, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, T = [], O = []; let k = K; for (let i = 0; i < n; i++) { const c = s.charCodeAt(i) - 97, m = Math.min(c, 26 - c), k0 = k, up = 26 - c < c; let e, ty; if (k >= m) { e = 0; k -= m; ty = m ? 0 : 2; } else { e = c - k; k = 0; ty = k0 ? 1 : 3; } O.push(String.fromCharCode(97 + e)); if (sm) T.push({ i, c, e, m, k0, k, ty, up: ty === 0 && up, O: [...O] }); } const answer = O.join("");
    push(0, [`Chuỗi nhỏ nhất với ngân sách ${num(K)}`, `The smallest word with budget ${numE(K)}`], ["Mỗi bước dời một chữ sang chữ kề. Bảng chữ cái là <b>vòng tròn</b>: a và z kề nhau.", "A step moves a letter to its neighbor. The alphabet is <b>a circle</b>: a and z are neighbors."], {});
    push(0, sm ? [`Kết quả: ${answer}`, `Result: ${answer}`] : [`Còn dư ${num(k)} bước`, `${numE(k)} step${es(k)} left over`], ["Chuỗi có chữ a ở đầu càng nhiều càng nhỏ.", "The more leading a's, the smaller the word."], { O: sm ? O : null });
    push(1, ["Thử mọi cách chia ngân sách?", "Try every split of the budget?"], ["Số cách chia <b>bùng nổ</b> theo độ dài chuỗi.", "The number of splits <b>explodes</b> with the length."], {});
    push(2, ["Chỗ đầu tiên quan trọng nhất", "The first place matters most"], ["Giảm chữ đầu một chút <b>lợi hơn mọi thứ phía sau</b>. Vậy tiêu ngân sách từ trái sang.", "A smaller first letter <b>beats anything later</b>. So spend from the left."], { O: [], k: K, lines: [0] });
    T.forEach((t) => { const c = s[t.i]; push(2, t.ty === 2 ? ["Đã là chữ a sẵn", "It is an a already"] : [`${c} → ${t.O[t.i]}: tốn ${t.k0 - t.k}`, `${c} → ${t.O[t.i]}: costs ${t.k0 - t.k}`], t.ty === 2 ? ["Không tốn gì.", "It costs nothing."] : t.ty === 0 ? [`Đường ngắn hơn: ${t.up ? "<b>đi tới, vòng qua z</b>" : "<b>đi lùi về a</b>"}. Ngân sách còn ${t.k}.`, `The shorter way: ${t.up ? "<b>forward, around through z</b>" : "<b>down to a</b>"}. ${t.k} left.`] : t.ty === 1 ? [`Cần ${t.m} mà chỉ còn ${t.k0}: <b>lùi hết ${t.k0} bước</b>.`, `It needs ${t.m} but only ${t.k0} is left: <b>move down ${t.k0}</b>.`] : ["Ngân sách <b>đã hết</b>, giữ nguyên.", "The budget is <b>gone</b>, so it stays."], { ...t, lines: [0, 1, t.ty === 1 || t.ty === 3 ? 3 : 2] }); }); if (!sm) push(2, ["Từng chữ, từ trái sang", "Letter by letter, from the left"], ["Về a nếu đủ tiền, không thì lùi hết mức.", "To a if affordable, else down as far as possible."], { lines: [0, 1, 2, 3] });
    end(sm ? [`Kết quả là <b>${answer}</b>.`, `The result is <b>${answer}</b>.`] : ["Đó là chuỗi nhỏ nhất.", "That is the smallest word."], ["Mỗi chữ xử lý một lần: <b>O(n)</b>.", "Each letter once: <b>O(n)</b>."], ["Thứ tự từ điển? <b>Dồn sức cho vị trí đầu tiên</b> rồi mới tới vị trí sau.", "Dictionary order? <b>Put everything into the first place</b>, then the next."], { O: sm ? O : null, lines: [4] });
    return { answer, steps, s, K, n, sm, shown: sm ? answer : "✓" };
  },

  draw(st, g, { s, K, n, sm, shown }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { cells("s", [...s], (_, i) => (st.i === i ? "g1!" : st.i != null && i < st.i ? "-" : ""), { max: 40, h: 34, idx: false }); if (st.O) cells("o", [...s].map((_, i) => st.O[i] || ""), (v, i) => (v === "" ? "-" : st.i === i ? "g2!" : v === "a" ? "g2" : "g0"), { max: 40, h: 34, idx: false }); chips("k", [[`ngân sách: ${st.k != null ? st.k : K}`, `budget: ${st.k != null ? st.k : K}`]], () => "g4"); if (st.i != null) { const R = 84, cy = y + R + 14, at = (q, rr) => { const a = -Math.PI / 2 + (2 * Math.PI * q) / 26; return [W / 2 + rr * Math.cos(a), cy + rr * Math.sin(a)]; }, on = new Set(), d = st.k0 - st.k; for (let z = 0; z <= d; z++) on.add((st.c + (st.up ? z : -z) + 52) % 26); for (let z = 0; z < d; z++) { const a = at(st.c + (st.up ? z : -z), R), b = at(st.c + (st.up ? z + 1 : -z - 1), R); g.line("e" + z, a[0], a[1], b[0], b[1], { c: "g2", w: 6 }); } for (let q = 0; q < 26; q++) { const [X, Y] = at(q, R); g.box("l" + q, X, Y, 18, 18, { t: String.fromCharCode(97 + q), size: 12, bold: true, r: 9, ...look(q === st.e ? "g2!" : q === st.c ? "g1!" : on.has(q) ? "g2" : "") }); } g.text("mid", W / 2, cy, d ? (st.up ? ["↻ vòng qua z", "↻ through z"] : ["↺ đi lùi", "↺ going down"]) : ["đứng yên", "stays"], { size: 14, bold: true, c: d ? "g2" : "soft" }); y = cy + R + 14; } }
    if (st.done) ans([shown, shown]);
    g.text("floor", 0, y, "");
  },
};
