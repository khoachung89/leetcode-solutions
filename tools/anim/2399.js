const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2399, Check Distances Between Same Letters. Remember where each letter first appeared. At its second appearance the number of letters in between is j − i − 1, and it must match the table. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 3 to 5 letter pairs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abaccb", [1, 3, 0, 5, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]] },
    ex1: { name: ["Có một chữ sai", "One letter is wrong"], input: ["abcabc", [2, 2, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]] },
    ex2: { name: ["Lồng vào nhau", "Nested letters"], input: ["zyxxyz", [9, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const L = "abcdefgh".split("").sort(() => Math.random() - .5).slice(0, r(3, 5)), s = [...L, ...L].sort(() => Math.random() - .5).join(""), D = arr(26, () => r(0, 6)); for (const c of L) D[c.charCodeAt(0) - 97] = s.lastIndexOf(c) - s.indexOf(c) - 1; if (r(0, 2) === 0) D[L[0].charCodeAt(0) - 97]++; return [s, D];
  },
  code: [
    "first = [-1] * 26",
    "for i, ch in enumerate(s):",
    "    c = ord(ch) - ord(\"a\")",
    "    if first[c] == -1:",
    "        first[c] = i",
    "    elif i - first[c] - 1 != distance[c]:",
    "        return False",
    "return True",
  ],

  record([s, D]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const L = [...new Set(s)].sort(), at = (c) => c.charCodeAt(0) - 97, plain = L.every((c) => { let n = 0; for (let k = s.indexOf(c) + 1; s[k] !== c; k++) n++; return n === D[at(c)]; });
    const F = {}, M = {}, bad0 = L.find((c) => s.lastIndexOf(c) - s.indexOf(c) - 1 !== D[at(c)]), c0 = s[0], a0 = 0, b0 = s.lastIndexOf(c0), need = D[at(c0)], unused = D.findIndex((v, i) => v && !L.includes(String.fromCharCode(97 + i)));
    const snap = () => ({ F: { ...F }, M: { ...M } }), mid = (n) => (n === 1 ? "1 letter" : `${n} letters`);
    push(0, ["Khoảng cách giữa hai chữ giống nhau", "The gap between two equal letters"], ["Mỗi chữ có mặt xuất hiện <b>đúng hai lần</b>. Bảng nói phải có bao nhiêu ký tự <b>nằm giữa</b> hai lần đó. Kiểm tra xem chuỗi có đúng bảng không.", "Every letter present appears <b>exactly twice</b>. The table says how many letters must lie <b>between</b> the two. Check whether the string agrees."], { i: -1 });
    push(0, plain ? ["Mọi chữ đều khớp: true", "Every letter agrees: true"] : [`Chữ ${bad0} không khớp: false`, `Letter ${bad0} does not agree: false`], plain ? [unused >= 0 ? `Chữ ${String.fromCharCode(97 + unused)} có số ${D[unused]} trong bảng nhưng không có trong chuỗi, nên <b>bỏ qua</b>.` : "Chữ không có trong chuỗi thì bỏ qua.", unused >= 0 ? `The table gives ${D[unused]} for ${String.fromCharCode(97 + unused)}, but that letter is not in the string, so <b>ignore it</b>.` : "Letters that are not in the string are ignored."] : ["Chỉ một chữ sai là cả chuỗi sai.", "One wrong letter makes the whole string wrong."], { i: -1 });
    push(1, [`Lấy hiệu hai vị trí: ${b0} − ${a0} = ${b0}?`, `Subtract the positions: ${b0} − ${a0} = ${b0}?`], [`Hai chữ ${c0} ở vị trí ${a0} và ${b0}, nhưng <b>ở giữa</b> chỉ có ${b0 - 1} ký tự. Lấy ${b0} để so với bảng là <b>lệch một</b>.`, `The two ${c0}'s are at ${a0} and ${b0}, but only ${mid(b0 - 1)} ${b0 === 2 ? "lies" : "lie"} <b>between</b> them. Comparing ${b0} with the table is <b>off by one</b>.`], { i: -1, arc: [a0, b0], n: `${b0} − ${a0} = ${b0}`, bad: true });
    push(1, ["Ở giữa có j − i − 1 ký tự", "Between them: j − i − 1 letters"], ["Khoảng cách chỉ tính được khi gặp <b>lần thứ hai</b>. Lúc đó chỉ cần nhớ <b>lần đầu ở đâu</b>.", "The gap is only known at the <b>second</b> appearance. All we need then is <b>where the first one was</b>."], { i: -1, arc: [a0, b0], n: `${b0} − ${a0} − 1 = ${b0 - 1}`, midOn: true });
    let answer = true; for (let i = 0; i < s.length && answer; i++) { const c = s[i], f = F[c]; if (f === undefined) { F[c] = i; push(2, [`${c} lần đầu ở vị trí ${i}`, `${c} first appears at ${i}`], [`Ghi lại: first[${c}] = <b>${i}</b>.`, `Write it down: first[${c}] = <b>${i}</b>.`], { i, ...snap(), k: c, lines: [1, 2, 3, 4] }); } else { const n = i - f - 1, w = D[at(c)]; M[c] = n; answer = n === w; push(2, answer ? [`${c} gặp lại: ở giữa có ${n}, đúng`, `${c} again: ${n} in between, correct`] : [`${c} gặp lại: ở giữa có ${n}, cần ${w}`, `${c} again: ${n} in between, but ${w} needed`], answer ? [`${i} − ${f} − 1 = <b>${n}</b>, bằng số trong bảng.`, `${i} − ${f} − 1 = <b>${n}</b>, the same as the table.`] : [`${i} − ${f} − 1 = <b>${n}</b> khác <b>${w}</b>. Dừng ngay, trả về false.`, `${i} − ${f} − 1 = <b>${n}</b>, not <b>${w}</b>. Stop at once and return false.`], { i, ...snap(), k: c, arc: [f, i], n: String(n), midOn: true, bad: !answer, lines: answer ? [1, 2, 5] : [1, 2, 5, 6] }); } }
    if (answer !== plain) throw new Error("recorded run differs from counting the letters in between");
    end(answer ? ["Mọi khoảng cách đều đúng: <b>true</b>.", "Every gap is right: <b>true</b>."] : [`Chữ ${bad0 && Object.keys(M).at(-1)} sai khoảng cách: <b>false</b>.`, `The gap of letter ${Object.keys(M).at(-1)} is wrong: <b>false</b>.`], ["Đi một lượt: <b>O(n)</b>. Bảng luôn có 26 ô nên bộ nhớ là <b>O(1)</b>.", "One pass: <b>O(n)</b>. The table always has 26 slots, so memory is <b>O(1)</b>."], ["Cần nối một phần tử với lần gặp trước của nó? <b>Nhớ vị trí trước đó</b> trong bảng. Đếm số phần tử nằm giữa thì nhớ trừ 1.", "Need to link an item with its earlier appearance? <b>Remember its position</b> in a table. When counting what lies between, subtract 1."], { i: -1, ...snap() });
    return { answer, steps, s, L, D };
  },

  draw(st, g, { s, L, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 44; const A = st.arc, R = cells("a", [...s], (v, i) => (A && (i === A[0] || i === A[1]) ? (st.bad ? "red#" : st.part === 2 ? "g2#" : "g1#") : A && st.midOn && i > A[0] && i < A[1] ? "g1" : i === st.i ? "g1#" : i < st.i ? "g0" : st.i < 0 ? "g0" : "line"), { max: 46 });
    if (A) { const top = R.y - R.h / 2 - 3; g.line("arc", R.X(A[0]), top, R.X(A[1]), top, { c: st.bad ? "red" : "g1", w: 2.4, bend: 18 }); g.text("arn", Math.max(50, Math.min(W - 50, (R.X(A[0]) + R.X(A[1])) / 2)), top - 31, st.n, { size: 15, bold: true, c: st.bad ? "red" : "g1" }); }
    y += 6; const F = st.F || {}, M = st.M || {}, w = (c) => D[c.charCodeAt(0) - 97];
    table("t", [L, L.map((c) => String(w(c))), L.map((c) => (F[c] === undefined ? "" : String(F[c]))), L.map((c) => (M[c] === undefined ? "" : String(M[c])))], (v, i, j) => { const c = L[j], m = M[c]; if (i === 0) return m === undefined ? (c === st.k ? "g1#" : "g0") : m === w(c) ? "g2#" : "red#"; if (i === 3 && m !== undefined) return m === w(c) ? "g2" : "red"; return i === 2 && c === st.k && m === undefined ? "g1!" : "line"; }, { side: [["chữ", "letter"], ["bảng cho", "required"], ["lần đầu ở", "first at"], ["đo được", "measured"]].map((p) => g.t(p)), sw: 82, max: 50, h: 32 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
