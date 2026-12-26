const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3541, Find Most Frequent Vowel and Consonant. Count the letters once, then take the largest count among the vowels and the largest among the consonants. Each group has its own winner. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 6 to 10 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["littlest"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["successes"] },
    ex1: { name: ["Không có phụ âm", "No consonants"], input: ["aeiaeia"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const p = "aeiocstb"; return [arr(r(6, 10), () => p[r(0, 7)]).join("")];
  },
  code: [
    "count = Counter(s)",
    "vowel = consonant = 0",
    "for ch, c in count.items():",
    "    if ch in \"aeiou\":",
    "        vowel = max(vowel, c)",
    "    else:",
    "        consonant = max(consonant, c)",
    "return vowel + consonant",
  ],

  record([S]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const isV = (c) => "aeiou".includes(c), ab = [...new Set(S)], cnt = {}; for (const c of S) cnt[c] = (cnt[c] || 0) + 1;
    const top = (f) => ab.filter(f).reduce((b, c) => (b === null || cnt[c] > cnt[b] ? c : b), null), v = top(isV), c = top((x) => !isV(x)), a = v ? cnt[v] : 0, b = c ? cnt[c] : 0;
    const run = (re) => { const t = [...S].filter((x) => re.test(x)).sort().join(""); return Math.max(0, ...(t.match(/(.)\1*/g) || []).map((x) => x.length)); }, answer = run(/[aeiou]/) + run(/[^aeiou]/);
    if (a + b !== answer) throw new Error("counting differs from sorted runs");
    const srt = [...ab].sort((x, z) => cnt[z] - cnt[x]), t2 = srt.slice(0, 2), nv = t2.reduce((s, x) => s + cnt[x], 0), q = (x) => `“${x}”`, both = t2.length === 2 && isV(t2[0]) === isV(t2[1]), V = ab.filter(isV), C = ab.filter((x) => !isV(x));
    push(0, ["Nguyên âm và phụ âm hay gặp nhất", "The most common vowel and consonant"], ["Nguyên âm là <b>a, e, i, o, u</b>; các chữ còn lại là phụ âm. Cộng số lần của chữ hay gặp nhất ở <b>mỗi nhóm</b>.", "The vowels are <b>a, e, i, o, u</b>; all other letters are consonants. Add the count of the most common letter in <b>each group</b>."], { m: 0 });
    push(0, [`${a} + ${b} = ${answer}`, `${a} + ${b} = ${answer}`], [`${v ? `Nguyên âm ${q(v)} có ${a} lần` : "Không có nguyên âm: 0"}. ${c ? `Phụ âm ${q(c)} có ${b} lần` : "Không có phụ âm: 0"}.`, `${v ? `The vowel ${q(v)} appears ${a === 1 ? "once" : a + " times"}` : "There are no vowels: 0"}. ${c ? `The consonant ${q(c)} appears ${b === 1 ? "once" : b + " times"}` : "There are no consonants: 0"}.`], { m: 0, win: [v, c] });
    push(1, ["Lấy hai chữ hay gặp nhất?", "Take the two most common letters?"], nv !== answer && both ? [`${t2.map(q).join(" và ")} cho ${t2.map((x) => cnt[x]).join(" + ")} = <b>${nv}</b>, sai. Cả hai đều là <b>${isV(t2[0]) ? "nguyên âm" : "phụ âm"}</b>.`, `${t2.map(q).join(" and ")} give ${t2.map((x) => cnt[x]).join(" + ")} = <b>${nv}</b>, which is wrong. Both are <b>${isV(t2[0]) ? "vowels" : "consonants"}</b>.`] : ["Ở đây tổng tình cờ vẫn đúng. Nhưng hai chữ đó có thể cùng là <b>phụ âm</b>, như t và l trong “littlest”.", "Here the sum happens to be right. But both letters may be <b>consonants</b>, like t and l in “littlest”."], { m: 0, bad: nv !== answer && both ? t2 : [] });
    push(1, ["Đếm một lần, xét riêng hai nhóm", "Count once, then hold two contests"], ["Mỗi nhóm có <b>chữ thắng của riêng mình</b>. Nhóm không có chữ nào thì tính là 0.", "Each group has <b>its own winner</b>. A group with no letters counts as 0."], { m: 0 });
    const cc = {}; push(2, ["Hai nhóm, chưa đếm gì", "Two groups, nothing counted yet"], ["Đọc chuỗi từ trái sang phải.", "Read the string from left to right."], { m: 1, i: -1, n: {}, lines: [0] });
    if (S.length <= 12) [...S].forEach((x, i) => { cc[x] = (cc[x] || 0) + 1; push(2, [`${q(x)}: đếm được ${cc[x]}`, `${q(x)}: count is now ${cc[x]}`], isV(x) ? ["Vào nhóm <b>nguyên âm</b>.", "It goes to the <b>vowels</b>."] : ["Vào nhóm <b>phụ âm</b>.", "It goes to the <b>consonants</b>."], { m: 1, i, n: { ...cc }, lines: [0] }); });
    push(2, [`Nguyên âm: lớn nhất là ${a}`, `Vowels: the largest is ${a}`], [v ? `Chữ ${q(v)} thắng${V.some((x) => x !== v && cnt[x] === a) ? " (có chữ khác bằng nó, không sao)" : ""}.` : "Nhóm này trống, nên là 0.", v ? `The letter ${q(v)} wins${V.some((x) => x !== v && cnt[x] === a) ? " (another one ties with it, which is fine)" : ""}.` : "This group is empty, so it is 0."], { m: 1, i: S.length, n: cnt, win: [v], lines: [1, 2, 3, 4] });
    push(2, [`Phụ âm: lớn nhất là ${b}`, `Consonants: the largest is ${b}`], [c ? `Chữ ${q(c)} thắng${C.some((x) => x !== c && cnt[x] === b) ? " (có chữ khác bằng nó, không sao)" : ""}.` : "Nhóm này trống, nên là 0.", c ? `The letter ${q(c)} wins${C.some((x) => x !== c && cnt[x] === b) ? " (another one ties with it, which is fine)" : ""}.` : "This group is empty, so it is 0."], { m: 1, i: S.length, n: cnt, win: [v, c], lines: [2, 5, 6] });
    end([`${a} + ${b} = <b>${answer}</b>.`, `${a} + ${b} = <b>${answer}</b>.`], ["Đếm một lượt rồi xem nhiều nhất 26 chữ: <b>O(n)</b>.", "One counting pass, then at most 26 letters to look at: <b>O(n)</b>."], ["Đề chia dữ liệu thành <b>nhóm</b>? Giữ một giá trị lớn nhất <b>riêng cho từng nhóm</b>, bắt đầu từ 0.", "Does the problem split the data into <b>groups</b>? Keep a <b>separate maximum per group</b>, starting at 0."], { m: 1, i: S.length, n: cnt, win: [v, c] });
    return { answer, steps, S, a, b, V, C, mx: Math.max(...Object.values(cnt)) };
  },

  draw(st, g, { S, a, b, V, C, mx, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const win = st.win || [], bad = st.bad || [], vow = (x) => "aeiou".includes(x), base = (x) => (vow(x) ? "g3" : "g0");
    cells("a", [...S], (x, i) => (bad.includes(x) ? "red#" : win.includes(x) ? "g2#" : st.m === 1 && i === st.i ? "g1!" : st.m === 1 && i > st.i ? "line" : base(x)), { max: 44, h: 36, idx: false });
    y += 8;
    if (!st.m) note("lg", ["tím: nguyên âm, xanh dương: phụ âm", "purple: vowels, blue: consonants"], { size: 13.5 });
    else { const hw = W / 2, u = Math.min(18, (hw - 74) / mx), top = y; [[V, 0, ["nguyên âm", "vowels"]], [C, 1, ["phụ âm", "consonants"]]].forEach(([L, s, h]) => { const x0 = s * hw + 6; g.text("h" + s, x0, top + 6, h, { size: 13.5, bold: true, a: "start", c: s ? "g0" : "g3" }); L.forEach((x, i) => { const f = st.n[x] || 0, yy = top + 34 + i * 31, c = win.includes(x) ? "g2" : base(x), now = st.i >= 0 && S[st.i] === x; g.box("v" + x, x0 + 14, yy, 28, 25, { t: x, size: 16, bold: true, r: 6, c: f ? (now ? "g1" : c) : "line", on: now || win.includes(x) }); for (let j = 0; j < f; j++) g.box("q" + x + j, x0 + 35 + (j + .5) * u, yy, u - 3, u - 3, { t: "", r: 3, c, fill: "solid" }); if (f) g.text("n" + x, x0 + 42 + f * u, yy, f, { size: 14.5, bold: true, a: "start", c: win.includes(x) ? "g2" : "ink" }); }); if (!L.length) g.text("e" + s, x0, top + 32, ["(không có)", "(none)"], { size: 14, a: "start" }); }); y = top + 24 + Math.max(V.length, C.length, 1) * 31; }
    if (st.done) ans(`${a} + ${b} = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
