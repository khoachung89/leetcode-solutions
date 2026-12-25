const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3598, Longest Common Prefix Between Adjacent Strings After Removals. Removing one word breaks only two neighboring pairs and creates one new pair across the gap. Everything else comes from the best pair on the left and the best on the right, prepared once. Viewers play, pause, step or scrub, switch language, change speed and try random word lists.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["flower", "flow", "tree", "flame", "flag", "tr"]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["jump", "run", "run", "jump", "run"]] },
    ex1: { name: ["Cặp mới là tốt nhất", "The new pair wins"], input: [["abc", "xyz", "abd"]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => { const p = ["ab", "abc", "b", "ba", "a"][r(0, 4)]; return p + arr(r(1, 3), () => "abc"[r(0, 2)]).join(""); })];
  },
  code: [
    ["cặp[j] = tiền tố chung của từ j và từ j + 1", "pair[j] = common prefix of word j and word j + 1"],
    ["trái = max dồn từ đầu,   phải = max dồn từ cuối", "left = running max from the start,   right = running max from the end"],
    ["với mỗi i bị xóa:", "for each removed i:"],
    ["    a = cặp tốt nhất nằm hẳn bên trái i", "    a = best pair entirely left of i"],
    ["    b = cặp tốt nhất nằm hẳn bên phải i", "    b = best pair entirely right of i"],
    ["    m = tiền tố chung của từ i − 1 và từ i + 1      (cặp mới)", "    m = common prefix of words i − 1 and i + 1      (the new pair)"],
    ["    đáp án[i] = max(a, b, m)", "    answer[i] = max(a, b, m)"],
  ],

  record([L]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = L.length, lc = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; }, P = []; for (let i = 0; i + 1 < n; i++) P.push(lc(L[i], L[i + 1])); const pf = [0], sf = Array(n + 1).fill(0); P.forEach((v, i) => pf.push(Math.max(pf[i], v))); for (let i = n - 2; i >= 0; i--) sf[i] = Math.max(sf[i + 1], P[i]); const T = L.map((_, i) => { const a = i >= 2 ? pf[i - 1] : 0, b = i + 1 < n ? sf[i + 1] : 0, m = i > 0 && i < n - 1 ? lc(L[i - 1], L[i + 1]) : null; return { i, a, b, m, v: Math.max(a, b, m || 0) }; }), answer = T.map((t) => t.v), i0 = Math.min(1, n - 1);
    push(0, ["Hai từ đứng cạnh nhau giống đầu tới đâu?", "How far do neighboring words agree?"], ["Số bên phải là độ dài <b>tiền tố chung</b> của mỗi cặp kề nhau.", "The number on the right is the <b>common prefix</b> length of each neighboring pair."], { p: true });
    push(0, ["Xóa thử từng từ", "Remove each word in turn"], [`Với mỗi từ bị xóa, tìm cặp kề giống nhau nhiều nhất còn lại. Kết quả: <b>[${answer.slice(0, 12).join(", ")}]</b>.`, `For each removed word, find the best remaining neighboring pair. The result: <b>[${answer.slice(0, 12).join(", ")}]</b>.`], { p: true, an: n });
    push(1, ["Dựng lại danh sách mỗi lần?", "Rebuild the list each time?"], ["So lại mọi cặp cho mỗi từ bị xóa: với 100.000 từ thì <b>quá chậm</b>.", "Comparing every pair again for each removal is <b>too slow</b> with 100,000 words."], { p: true });
    push(1, ["Chỉ cần bỏ hai cặp bị mất?", "Just drop the two broken pairs?"], ["Chưa đủ! Hai từ hai bên giờ <b>đứng cạnh nhau</b> và tạo thành cặp mới.", "Not enough! The two words around the gap <b>now touch</b> and form a new pair."], { p: true, i: i0, m: T[i0].m });
    push(2, ["Tính sẵn tốt nhất từ hai phía", "Prepare the best from both sides"], ["Max dồn từ trên xuống và từ dưới lên cho ngay hai phần <b>không bị ảnh hưởng</b>.", "Running maxima from the top and the bottom give the two <b>untouched</b> parts at once."], { p: true, an: 0, lines: [0, 1] });
    T.slice(0, 12).forEach((t) => push(2, [`Xóa "${L[t.i].slice(0, 14)}": ${t.v}`, `Remove "${L[t.i].slice(0, 14)}": ${t.v}`], [`Bên trên ${t.a}, bên dưới ${t.b}${t.m == null ? "" : `, cặp mới ${t.m}`}. Lớn nhất: <b>${t.v}</b>.`, `Above ${t.a}, below ${t.b}${t.m == null ? "" : `, new pair ${t.m}`}. The largest: <b>${t.v}</b>.`], { p: true, i: t.i, m: t.m, a: t.a, b: t.b, an: t.i + 1, lines: [2, 3, 4, 5, 6] }));
    end([`Kết quả: <b>[${answer.slice(0, 12).join(", ")}]</b>.`, `The result: <b>[${answer.slice(0, 12).join(", ")}]</b>.`], ["Mỗi từ chỉ bị so vài lần: <b>tuyến tính theo tổng số chữ</b>.", "Each word is compared a few times: <b>linear in the total letters</b>."], ["Xóa từng phần tử? Hỏi <b>cái gì thật sự thay đổi</b>, phần còn lại lấy từ max hai phía.", "Removing one item at a time? Ask <b>what really changes</b>; the rest comes from both-side maxima."], { p: true, an: n, lines: [6] });
    return { answer, steps, L, P, n };
  },

  draw(st, g, { L, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const mx = Math.min(14, Math.max(...L.map((w) => w.length))), rw = 118, c = Math.min(28, (W - rw) / mx), h = 26, rh = 40, tw = mx * c + rw, x0 = (W - tw) / 2, y0 = y + 32, Y = (i) => y0 + i * rh; if (st.an != null) g.text("ah", x0 + tw - 24, y + 8, ["kết quả", "result"], { size: 13 });
    const hi = {}; L.forEach((w, i) => { hi[i] = 0; }); if (st.i == null) P.forEach((v, j) => { hi[j] = Math.max(hi[j], v); hi[j + 1] = Math.max(hi[j + 1], v); }); else if (st.m) { hi[st.i - 1] = st.m; hi[st.i + 1] = st.m; }
    L.forEach((w, i) => { [...w.slice(0, mx)].forEach((ch, j) => g.box(`c${i}_${j}`, x0 + (j + .5) * c, Y(i), c - 4, h, { t: ch, size: Math.min(15, c * .6), bold: true, r: 4, ...look(i === st.i ? "red~" : j < hi[i] ? (st.i != null ? "g1" : "g0") : "") })); if (st.an != null) g.box("an" + i, x0 + tw - 24, Y(i), 34, h, { t: i < st.an ? answer[i] : "", size: 15, bold: true, r: 5, ...look(i === st.i ? "g2!" : i < st.an ? "g2" : "") }); });
    const bx = x0 + mx * c + 8; P.forEach((v, j) => { const br = st.i != null && (j === st.i || j === st.i - 1), best = st.i != null && !br && ((j < st.i - 1 && v === st.a) || (j > st.i && v === st.b)) && v === answer[st.i] && v > 0; g.line("b" + j, bx, Y(j) + 6, bx, Y(j + 1) - 6, { c: br ? "line" : best ? "g2" : "g0", w: 3, dash: br, bend: 5 }); g.box("p" + j, bx + 20, (Y(j) + Y(j + 1)) / 2, 22, 22, { t: v, size: 14, bold: true, r: 5, edge: 0, ...look(br ? "-" : best ? "g2!" : "g0") }); });
    if (st.m != null && st.i != null) { g.line("nw", bx + 2, Y(st.i - 1), bx + 2, Y(st.i + 1), { c: "g1", w: 3, layer: 2 }); g.box("nt", bx + 20, Y(st.i), 24, 24, { t: st.m, size: 15, bold: true, r: 5, layer: 2, ...look("g1!") }); }
    y = y0 + (n - 1) * rh + h / 2 + 8; if (st.m != null) note("n", ["cam: cặp mới qua chỗ trống", "orange: the new pair across the gap"], { size: 13 }); if (st.done) ans(`[${answer.slice(0, 12).join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
