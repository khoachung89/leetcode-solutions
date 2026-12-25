const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2606, Find the Substring With Maximum Cost. Swap each letter for its value and look for the piece with the largest sum. Keep the best sum ending at the current letter; when it falls below zero, throw it away and start empty. Viewers play, pause, step or scrub, switch language, change speed and try random short strings with a few changed values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabdaeb", "be", [-6, 5]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["adaa", "d", [-1000]] },
    ex1: { name: ["Mọi chữ đều âm", "Every letter is negative"], input: ["abc", "abc", [-1, -1, -1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const s = arr(r(3, 9), () => "abcde"[r(0, 4)]).join(""), c = [..."abcde"].filter(() => r(0, 1)); if (!c.length) c.push("b"); return [s, c.join(""), arr(c.length, () => r(-9, 6))];
  },
  code: [
    ["giá[chữ] = vị trí trong bảng chữ cái,     rồi ghi đè theo vals", "value[letter] = place in the alphabet,     then overwrite from vals"],
    ["đang có = 0,     tốt = 0", "current = 0,     best = 0"],
    ["với mỗi chữ c trong s:", "for each letter c in s:"],
    ["    đang có = max(0,   đang có + giá[c])          (âm thì bỏ hết)", "    current = max(0,   current + value[c])          (drop it if negative)"],
    ["    tốt = max(tốt,   đang có)", "    best = max(best,   current)"],
    ["trả về tốt", "return best"],
  ],

  record([s, H, Z]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 11, val = {}; for (let i = 0; i < 26; i++) val[String.fromCharCode(97 + i)] = i + 1; [...H].forEach((c, i) => { val[c] = Z[i]; }); const V = [...s].slice(0, sm ? n : 0).map((c) => val[c]), T = [], cs = []; let answer = 0, cur = 0, st0 = 0, B = null; for (let i = 0; i < n; i++) { const v = val[s[i]], was = cur, cut = cur + v < 0; cur = Math.max(0, cur + v); if (cut) st0 = i + 1; const up = cur > answer; if (up) { answer = cur; B = [st0, i]; } if (sm) { cs.push(cur); T.push({ i, v, was, cut, cur, up, b: answer, w: cut ? null : [st0, i] }); } } const tot = [...s].reduce((x, c) => x + val[c], 0);
    push(0, ["Đoạn chữ có tổng giá lớn nhất", "The stretch of letters worth most"], ["a = 1, b = 2, …, trừ các chữ được <b>đặt giá riêng</b>. Được chọn đoạn rỗng với giá 0.", "a = 1, b = 2, … except letters with <b>their own price</b>. An empty stretch is worth 0."], {});
    push(0, [`Lớn nhất là ${num(answer)}`, `The largest is ${numE(answer)}`], B ? ["Đoạn xanh lá là đoạn đó.", "The green stretch gives it."] : ["Mọi chữ đều không dương, nên lấy <b>đoạn rỗng</b>.", "No letter is positive, so take <b>the empty stretch</b>."], { val: true, B: sm ? B : null, fin: true });
    push(1, ["Lấy cả chuỗi? Thử mọi đoạn?", "Take it all? Try every stretch?"], tot < answer ? [`Cả chuỗi chỉ được <b>${num(tot)}</b>. Thử mọi đoạn thì tốn O(n²).`, `The whole string is worth just <b>${numE(tot)}</b>. Trying all stretches costs O(n²).`] : ["Ở đây cả chuỗi là tốt nhất, nhưng gặp chữ âm thì khác. Thử mọi đoạn tốn <b>O(n²)</b>.", "Here the whole string is best, but negatives change that. Trying all costs <b>O(n²)</b>."], { val: true });
    push(2, ["Đổi chữ thành số", "Turn letters into numbers"], ["Còn lại là bài quen thuộc: <b>đoạn liền nhau có tổng lớn nhất</b>.", "What remains is a classic: <b>the largest sum of a contiguous stretch</b>."], { val: true, k: 0, lines: [0, 1] });
    T.forEach((t) => push(2, t.cut ? [`${s[t.i]}: ${t.was} ${t.v < 0 ? "−" : "+"} ${Math.abs(t.v)} < 0, bỏ hết`, `${s[t.i]}: ${t.was} ${t.v < 0 ? "−" : "+"} ${Math.abs(t.v)} < 0, drop it`] : [`${s[t.i]}: ${t.was} ${t.v < 0 ? "−" : "+"} ${Math.abs(t.v)} = ${t.cur}`, `${s[t.i]}: ${t.was} ${t.v < 0 ? "−" : "+"} ${Math.abs(t.v)} = ${t.cur}`], t.cut ? ["Mang theo số âm chỉ <b>làm hại</b> phần sau. Bắt đầu lại từ 0.", "Carrying a negative only <b>hurts</b> what follows. Start again from 0."] : t.up ? [`<b>${t.b}</b> là lớn nhất đến giờ.`, `<b>${t.b}</b> is the largest so far.`] : [`Vẫn giữ, lớn nhất là ${t.b}.`, `Keep going; the best stays ${t.b}.`], { val: true, ...t, k: t.i + 1, lines: [2, 3, 4] })); if (!T.length) push(2, ["Đi một lượt", "One pass"], ["Âm thì bỏ, bắt đầu lại.", "If negative, start over."], { lines: [2, 3, 4] });
    end([`Giá lớn nhất: <b>${num(answer)}</b>.`, `The largest worth: <b>${numE(answer)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Đoạn liền nhau tổng lớn nhất? <b>Kadane</b>: tổng âm thì bỏ.", "Largest contiguous sum? <b>Kadane</b>: drop a negative sum."], { val: true, B: sm ? B : null, fin: true, k: n, lines: [5] });
    return { answer, steps, s, sm, V, cs, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, sm, V, cs, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const f = (v) => String(v).replace("-", "−"), k = st.k || 0, w = st.fin ? st.B : st.w, inn = (j) => w && j >= w[0] && j <= w[1], R = [[...s]]; if (st.val) R.push(V.map(f)); if (st.k != null) R.push(cs.map((v, i) => (i < k ? v : ""))); table("t", R, (v, i, j) => (v === "" ? "~" : i === 2 ? (j === st.i ? (st.cut ? "red!" : st.up ? "g2!" : "g1!") : "g4") : inn(j) ? (st.fin || st.up ? "g2" : "g1") + (i ? "" : "!") : i === 1 && V[j] < 0 ? "red" : j === st.i ? "red!" : st.i != null || (st.fin && st.B) ? (i ? "" : "-") : ""), { side: [["chữ", "letter"], ["giá", "value"], ["đang có", "current"]].slice(0, R.length).map((q) => g.t(q)), sw: 56, max: 42, h: 32, size: 14.5 }); if (st.b != null) chips("z", [[`lớn nhất: ${st.b}`, `best: ${st.b}`]], () => (st.up ? "g2!" : "g2"), { size: 13 }); }
    if (st.done) ans([`giá ${out}`, `worth ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
