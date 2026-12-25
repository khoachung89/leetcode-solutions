const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3527, Find the Most Common Response. Count days, not words. Turn each day into a set first, so a word shouted five times in one day still counts once. Ties go to the alphabetically smallest word. Viewers play, pause, step or scrub, switch language, change speed and try random survey answers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[["ok", "ok", "ok", "ok"], ["bad", "good", "bad"], ["good", "fine", "good"], ["fine", "good"], ["bad", "fine"]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[["good", "ok", "good", "ok"], ["ok", "bad", "good", "ok", "ok"], ["good"], ["bad"]]] },
    ex1: { name: ["Hòa cả ba", "A three-way tie"], input: [[["zeta", "zeta", "zeta"], ["alpha"], ["beta"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const w = ["good", "ok", "bad", "fine", "meh"]; return [arr(r(3, 5), () => arr(r(1, 5), () => w[r(0, 4)]))];
  },
  code: [
    ["đếm = bảng rỗng", "count = empty map"],
    ["với mỗi ngày:", "for each day:"],
    ["    với mỗi từ trong TẬP HỢP các từ của ngày đó:   đếm[từ] += 1", "    for each word in the SET of that day's words:   count[word] += 1"],
    ["với mỗi từ trong bảng:", "for each word in the map:"],
    ["    nếu đếm lớn hơn,   hoặc bằng và từ đứng trước theo bảng chữ cái:   chọn từ đó", "    if its count is larger,   or equal and the word comes first alphabetically:   take it"],
  ],

  record([R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(), T = [], raw = new Map(); let tw = 0; const sm = R.length <= 6 && R.every((d) => d.length <= 5); R.forEach((d, i) => { d.forEach((w) => raw.set(w, (raw.get(w) || 0) + 1)); tw += d.length; const s = [...new Set(d)]; s.forEach((w) => C.set(w, (C.get(w) || 0) + 1)); if (sm) T.push({ s, dup: d.length - s.length, c: [...C] }); });
    let best = ""; const pk = []; for (const [w, c] of C) { const b = best ? C.get(best) : 0; if (!best || c > b || (c === b && w < best)) { pk.push({ w, c, o: best, b, k: !best ? 0 : c > b ? 1 : 2 }); best = w; } else pk.push({ w, c, o: best, b, k: c === b ? 4 : 3 }); } const answer = best; let rb = ""; for (const [w, c] of raw) if (!rb || c > raw.get(rb) || (c === raw.get(rb) && w < rb)) rb = w; const fin = [...C];
    push(0, ["Câu trả lời nào phổ biến nhất?", "Which response is most common?"], ["Trong một ngày, từ lặp lại <b>chỉ tính một lần</b>.", "Within a day, a repeated word <b>counts once</b>."], {});
    push(0, [`Đáp án: ${answer}`, `The answer: ${answer}`], [`Từ này có mặt trong <b>${num(C.get(answer))}</b> ngày. Hòa thì lấy từ <b>đứng trước theo bảng chữ cái</b>.`, `It appears on <b>${numE(C.get(answer))}</b> day${es(C.get(answer))}. Ties go to the word that is <b>first alphabetically</b>.`], { hi: answer });
    push(1, ["Đếm hết mọi từ?", "Count every word?"], rb !== answer ? [`Khi đó “${rb}” thắng với ${num(raw.get(rb))} lần. <b>Sai</b>, vì nó lặp trong cùng ngày.`, `Then “${rb}” wins with ${numE(raw.get(rb))}. <b>Wrong</b>, since it repeats within a day.`] : ["Lần này may mắn vẫn đúng, nhưng một từ lặp nhiều lần <b>trong cùng một ngày</b> sẽ được tính thừa.", "Lucky this time, but a word repeated <b>within one day</b> would be counted too often."], { hi: rb, rawc: true });
    push(1, ["Hòa thì lấy từ gặp trước?", "On a tie, take the first one seen?"], ["Không. Phải so theo <b>bảng chữ cái</b>.", "No. Compare them <b>alphabetically</b>."], {});
    T.forEach((t, i) => push(2, [`Ngày ${i + 1}: ${num(t.s.length)} từ khác nhau`, `Day ${i + 1}: ${numE(t.s.length)} different word${es(t.s.length)}`], t.dup ? [`Bỏ <b>${num(t.dup)}</b> từ lặp, rồi mỗi từ còn lại cộng 1.`, `Drop <b>${numE(t.dup)}</b> repeat${es(t.dup)}, then add 1 for each remaining word.`] : ["Không có từ lặp, mỗi từ cộng 1.", "No repeats; add 1 for each word."], { d: i, c: t.c, nw: t.s, lines: [1, 2] }));
    if (sm) pk.forEach((p) => push(2, p.k === 3 || p.k === 4 ? [`${p.w}: ${num(p.c)} ngày, bỏ qua`, `${p.w}: ${numE(p.c)} day${es(p.c)}, skip`] : [`${p.w}: ${num(p.c)} ngày, chọn`, `${p.w}: ${numE(p.c)} day${es(p.c)}, take it`], [["Từ đầu tiên, tạm chọn.", "The first word, taken for now."], [`Nhiều hơn ${num(p.b)} ngày của “${p.o}”.`, `More than the ${numE(p.b)} of “${p.o}”.`], [`Hòa với “${p.o}”, nhưng <b>đứng trước</b> theo bảng chữ cái.`, `Tied with “${p.o}”, but it <b>comes first</b> alphabetically.`], [`Ít hơn ${num(p.b)} ngày của “${p.o}”.`, `Fewer than the ${numE(p.b)} of “${p.o}”.`], [`Hòa với “${p.o}”, nhưng <b>đứng sau</b> theo bảng chữ cái.`, `Tied with “${p.o}”, but it <b>comes later</b> alphabetically.`]][p.k], { d: R.length, c: fin, cw: p.w, bw: p.k > 2 ? p.o : p.w, lines: [3, 4] }));
    end([`Phổ biến nhất: <b>${answer}</b>.`, `The most common: <b>${answer}</b>.`], ["Mỗi từ băm một lần: <b>O(tổng số chữ cái)</b>.", "Each word is hashed once: <b>O(total letters)</b>."], ["Đề nói <b>mỗi nhóm tính một lần</b>? Bỏ trùng trong nhóm trước khi đếm.", "Each group <b>counts once</b>? Remove duplicates inside the group before counting."], { d: R.length, c: sm ? fin : null, bw: answer, lines: [4] });
    return { answer, steps, R, sm };
  },

  draw(st, g, { R, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều từ để vẽ)", "(too many words to draw)"]); else { const mx = Math.max(...R.map((d) => d.length)), L = 58, c = Math.min(76, (W - L - 8) / mx), x0 = W / 2 - (mx * c + L) / 2 + L; y += 4; R.forEach((d, i) => { const v = y + 17, past = st.d != null && i <= st.d; g.text("d" + i, x0 - L / 2 - 2, v, [`ngày ${i + 1}`, `day ${i + 1}`], { size: 14, bold: st.d === i, c: st.d === i ? "ink" : undefined }); d.forEach((w, j) => { const rep = d.indexOf(w) < j; g.box(`w${i}_${j}`, x0 + (j + .5) * c, v, c - 5, 28, { t: w, size: 14, bold: true, r: 6, ...look(st.rawc ? (w === st.hi ? "red" : "") : st.hi ? (w === st.hi && !rep ? "g2!" : "-") : past ? (rep ? "-~" : st.cw && w === st.cw ? "g1!" : st.d === i ? "g0!" : "g0") : "") }); }); y += 35; }); y += 4;
    if (st.c) { note("n", ["số ngày có từ đó:", "days containing the word:"], { size: 13 }); chips("z", st.c.map(([w, c]) => `${w}: ${c}`), (_, i) => { const w = st.c[i][0]; return w === st.bw ? "g2!" : w === st.cw ? "g1!" : st.nw && st.nw.includes(w) ? "g0!" : "g0"; }, { size: 14 }); } else note("n", st.rawc ? ["đếm cả từ lặp: sai", "counting repeats too: wrong"] : ["mỗi hàng là một ngày", "each row is one day"], { size: 13 }); }
    if (st.done) ans([answer, answer]);
    g.text("floor", 0, y, "");
  },
};
