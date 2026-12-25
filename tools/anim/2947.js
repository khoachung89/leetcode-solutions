const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2947, Count Beautiful Substrings I. Fix the start and stretch the end one letter at a time, updating two counters instead of recounting. A block counts when it has as many vowels as consonants and their product is divisible by k. Viewers play, pause, step or scrub, switch language, change speed and try random short words and a small k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["cabeydia", 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["baeyh", 2] },
    ex1: { name: ["Không có nguyên âm nào", "No vowel at all"], input: ["bcdf", 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => "aebci"[r(0, 4)]).join(""), r(1, 5)];
  },
  code: [
    ["với mỗi chỗ bắt đầu i:", "for each start i:"],
    ["    v = 0,     c = 0          (số nguyên âm, số phụ âm)", "    v = 0,     c = 0          (vowels, consonants)"],
    ["    với mỗi chỗ kết thúc j từ i sang phải:", "    for each end j from i to the right:"],
    ["        chữ j là nguyên âm:   v += 1,     không thì c += 1", "        letter j is a vowel:   v += 1,     else c += 1"],
    ["        v = c và v × c chia hết cho k:   đếm += 1", "        v = c and v × c is divisible by k:   count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 11, vw = (q) => "aeiou".includes(q), T = []; let answer = 0; for (let i = 0; i < n; i++) { let v = 0, c = 0, h = 0, e = 0; const R = Array(n).fill(null), F = Array(n).fill(0); for (let j = i; j < n; j++) { if (vw(s[j])) v++; else c++; if (sm) R[j] = `${v}/${c}`; if (v === c) { if (v * c % k === 0) { answer++; h++; F[j] = 2; } else { e++; F[j] = 1; } } } if (sm && i < n - 1) T.push({ i, R, F, h, e, t: answer }); }
    const nv = [...s].filter(vw).length;
    push(0, ["Đếm chuỗi con đẹp", "Count beautiful substrings"], [`Số nguyên âm v <b>bằng</b> số phụ âm c, và v × c <b>chia hết cho ${num(k)}</b>.`, `As many vowels v <b>as</b> consonants c, and v × c <b>divisible by ${numE(k)}</b>.`], { cl: true });
    push(0, [`Có ${num(answer)} chuỗi`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`], [`Cả từ có ${num(nv)} nguyên âm và ${num(n - nv)} phụ âm.`, `The word has ${numE(nv)} vowel${es(nv)} and ${numE(n - nv)} consonant${es(n - nv)}.`], { cl: true });
    push(1, ["Đếm lại nguyên âm cho mỗi chuỗi con?", "Recount vowels for each substring?"], ["Với 1000 chữ là <b>O(n³)</b>, khoảng một tỉ phép tính.", "For 1000 letters that is <b>O(n³)</b>, about a billion steps."], { cl: true });
    push(2, ["Thêm một chữ, cập nhật một bộ đếm", "One more letter, one counter changes"], ["Cố định chỗ bắt đầu rồi <b>kéo dài dần</b>: mỗi chuỗi con chỉ tốn O(1).", "Fix the start and <b>stretch</b>: each substring costs O(1)."], { cl: true, lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`Bắt đầu ở ${t.i}: thêm ${t.h}`, `Start at ${t.i}: ${t.h} more`], [`${t.h + t.e ? `Cân bằng <b>${t.h + t.e}</b> chỗ${t.e ? `, trong đó ${t.e} chỗ tích không chia hết cho ${k}` : ""}.` : "Không chỗ nào cân bằng."}`, `${t.h + t.e ? `Balanced at <b>${t.h + t.e}</b> end${es(t.h + t.e)}${t.e ? `; at ${t.e} of them the product fails for ${k}` : ""}.` : "It is never balanced."}`], { cl: true, ...t, lines: [0, 1, 2, 3, 4] })); if (!sm) push(2, ["Làm vậy với mọi chỗ bắt đầu", "Do this for every start"], [`${num(n)} chỗ bắt đầu.`, `${numE(n)} starts.`], { lines: [0, 1, 2, 3, 4] });
    end([`Có <b>${num(answer)}</b> chuỗi con đẹp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> beautiful substring${es(answer)}.`], ["Mỗi chuỗi con O(1): <b>O(n²)</b>.", "O(1) per substring: <b>O(n²)</b>."], ["Đoạn dài thêm một phần tử thì <b>cập nhật</b>, đừng tính lại. Chuỗi dài hơn cần tổng dồn.", "When a block grows by one, <b>update</b> instead of recomputing. Longer strings need prefix sums."], { cl: true, lines: [5] });
    return { answer, steps, s, k, sm, n, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, k, sm, n, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(word too long to draw)"]); else { const vw = (q) => "aeiou".includes(q), c0 = Math.min(46, (W - 14) / n); cells("a", [...s], (q, i) => (vw(q) ? "g1" : "g0") + (st.i != null ? (i < st.i ? "-" : i === st.i ? "!" : "") : ""), { max: 46 }); if (st.R) { note("rn", ["nguyên âm / phụ âm, khi kết thúc ở mỗi chỗ:", "vowels / consonants, ending at each place:"], { size: 12.5 }); cells("r", st.R.map((v) => (v === null ? "" : v)), (v, j) => (v === "" ? "-" : st.F[j] === 2 ? "g2#" : st.F[j] ? "red" : ""), { max: 46, h: 30, size: 15, idx: false }); } }
    chips("z", [[`k = ${k}`, `k = ${k}`], ["cam: nguyên âm", "orange: vowels"], ...(st.t != null ? [[`đếm: ${st.t}`, `count: ${st.t}`]] : [])], (_, i) => ["soft", "g1", "g4"][i], { size: 13 });
    if (st.done) ans([`${out} chuỗi`, outE]);
    g.text("floor", 0, y, "");
  },
};
