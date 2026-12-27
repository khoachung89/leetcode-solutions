const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1876, Substrings of Size Three with Distinct Characters. Slide a window of three letters along the string and make three comparisons in each place, the outer pair included. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 4 to 10 letters.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["xyzzaz"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aababcabc"] },
    ex1: { name: ["Chuỗi quá ngắn", "Too short"], input: ["ab"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 10), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    "count = 0",
    "for i in range(2, len(s)):",
    "    a, b, c = s[i-2], s[i-1], s[i]",
    "    if a != b and b != c and a != c:",
    "        count += 1",
    "return count",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, W3 = Array.from({ length: Math.max(0, n - 2) }, (_, i) => s.slice(i, i + 3)), plain = W3.filter((t) => new Set(t).size === 3).length, near = W3.filter((t) => t[0] !== t[1] && t[1] !== t[2]).length, trap = W3.findIndex((t) => t[0] !== t[1] && t[1] !== t[2] && t[0] === t[2]), goods = [], o = { a: -1, got: [] };
    W3.forEach((t, i) => { if (t[0] !== t[1] && t[1] !== t[2] && t[0] !== t[2]) goods.push(i); }); const answer = goods.length; if (answer !== plain) throw new Error("recorded run differs"); const all = goods.map((i) => W3[i]), show = all.slice(0, 6).join(", ") + (all.length > 6 ? ", …" : "");
    push(0, ["Ba chữ liền nhau, đôi một khác nhau", "Three letters in a row, all different"], ["Đếm các đoạn <b>đúng ba chữ</b> mà cả ba chữ đều khác nhau. Hai đoạn giống nhau ở hai chỗ khác nhau vẫn tính là hai.", "Count the runs of <b>exactly three letters</b> with all three different. The same run at two places counts twice."], o);
    push(0, answer ? [`Có ${num(answer)} đoạn`, `There ${answer === 1 ? "is" : "are"} ${numE(answer)}`] : ["Không có đoạn nào", "There are none"], answer ? [`Đó là <b>${show}</b>.`, `${answer === 1 ? "It is" : "They are"} <b>${show}</b>.`] : n < 3 ? [`Chuỗi chỉ có ${n} chữ, chưa đủ ba.`, `The string has only ${n} letter${es(n)}, fewer than three.`] : ["Đoạn ba chữ nào cũng có chữ lặp lại.", "Every run of three repeats a letter."], { ...o, got: all });
    push(1, ["Chỉ so các chữ đứng cạnh nhau?", "Compare only neighbours?"], trap < 0 ? ["Hai chữ cạnh nhau khác nhau là <b>chưa đủ</b>: ở <b>zaz</b>, chữ đầu và chữ cuối vẫn trùng.", "Different neighbours are <b>not enough</b>: in <b>zaz</b> the first and last letters are still the same."] : [`Đoạn <b>${W3[trap]}</b> qua được cả hai phép so, nhưng chữ đầu trùng chữ cuối. Cách này đếm ra <b>${num(near)}</b>, đúng ra là ${num(answer)}.`, `The run <b>${W3[trap]}</b> passes both comparisons, yet its ends are the same. This way counts <b>${numE(near)}</b> instead of ${numE(answer)}.`], { ...o, a: trap, wrong: 1 });
    push(1, ["Ba chữ thì chỉ có ba cặp", "Three letters make only three pairs"], ["So <b>đầu với giữa, giữa với cuối, đầu với cuối</b>. Đoạn dài hơn mới cần bảng đếm chữ.", "Compare <b>first and middle, middle and last, first and last</b>. Only longer runs would need a table of counts."], o);
    push(2, ["Trượt một khung ba chữ", "Slide a frame of three letters"], n < 3 ? ["Chuỗi ngắn hơn ba chữ nên khung không đặt được chỗ nào. Vòng lặp không chạy.", "The string is shorter than three, so the frame fits nowhere. The loop never runs."] : [`Khung đặt được ở <b>${num(n - 2)}</b> chỗ. Số đếm bắt đầu từ 0.`, `The frame fits in <b>${numE(n - 2)}</b> place${es(n - 2)}. The count starts at 0.`], { ...o, k: 0, lines: [0] });
    const got = []; if (n <= 20) W3.forEach((t, i) => { const ok = goods.includes(i); if (ok) got.push(t); const same = t[0] === t[1] ? [["chữ đầu và chữ giữa", "the first and middle letters"], [0, 1]] : t[1] === t[2] ? [["chữ giữa và chữ cuối", "the middle and last letters"], [1, 2]] : [["chữ đầu và chữ cuối", "the first and last letters"], [0, 2]], triple = t[0] === t[1] && t[1] === t[2];
    push(2, ok ? [`${t}: tính, được ${num(got.length)}`, `${t}: counts, now ${numE(got.length)}`] : [`${t}: không tính`, `${t}: does not count`], ok ? ["Cả ba cặp đều khác nhau.", "All three pairs differ."] : triple ? [`Cả ba chữ đều là <b>${t[0]}</b>.`, `All three letters are <b>${t[0]}</b>.`] : [`Trùng nhau: ${same[0][0]} đều là <b>${t[same[1][0]]}</b>.`, `A repeat: ${same[0][1]} are both <b>${t[same[1][0]]}</b>.`], { a: i, ok, dup: ok ? [] : triple ? [0, 1, 2] : same[1], k: got.length, got: [...got], lines: ok ? [1, 2, 3, 4] : [1, 2, 3] }); }); else push(2, ["Trượt hết chuỗi", "Slide to the end"], [`Được ${num(answer)} đoạn.`, `The count is ${numE(answer)}.`], { ...o, k: answer, lines: [1, 2, 3, 4] });
    end([answer ? `Có <b>${num(answer)}</b> đoạn: ${show}.` : "Có <b>0</b> đoạn.", answer ? `The count is <b>${numE(answer)}</b>: ${show}.` : "The count is <b>0</b>."], ["Mỗi chỗ ba phép so: <b>O(n)</b>, không tốn thêm bộ nhớ.", "Three comparisons per place: <b>O(n)</b>, with no extra memory."], ["Kích thước <b>cố định và nhỏ</b> thì so trực tiếp là đủ. Nếu độ dài là k bất kỳ, hãy dùng cửa sổ trượt kèm bảng đếm.", "When the size is <b>fixed and small</b>, compare directly. For any length k, use a sliding window with a table of counts."], { ...o, got: all, k: answer, lines: [5] });
    return { answer, steps, s };
  },

  draw(st, g, { s, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 8;
    const R = cells("a", [...s], (v, i) => { const j = i - st.a; if (st.a < 0) return "g0"; if (j < 0 || j > 2) return "soft"; if (st.wrong) return j === 1 ? "g0" : "red#"; return st.ok ? "g2#" : st.dup.includes(j) ? "red#" : "g0"; }, { h: 42, max: 50, size: 20 });
    if (st.a >= 0) g.box("wn", R.X(st.a + 1), R.y, 3 * R.c + 3, 52, { t: "", r: 9, c: st.wrong || !st.ok ? "red" : "g2", fill: "none", on: true, layer: 0 });
    y += 6;
    if (st.k !== undefined) note("k", [`đã đếm: ${st.k}`, `count so far: ${st.k}`], { size: 15, bold: true, c: "ink" });
    if (st.got.length) chips("g", st.got, () => "g2", { size: 16, min: 50 });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
