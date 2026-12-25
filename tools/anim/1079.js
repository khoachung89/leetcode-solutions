const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1079, Letter Tile Possibilities. Branch on the letters that are still left, not on the tiles. Two equal tiles then never make the same word twice, and every box of the tree is one new word. Viewers play, pause, step or scrub, switch language, change speed and try random small sets of letter tiles.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["AAAB"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["AAB"] },
    ex1: { name: ["Đều khác nhau", "All different"], input: ["XYZ"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => "ABCD"[r(0, 3)]).join("")];
  },
  code: [
    ["đếm số viên còn lại của mỗi chữ", "count the tiles left of each letter"],
    ["đếm dãy():", "count words():"],
    ["    với mỗi chữ còn ít nhất 1 viên:", "    for each letter with at least 1 tile left:"],
    ["        đặt chữ đó,     bớt 1 viên", "        place it,     one tile fewer"],
    ["        tổng + 1 (dãy vừa có)     + đếm dãy() (các dãy dài hơn)", "        total + 1 (the word so far)     + count words() (the longer ones)"],
    ["        trả lại viên đó", "        put the tile back"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, cnt = {}; for (const c of s) cnt[c] = (cnt[c] || 0) + 1; const ks = Object.keys(cnt).sort(), N = [], left = { ...cnt }; const go = (w, p, d) => { for (const c of ks) if (left[c]) { left[c]--; const id = N.length; N.push({ w: w + c, p, d, c, l: { ...left } }); go(w + c, id, d + 1); left[c]++; } }; go("", -1, 0); const answer = N.length, lf = N.filter((t) => t.w.length === n).length, sm = lf <= 6 && answer <= 18, by = ks.map((c) => N.filter((t) => t.w[0] === c).length); let nv = 0, p = 1; for (let k = 0; k < n; k++) { p *= n - k; nv += p; } const kids = N.map((_, i) => N.filter((t) => t.p === i).length);
    push(0, ["Xếp được bao nhiêu dãy chữ khác nhau?", "How many different words can be laid?"], [`Có ${num(n)} viên gạch. Chọn một số viên, xếp thành hàng. <b>Hai viên cùng chữ là như nhau.</b>`, `There ${n === 1 ? "is 1 tile" : `are ${numE(n)} tiles`}. Choose some and lay them in a row. <b>Two tiles with the same letter look alike.</b>`], { k: 0 });
    push(0, [`${num(answer)} dãy`, `${numE(answer)} word${es(answer)}`], [sm ? `Ví dụ: ${N.slice(0, 4).map((t) => t.w).join(", ")}${answer > 4 ? ", …" : ""}` : "Đếm cả dãy ngắn lẫn dãy dài, trừ dãy rỗng.", sm ? `For example: ${N.slice(0, 4).map((t) => t.w).join(", ")}${answer > 4 ? ", …" : ""}` : "Short and long ones all count, except the empty one."], { k: 0 });
    push(1, ["Sắp xếp từng viên gạch?", "Arrange the tiles one by one?"], nv !== answer ? [`Coi mọi viên là khác nhau thì có ${num(nv)} cách, nhưng chỉ <b>${num(answer)}</b> dãy khác nhau. Phần còn lại là bản sao, phải lọc bỏ.`, `Treating every tile as different gives ${numE(nv)} ways, yet only <b>${numE(answer)}</b> different words. The rest are copies to be filtered out.`] : [`Ở đây đúng ${num(nv)} cách, vì các chữ đều khác nhau. Có chữ trùng là sinh ra bản sao ngay.`, `Here that is right, ${numE(nv)} way${es(nv)}, as all letters differ. With equal letters copies appear at once.`], { k: 0 });
    push(2, ["Rẽ nhánh theo chữ, không theo viên", "Branch on letters, not on tiles"], ["Ở mỗi vị trí, thử <b>mỗi chữ còn lại một lần</b>. Hai nhánh khác chữ thì cho dãy khác nhau, nên không bao giờ trùng.", "At each place, try <b>each remaining letter once</b>. Branches with different letters give different words, so nothing repeats."], { k: 0, lines: [0, 1] });
    const more = (i) => { let e = i + 1; while (e < answer && N[e].d > 0) e++; return e; };
    if (sm && answer <= 14) N.forEach((t, i) => push(2, [`${t.w}: dãy thứ ${i + 1}`, `${t.w}: word number ${i + 1}`], kids[i] ? [`Còn ${ks.filter((c) => t.l[c]).map((c) => `${t.l[c]} chữ ${c}`).join(", ")}. Thử đặt tiếp.`, `Left: ${ks.filter((c) => t.l[c]).map((c) => `${t.l[c]} × ${c}`).join(", ")}. Try to go on.`] : ["Hết gạch. Trả lại viên cuối rồi thử chữ khác.", "No tiles left. Take the last one back and try another letter."], { k: i + 1, u: i, lines: kids[i] ? [2, 3, 4] : [3, 4, 5] })); else { let i = 0, t = 0; ks.forEach((c, j) => { const e = more(i); t += by[j]; push(2, [`Bắt đầu bằng ${c}: ${num(by[j])} dãy`, `Starting with ${c}: ${numE(by[j])} word${es(by[j])}`], [`Một dãy là chính chữ ${c}, cộng mọi dãy dài hơn. Tổng tới đây: ${num(t)}.`, `One is ${c} itself, plus every longer one. Total so far: ${numE(t)}.`], { k: e, b: j + 1, lines: [2, 3, 4, 5] }); i = e; }); }
    end([`Có <b>${num(answer)}</b> dãy khác nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> different word${es(answer)}.`], ["Mỗi dãy được tạo ra đúng một lần. Nhiều nhất 13.699 dãy với 7 viên.", "Each word is made exactly once. At most 13,699 of them with 7 tiles."], ["Có phần tử giống nhau? <b>Đếm theo loại</b> rồi rẽ nhánh theo loại, khỏi phải lọc trùng.", "Equal items? <b>Count by kind</b> and branch on kinds, so there are no copies to filter."], { k: answer, b: ks.length });
    return { answer, steps, s, N: sm ? N : [], ks, cnt, by, n, lf, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, N, ks, cnt, by, n, lf, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const C = ["g1", "g0", "g3", "g4", "g2"], co = (c) => C[ks.indexOf(c) % 5]; const l = st.u != null ? N[st.u].l : cnt; chips("ti", ks.map((c) => c + " × " + l[c]), (v, i) => (l[ks[i]] ? co(ks[i]) : "line"), { size: 15, h: 30, min: 50 }); y += 6;
    if (sm) { const cw = Math.min(64, (W - 10) / lf), ps = []; let q = 0; const kd = N.map((_, i) => N.map((t, j) => (t.p === i ? j : -1)).filter((j) => j >= 0)); const put = (i) => { if (!kd[i].length) { ps[i] = q++; return; } kd[i].forEach(put); ps[i] = (ps[kd[i][0]] + ps[kd[i].at(-1)]) / 2; }; N.forEach((t, i) => { if (t.p < 0) put(i); }); const X = (i) => W / 2 + (ps[i] - (lf - 1) / 2) * cw, y0 = y + 16, Y = (d) => y0 + d * 50, bw = (i) => Math.min(cw - 5, Math.max(28, N[i].w.length * 10.5 + 12)); N.forEach((t, i) => { if (t.p >= 0) g.line("e" + i, X(t.p), Y(t.d - 1), X(i), Y(t.d), { c: i < st.k ? co(t.c) : "line", w: i < st.k ? 2 : 1.2 }); }); N.forEach((t, i) => { const h = i < st.k; g.box("n" + i, X(i), Y(t.d), bw(i), 28, { t: h ? t.w : "", size: Math.max(11, Math.min(15, ((bw(i) - 6) / t.w.length) * 1.5)), bold: true, r: 7, c: h ? co(t.c) : "line", fill: h ? "tint" : "pane", on: st.u === i }); }); y = Y(n - 1) + 22; } else { bars("by", by, 90, (v, i) => (i < (st.b || 0) ? C[i % 5] : "line"), { idx: false, max: Math.max(...by) }); note("bn", ["số dãy theo chữ đầu tiên", "words by first letter"], { size: 12.5, c: "soft" }); }
    if (!st.done && st.k) note("ct", [`đã đếm: ${sm ? st.k : by.slice(0, st.b).reduce((a, b) => a + b, 0)}`, `counted: ${sm ? st.k : by.slice(0, st.b).reduce((a, b) => a + b, 0)}`], { size: 14.5, bold: true, c: "g2" });
    if (st.done) ans([`${out} dãy`, `${outE} word${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
