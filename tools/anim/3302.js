const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3302, Find the Lexicographically Smallest Valid Sequence. Smallest in dictionary order means grabbing the earliest index every time, as long as the rest can still be finished. A sweep from the right tells in advance how much of the ending fits after each position. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of short words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["baxcabc", "abbc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["bacdc", "abc"] },
    ex1: { name: ["Không ghép được", "No way to fit"], input: ["aaaaaa", "aaabc"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 8), () => "abc"[r(0, 2)]).join(""), arr(r(2, 4), () => "abc"[r(0, 2)]).join("")];
  },
  code: [
    ["đuôi[i] = phần cuối dài nhất của từ 2 khớp được trong từ 1 kể từ i", "tail[i] = longest ending of word 2 that fits in word 1 from i on"],
    ["với mỗi vị trí i của từ 1,   đang cần chữ thứ j của từ 2:", "for each position i of word 1,   needing letter j of word 2:"],
    ["    hai chữ giống nhau:   lấy i,   j += 1", "    the letters match:   take i,   j += 1"],
    ["    khác nhau,   chưa sai lần nào,   đuôi[i + 1] ≥ số chữ còn lại sau j:", "    they differ,   no mismatch used,   tail[i + 1] ≥ letters left after j:"],
    ["        lấy i   (dùng lượt sai duy nhất),   j += 1", "        take i   (spending the one mismatch),   j += 1"],
    ["đủ chữ thì trả về các vị trí đã lấy,   thiếu thì trả về []", "return the taken positions if complete,   else []"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = a.length, m = b.length, F = new Int32Array(n + 1); let j = m - 1; for (let i = n - 1; i >= 0; i--) { if (j >= 0 && a[i] === b[j]) j--; F[i] = m - 1 - j; } const sm = n <= 10 && m <= 8, T = [], R = []; let us = -1; j = 0; for (let i = 0; i < n && j < m; i++) { const nd = m - j - 1, o = { i, j, c: a[i], d: b[j], nd, f: F[i + 1], u0: us >= 0 }; if (a[i] === b[j]) { R.push(i); j++; o.ok = 1; } else if (us < 0 && F[i + 1] >= nd) { R.push(i); us = j; j++; o.ok = 2; } if (sm) T.push({ ...o, R: [...R], us }); } const answer = j === m ? R : [], sh = (t) => (t.length > 10 ? num(t.length) + "…" : t.join(", ")), FF = [...F], fus = answer.length ? us : -1;
    push(0, ["Chọn các vị trí tăng dần ghép thành từ 2", "Pick rising positions that spell word 2"], ["Được phép <b>sai nhiều nhất một chữ</b>. Trong mọi cách, tìm dãy vị trí nhỏ nhất theo thứ tự từ điển.", "<b>At most one letter</b> may be wrong. Of all ways, find the smallest list of positions in dictionary order."], {});
    push(0, answer.length ? [`Dãy nhỏ nhất: [${sh(answer)}]`, `The smallest: [${sh(answer)}]`] : ["Không có cách nào", "There is no way"], answer.length ? (fus >= 0 ? [`Chữ thứ ${num(fus + 1)} của từ 2 bị sai (màu cam).`, `Letter ${numE(fus + 1)} of word 2 is wrong (orange).`] : ["Không cần dùng lượt sai nào.", "No mismatch is needed."]) : ["Khi đó trả về mảng rỗng.", "Then we return an empty list."], { R: [...answer], us: fus, res: true });
    push(1, ["Dùng lượt sai ngay khi gặp chữ khác?", "Spend the mismatch at the first difference?"], ["Có thể sau đó <b>không còn ghép nổi phần cuối</b>.", "After that <b>the ending may no longer fit</b>."], {});
    push(1, ["Thử từng chỗ sai rồi kiểm tra lại?", "Try each mismatch and recheck?"], ["Mỗi lần kiểm tra quét cả từ: <b>O(n × m)</b>.", "Each check scans the word: <b>O(n × m)</b>."], {});
    push(2, ["Quét từ phải: phần đuôi khớp được mấy chữ", "Sweep from the right: how much ending fits"], ["Số dưới mỗi ô: bao nhiêu <b>chữ cuối của từ 2</b> khớp đúng được kể từ ô đó.", "Below each cell: how many <b>last letters of word 2</b> fit exactly from there on."], { F: true, R: [], us: -1, lines: [0] });
    T.forEach((t) => push(2, t.ok === 1 ? [`Vị trí ${t.i}: “${t.c}” khớp, lấy luôn`, `Position ${t.i}: “${t.c}” matches, take it`] : t.ok ? [`Vị trí ${t.i}: “${t.c}” ≠ “${t.d}”, vẫn lấy`, `Position ${t.i}: “${t.c}” ≠ “${t.d}”, take it anyway`] : [`Vị trí ${t.i}: “${t.c}” ≠ “${t.d}”, bỏ qua`, `Position ${t.i}: “${t.c}” ≠ “${t.d}”, skip`], t.ok === 1 ? ["Lấy sớm không bao giờ làm hỏng phần sau.", "Taking it early never harms the rest."] : t.ok ? [`Còn ${num(t.nd)} chữ, mà từ ${t.i + 1} trở đi khớp được ${num(t.f)}. <b>Dùng lượt sai</b>.`, `${numE(t.nd)} letter${es(t.nd)} remain, and ${numE(t.f)} fit from ${t.i + 1} on. <b>Spend the mismatch</b>.`] : t.u0 ? ["Lượt sai <b>đã dùng rồi</b>.", "The mismatch is <b>already spent</b>."] : [`Còn ${num(t.nd)} chữ mà từ ${t.i + 1} trở đi chỉ khớp được <b>${num(t.f)}</b>.`, `${numE(t.nd)} letter${es(t.nd)} remain, but only <b>${numE(t.f)}</b> fit from ${t.i + 1} on.`], { ...t, F: true, chk: t.ok !== 1 && !t.u0, lines: t.ok === 1 ? [1, 2] : t.ok ? [1, 3, 4] : [1, 3] })); if (!sm) push(2, ["Đi từ trái, lấy sớm nhất có thể", "Go left to right, taking the earliest"], ["Mỗi vị trí chỉ cần một phép so sánh với đuôi.", "Each position needs one comparison with the tail."], { lines: [1, 2, 3, 4] });
    end(answer.length ? [`Dãy vị trí: <b>[${sh(answer)}]</b>.`, `The positions: <b>[${sh(answer)}]</b>.`] : ["Không ghép đủ: <b>[]</b>.", "It cannot be completed: <b>[]</b>."], ["Một lượt từ phải, một lượt từ trái: <b>O(n)</b>.", "One sweep from the right, one from the left: <b>O(n)</b>."], ["Tham lam cần biết “phần sau còn kịp không”? <b>Tính trước từ phải sang</b>.", "Greedy needs to know “can the rest still fit”? <b>Precompute it from the right</b>."], { R: [...answer], us: fus, res: true, lines: [5] });
    return { answer, steps, a, b, FF, sm };
  },

  draw(st, g, { a, b, FF, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(từ quá dài để vẽ)", "(words too long to draw)"]); else { const n = a.length, m = b.length, R = st.R || [], c = Math.min(38, (W - 64) / n - 4), d = c + 4, X = (i) => W / 2 + 18 + (i - (n - 1) / 2) * d, Z = (j) => W / 2 + 18 + (j - (m - 1) / 2) * d, y1 = y + 18, y2 = y + 98; g.text("l2", X(0) - c / 2 - 24, y1, ["từ 2", "word 2"], { size: 12.5 }); g.text("l1", X(0) - c / 2 - 24, y2, ["từ 1", "word 1"], { size: 12.5 }); R.forEach((i, j) => g.line("m" + j, Z(j), y1 + 17, X(i), y2 - 17, { c: j === st.us ? "g1" : "g2", w: i === st.i ? 5 : 3 }));
    [...b].forEach((ch, j) => g.box("b" + j, Z(j), y1, c, 32, { t: ch, size: 17, bold: true, r: 6, ...look(j < R.length ? (j === st.us ? "g1!" : "g2") : j === st.j ? "g3!" : "") })); [...a].forEach((ch, i) => { const q = R.indexOf(i); g.box("a" + i, X(i), y2, c, 32, { t: ch, size: 17, bold: true, r: 6, ...look(q >= 0 ? (q === st.us ? "g1" : "g2") + "!" : i === st.i ? "red!" : st.i != null && i < st.i ? "-" : "") }); g.text("i" + i, X(i), y2 + 25, i, { size: 12.5 }); }); y = y2 + 36;
    if (st.F) { g.text("lf", X(0) - c / 2 - 24, y + 13, ["đuôi", "tail"], { size: 12.5 }); for (let i = 0; i < n; i++) g.box("f" + i, X(i), y + 13, c, 24, { t: FF[i], size: 14, bold: true, r: 5, ...look(st.chk && i === st.i + 1 ? "g0!" : "g0") }); y += 32; } if (R.length || st.res) note("n", ["cam: chữ được phép sai", "orange: the allowed mismatch"], { size: 13 }); }
    if (st.done) ans(answer.length > 10 ? ["xong", "done"] : `[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
