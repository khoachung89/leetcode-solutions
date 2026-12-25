const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3722, Lexicographically Smallest String After Reverse. There are only n prefixes and n suffixes to reverse, so 2n possible results. Build each one, compare it with the best so far, and keep the smaller. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bcabca"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["dcab"] },
    ex1: { name: ["Đã nhỏ nhất sẵn", "Already the smallest"], input: ["abcd"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["tốt nhất = s", "best = s"],
    ["với k = 1 → n:", "for k = 1 → n:"],
    ["    tốt nhất = min(tốt nhất,  s có k chữ đầu bị đảo)", "    best = min(best,  s with its first k letters reversed)"],
    ["    tốt nhất = min(tốt nhất,  s có k chữ cuối bị đảo)", "    best = min(best,  s with its last k letters reversed)"],
    ["return tốt nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, rv = (x) => [...x].reverse().join(""), C = []; let b = s, bi = null; for (let k = 1; k <= n; k++) for (let e = 0; e < 2; e++) { const c = e ? s.slice(0, n - k) + rv(s.slice(n - k)) : rv(s.slice(0, k)) + s.slice(k), up = c < b, was = b; if (up) { b = c; bi = [k, e]; } C.length < 30 && C.push({ k, e, c, up, b, was }); } const answer = b, R = (q) => (q[1] ? [n - q[0], n - 1] : [0, q[0] - 1]), cut = (x) => (x.length > 14 ? x.slice(0, 14) + "…" : x), mn = [...s].sort()[0], fi = s.indexOf(mn), gd = rv(s.slice(0, fi + 1)) + s.slice(fi + 1), df = (x, y2) => { let i = 0; while (i < n && x[i] === y2[i]) i++; return i; };
    push(0, ["Đảo k chữ đầu hoặc k chữ cuối", "Reverse the first k or the last k letters"], ["Làm <b>đúng một lần</b>, sao cho chuỗi nhỏ nhất theo thứ tự từ điển.", "Do it <b>exactly once</b> so the string becomes lexicographically smallest."], { rg: bi && R(bi) });
    push(0, [`Nhỏ nhất: ${cut(answer)}`, `The smallest: ${cut(answer)}`], bi ? [`Đảo ${bi[0]} chữ ${bi[1] ? "cuối" : "đầu"}.`, `Reverse the ${bi[1] ? "last" : "first"} ${bi[0]} letter${es(bi[0])}.`] : ["Chọn k = 1: đảo một chữ thì <b>không đổi gì</b>.", "Choose k = 1: reversing one letter <b>changes nothing</b>."], { rg: bi && R(bi), c: answer, hd: ["kết quả", "result"] });
    push(1, [`Đưa chữ ${mn} gần nhất lên đầu?`, `Bring the nearest ${mn} to the front?`], gd > answer ? [`Được ${cut(gd)}, <b>chưa nhỏ nhất</b>. Chữ nhỏ nhất có thể lặp lại, và phần theo sau mới quyết định.`, `That gives ${cut(gd)}, <b>not the smallest</b>. The smallest letter may repeat, and what follows it decides.`] : ["Lần này đúng, nhưng khi chữ nhỏ nhất <b>lặp lại</b> thì phần theo sau mới quyết định.", "Right this time, but when the smallest letter <b>repeats</b>, what follows it decides."], { rg: [0, fi], c: gd, hd: ["thử", "attempt"] });
    push(1, ["Có bao nhiêu kết quả khả dĩ?", "How many results are possible?"], [`Chỉ <b>2n = ${2 * n}</b>. Với n tối đa 1.000, thử hết là rẻ nhất.`, `Just <b>2n = ${2 * n}</b>. With n up to 1,000, trying them all is cheap.`], {});
    push(2, ["Bắt đầu với chính s", "Start with s itself"], ["Đảo một chữ không đổi gì, nên s <b>cũng là một ứng viên</b>.", "Reversing one letter changes nothing, so s <b>is a candidate too</b>."], { b: s, lines: [0] });
    C.slice(2, 18).forEach((q) => { const i = df(q.c, q.was); push(2, q.e ? [`Đảo ${q.k} chữ cuối`, `Reverse the last ${q.k}`] : [`Đảo ${q.k} chữ đầu`, `Reverse the first ${q.k}`], q.up ? [`Khác nhau ở vị trí ${i}: ${q.c[i]} < ${q.was[i]}. <b>Tốt hơn, giữ lại</b>.`, `They differ at place ${i}: ${q.c[i]} < ${q.was[i]}. <b>Better, keep it</b>.`] : i === n ? ["<b>Giống hệt</b> chuỗi đang giữ.", "<b>Identical</b> to the one we hold."] : [`Khác nhau ở vị trí ${i}: ${q.c[i]} > ${q.was[i]}. Bỏ.`, `They differ at place ${i}: ${q.c[i]} > ${q.was[i]}. Drop it.`], { rg: R([q.k, q.e]), c: q.c, hd: ["ứng viên", "candidate"], b: q.b, wb: q.was, up: q.up, df: i < n ? i : null, lines: [1, q.e ? 3 : 2] }); });
    if (2 * n > 18) push(2, ["Thử nốt các k còn lại", "Try the remaining k"], ["Giữ chuỗi nhỏ nhất.", "Keep the smallest."], { b: answer, lines: [1, 2, 3] });
    end([`Nhỏ nhất: <b>${cut(answer)}</b>.`, `The smallest: <b>${cut(answer)}</b>.`], ["2n ứng viên, mỗi cái dựng và so trong n bước: <b>O(n²)</b>.", "2n candidates, n steps each to build and compare: <b>O(n²)</b>."], ["Trước khi tìm mẹo, <b>đếm số khả năng</b>. Ít thì cứ thử hết.", "Before hunting for tricks, <b>count the possibilities</b>. If few, try them all."], { rg: bi && R(bi), c: answer, hd: ["kết quả", "result"], lines: [4] });
    return { answer, steps, s, n };
  },

  draw(st, g, { s, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(42, (W - 84) / n), x0 = 76 + (W - 84 - c * n) / 2, X = (i) => x0 + (i + 0.5) * c, rg = st.rg, row = (k, t, words, yy, f) => { g.text("h" + k, 36, yy, words, { size: 13, bold: true }); [...t].forEach((h, i) => g.box(k + i, X(i), yy, c - 4, 34, { t: h, size: Math.min(18, c * 0.6), bold: true, r: 6, ...look(f(i)) })); };
    row("s", s, ["chuỗi s", "string s"], y + 20, (i) => (rg && i >= rg[0] && i <= rg[1] ? "g1" : "g0")); y += 40; if (rg) { const m = rg[1] - rg[0] + 1; for (let a = 0; a < Math.floor(m / 2); a++) g.line("r" + a, X(rg[0] + a), y - 2, X(rg[1] - a), y - 2, { c: "g1", w: 1.8, bend: -(16 - a * 5) }); } y += 20;
    if (st.c) { row("c", st.c, st.hd, y + 20, (i) => (i === st.df ? (st.up ? "g2#" : "red#") : rg && i >= rg[0] && i <= rg[1] ? "g1" : "g0")); y += 44; } if (st.b) { const b = st.wb || st.b; row("b", st.b, ["tốt nhất", "best"], y + 20, (i) => (st.up ? "g2!" : i === st.df ? "g2#" : "g2")); y += 44; }
    if (st.done) ans(`"${answer.length > 14 ? answer.slice(0, 14) + "…" : answer}"`);
    g.text("floor", 0, y, "");
  },
};
