const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4090, Count Magical Substring Pairs I. Two touching substrings match when they have the same number of distinct letters. Cut the string between them: the left and right choices are independent, so tables of counts are multiplied and added. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcacb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abcac"] },
    ex1: { name: ["Toàn một chữ", "One letter only"], input: ["kkkk"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 7), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["với mỗi chỗ cắt giữa j và j+1:", "for each cut between j and j+1:"],
    ["    L[d] = số đoạn kết thúc ở j có d chữ khác nhau", "    L[d] = substrings ending at j with d distinct letters"],
    ["    R[d] = số đoạn bắt đầu ở j+1 có d chữ khác nhau", "    R[d] = substrings starting at j+1 with d distinct letters"],
    ["    đếm += L[1]·R[1] + L[2]·R[2] + …", "    count += L[1]·R[1] + L[2]·R[2] + …"],
    ["return đếm", "return count"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, tab = (t) => { const last = {}; return [...t].map((c, j) => { last[c] = j; const p = Object.values(last).sort((a, b) => b - a); return [0, ...p.map((x, d) => x - (d + 1 < p.length ? p[d + 1] : -1))]; }); }, L = tab(s), R = tab([...s].reverse().join("")).reverse(); let answer = 0; const cuts = []; for (let j = 0; j + 1 < n; j++) { let v = 0; for (let d = 1; d < Math.min(L[j].length, R[j + 1].length); d++) v += L[j][d] * R[j + 1][d]; answer += v; cuts.push({ j, v, tot: answer }); }
    const D = new Set(s).size, mid = cuts.reduce((a, b) => (b.v > a.v ? b : a)).j, trio = (n + 1) * n * (n - 1) / 6;
    push(0, ["Hai đoạn liền kề, cùng số chữ khác nhau", "Two touching pieces, equally varied"], [`Chọn hai đoạn <b>đứng sát nhau</b>. Cặp hợp lệ khi hai đoạn có <b>số chữ khác nhau bằng nhau</b>. Ví dụ ${s[0]} và ${s[1]}: mỗi bên 1.`, `Pick two pieces <b>right next to each other</b>. They match when both have <b>the same number of distinct letters</b>. For example ${s[0]} and ${s[1]}: 1 each.`], { p: [0, 0, 1] });
    push(0, ["Có bao nhiêu cặp?", "How many pairs?"], [`<b>${num(answer)}</b> cặp trong số ${num(trio)} cặp đoạn kề nhau.`, `<b>${numE(answer)}</b> of the ${numE(trio)} touching pairs.`], {});
    push(1, ["Thử mọi cặp?", "Try every pair?"], ["Ba đầu mút tự do: với 2.000 chữ là hơn <b>1,3 tỉ</b> cặp, mỗi cặp lại phải đếm chữ.", "Three free ends: over <b>1.3 billion</b> pairs for 2,000 letters, each needing a letter count."], {});
    push(2, ["Cố định chỗ cắt", "Fix the cut"], ["Đoạn trái <b>kết thúc</b> ở chỗ cắt, đoạn phải <b>bắt đầu</b> ở đó. Hai bên chọn độc lập, nên chỉ cần biết mỗi bên có bao nhiêu đoạn với d chữ khác nhau, rồi <b>nhân</b>.", "The left piece <b>ends</b> at the cut, the right one <b>starts</b> there. The two choices are independent, so count the pieces with d distinct letters on each side and <b>multiply</b>."], { j: mid, lines: [0] });
    push(2, ["Lập bảng bên trái thật nhanh", "Build the left table fast"], ["Lùi dần đầu trái, số chữ khác nhau chỉ tăng ở <b>lần xuất hiện gần nhất</b> của mỗi chữ. Nhiều nhất 26 chỗ như vậy.", "Moving the start left, the distinct count rises only at the <b>latest occurrence</b> of each letter. There are at most 26 such spots."], { j: mid, left: true, lines: [1] });
    cuts.slice(0, 12).forEach((c) => { const a = L[c.j], b = R[c.j + 1], t = []; for (let d = 1; d < Math.min(a.length, b.length); d++) t.push(`${a[d]} × ${b[d]}`); push(2, [`Cắt sau vị trí ${c.j}: ${c.v} cặp`, `Cut after position ${c.j}: ${c.v} pair${es(c.v)}`], [`${t.join(" + ")} = <b>${c.v}</b>. Tổng ${num(c.tot)}.`, `${t.join(" + ")} = <b>${c.v}</b>. Total ${numE(c.tot)}.`], { j: c.j, tot: c.tot, left: true, right: true, lines: [0, 1, 2, 3] }); });
    end([`Cộng mọi chỗ cắt: <b>${num(answer)}</b>.`, `Over all cuts: <b>${numE(answer)}</b>.`], ["Mỗi chỗ cắt chỉ xét 26 chữ cái: <b>2.000 × 26</b> bước, cộng chút sắp xếp.", "Each cut looks at 26 letters: <b>2,000 × 26</b> steps plus a little sorting."], ["Khi hai phần gặp nhau ở một điểm, hãy <b>cố định điểm đó</b>. Hai bên độc lập thì nhân hai bảng đếm.", "When two parts meet at a point, <b>fix that point</b>. Independent sides mean multiplying two count tables."], { lines: [4] });
    return { answer, steps, s, n, L, R, D };
  },

  draw(st, g, { s, n, L, R, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const kinds = [...new Set(s)], hue = (c) => "g" + kinds.indexOf(c) % 5, c = cells("s", [...s], (v, i) => (st.p ? (i >= st.p[0] && i <= st.p[2] ? hue(v) + "!" : "-") : hue(v)));
    if (st.j !== undefined) { const x = (c.X(st.j) + c.X(st.j + 1)) / 2; g.line("cut", x, 0, x, y - 14, { c: "red", w: 4, layer: 2 });
      if (st.left && !st.right) { const d = []; const S = new Set(); for (let i = st.j; i >= 0; i--) { S.add(s[i]); d[i] = S.size; } cells("d", [...s].map((_, i) => (i <= st.j ? d[i] : "")), (v, i) => (v === "" ? "-" : "g0"), { idx: false, h: 28, size: 15 }); note("dn", ["số chữ khác nhau nếu đoạn bắt đầu ở đây", "distinct letters if the piece starts here"]); }
      if (st.left) { note("tn", ["số đoạn, theo số chữ khác nhau d", "number of pieces, by distinct letters d"]); const ds = Array.from({ length: D }, (_, i) => i + 1), rows = [ds.map((d) => L[st.j][d] || 0)]; if (st.right) rows.push(ds.map((d) => R[st.j + 1][d] || 0), ds.map((d) => (L[st.j][d] || 0) * (R[st.j + 1][d] || 0))); table("t", rows, (v, i, j) => (!v ? "-" : i === 2 ? "g2!" : i ? "g1" : "g0"), { top: ds.map((d) => `d=${d}`), side: [["trái", "left"], ["phải", "right"], ["tích", "product"]].slice(0, rows.length), sw: 58, max: 54 }); }
      if (st.tot !== undefined) chips("o", [[`tổng ${st.tot}`, `total ${st.tot}`]], () => "g2"); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
