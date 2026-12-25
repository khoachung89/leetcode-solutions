const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 984, String Without AAA or BBB. The letter with more copies left is the dangerous one. Use it whenever you may; only after two in a row does the other letter have to step in. Viewers play, pause, step or scrub, switch language, change speed and try random small numbers of a and b.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [6, 3] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [4, 1] },
    ex1: { name: ["Nhiều b hơn", "More of b"], input: [2, 5] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    for (;;) { const a = r(0, 7), b = r(0, 7); if (a + b && Math.max(a, b) <= 2 * Math.min(a, b) + 2) return [a, b]; }
  },
  code: [
    ["trong khi còn chữ:", "while letters are left:"],
    ["    hai chữ cuối giống nhau:     phải viết chữ kia", "    the last two are the same:     the other letter must follow"],
    ["    nếu không:     viết chữ còn nhiều hơn", "    otherwise:     write the letter with more left"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = [], o = []; let x = a, z = b; while (x || z) { const f = o.length > 1 && o.at(-1) === o.at(-2), wa = f ? o.at(-1) === "b" : x >= z, tie = x === z; const c = wa ? "a" : "b"; T.push({ c, f, x, z, tie }); o.push(c); if (wa) x--; else z--; } const answer = o.join(""); if (/aaa|bbb/.test(answer) || o.filter((c) => c === "a").length !== a || o.length !== a + b) throw new Error("run"); const n = a + b, sm = n <= 14, mi = Math.min(a, b), hi = a >= b ? "a" : "b", lo = hi === "a" ? "b" : "a", nv = (hi + lo).repeat(mi) + hi.repeat(Math.abs(a - b)), bad = /aaa|bbb/.test(nv);
    push(0, [`Xếp ${num(a)} chữ a và ${num(b)} chữ b`, `Arrange ${numE(a)} × a and ${numE(b)} × b`], ["Dùng hết các chữ, nhưng <b>không có ba chữ giống nhau đứng liền</b>. Cách nào cũng được, đề bảo đảm là có.", "Use all letters, with <b>no three equal ones in a row</b>. Any way will do, and one always exists."], { k: 0 });
    push(0, sm ? [`Ví dụ: ${answer || "chuỗi rỗng"}`, `For example: ${answer || "the empty string"}`] : ["Có thể có nhiều đáp án", "There may be many answers"], ["Chuỗi nào hợp lệ cũng được chấp nhận.", "Every valid string is accepted."], { k: n });
    push(1, ["Viết xen kẽ, phần dư đổ vào cuối?", "Alternate and put the rest at the end?"], sm && bad ? [`Được <b>${nv}</b>: phần dư dồn lại thành ba chữ ${hi} liền nhau. Sai.`, `That gives <b>${nv}</b>: the rest piles up into three ${hi}'s in a row. Wrong.`] : ["Lần này không sao, nhưng khi một chữ nhiều hơn hẳn thì phần dư dồn thành ba chữ liền nhau.", "No harm here, but when one letter has many more copies, the rest makes three in a row."], { k: 0, nv: sm ? nv : null, bad });
    push(2, ["Tiêu chữ còn nhiều hơn trước", "Spend the larger pile first"], ["Chữ còn nhiều là chữ nguy hiểm: để dành thì cuối cùng nó đứng dồn. Cứ viết nó, trừ khi <b>hai chữ cuối đã là nó</b>.", "The larger pile is the danger: saved up, it clumps at the end. Keep writing it, unless <b>the last two letters are it already</b>."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, [`Viết ${t.c}: ${answer.slice(0, i + 1)}`, `Write ${t.c}: ${answer.slice(0, i + 1)}`], t.f ? [`Hai chữ cuối đều là ${t.c === "a" ? "b" : "a"}, <b>buộc phải đổi</b>.`, `The last two are both ${t.c === "a" ? "b" : "a"}, so it <b>must change</b>.`] : t.tie ? [`Còn ${t.x} chữ a và ${t.z} chữ b, bằng nhau: chọn a.`, `${t.x} × a and ${t.z} × b left, equal: choose a.`] : [`Còn ${t.x} chữ a và ${t.z} chữ b: ${t.c} nhiều hơn.`, `${t.x} × a and ${t.z} × b left: ${t.c} has more.`], { k: i + 1, u: i, f: t.f, lines: t.f ? [1] : [2] })); else push(2, ["Lặp lại tới khi hết chữ", "Repeat until no letters are left"], [`${num(n)} chữ.`, `${numE(n)} letters.`], { k: 0, lines: [1, 2] });
    end([sm ? `<b>"${answer}"</b>` : `Chuỗi dài <b>${num(n)}</b> chữ, không có ba chữ liền nhau.`, sm ? `<b>"${answer}"</b>` : `A string of <b>${numE(n)}</b> letters without three in a row.`], ["Mỗi bước viết một chữ: <b>O(a + b)</b>.", "One letter per step: <b>O(a + b)</b>."], ["Tham lam an toàn: <b>dùng thứ nhiều nhất sớm nhất</b>, chỉ đổi khi luật bắt buộc.", "Safe greed: <b>use up what you have most of first</b>, and change only when the rule forces you."], { k: n });
    return { answer, steps, a, b, ch: sm ? [...answer] : [], n, sm, answer };
  },

  draw(st, g, { a, b, ch, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else if (n) { const u = Math.min(38, (W - 12) / Math.max(n, 6)), X = (i) => W / 2 + (i - (n - 1) / 2) * u, s = st.nv ? [...st.nv] : ch, k = st.nv ? n : st.k, y1 = y + 18, py = y1 + 58, tot = { a, b }, used = { a: 0, b: 0 }; for (let i = 0; i < n; i++) { const c = s[i], tr = st.nv && ((s[i - 1] === c && s[i - 2] === c) || (s[i - 1] === c && s[i + 1] === c) || (s[i + 1] === c && s[i + 2] === c)); g.box("s" + i, X(i), y1, u - 3, 34, { r: 6, c: "line", fill: "pane", dash: true, layer: 0 }); if (i < k) { used[c]++; g.box(c + (used[c] - 1), X(i), y1, u - 6, 31, { t: c, size: Math.max(11, Math.min(17, u * 0.5)), bold: true, r: 6, c: tr ? "red" : c === "a" ? "g0" : "g1", fill: "tint", on: st.u === i || !!tr }); } } const v = Math.min(26, (W / 2 - 40) / Math.max(1, a, b)); ["a", "b"].forEach((c, q) => { const l = tot[c] - used[c], x0 = q ? W / 2 + 34 : 26; g.text("l" + c, x0 - 12, py, c, { size: 16, bold: true, c: q ? "g1" : "g0" }); for (let i = used[c]; i < tot[c]; i++) g.box(c + i, x0 + 8 + (i - used[c] + 0.5) * v, py, v - 4, 26, { t: v > 18.5 ? c : "", size: Math.min(14, v * 0.6), r: 5, c: q ? "g1" : "g0", fill: "tint" }); g.text("n" + c, x0 + 8, py + 24, [`còn ${l}`, `${l} left`], { size: 12.5, c: "soft", a: "start" }); }); y = py + 36; } else note("em", ["(không có chữ nào)", "(no letters at all)"]);
    if (st.done && n <= 20) ans([answer || "–", answer || "–"]);
    g.text("floor", 0, y, "");
  },
};
