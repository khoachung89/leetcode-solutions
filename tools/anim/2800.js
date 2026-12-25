const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2800, Shortest String That Contains Three Strings. Three strings can start in only six orders. For a fixed order, glue each next string on with the longest possible overlap, or skip it when it is already inside. The rows show where each string lies over the result. Viewers play, pause, step or scrub, switch language, change speed and try random three short strings over a, b, c.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["bac", "cab", "abba"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abc", "bca", "aaa"] },
    ex1: { name: ["Có chuỗi nằm trong chuỗi khác", "One string inside another"], input: ["ca", "a", "b"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return arr(3, () => arr(r(1, 4), () => "abc"[r(0, 2)]).join(""));
  },
  code: [
    ["ghép(s, t):   t nằm trong s:   trả về s", "merge(s, t):   t is inside s:   return s"],
    ["    nếu không:   chồng đuôi dài nhất của s trùng với đầu của t,     rồi nối phần còn lại", "    otherwise:   overlap the longest tail of s that starts t,     then add the rest of t"],
    ["với mỗi thứ tự (x, y, z) trong 6 thứ tự:", "for each order (x, y, z) of the 6:"],
    ["    ứng viên = ghép(ghép(x, y), z)", "    candidate = merge(merge(x, y), z)"],
    ["    giữ ứng viên ngắn hơn,   hòa thì nhỏ hơn theo từ điển", "    keep the shorter,   on a tie the alphabetically smaller"],
    ["trả về ứng viên tốt nhất", "return the best candidate"],
  ],

  record([a, b, c]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const Q = [a, b, c], L = Q.map((s) => s.length), sm = L[0] + L[1] + L[2] <= 13, mg = (s, t) => { if (s.includes(t)) return [s, s.indexOf(t), t.length, true]; for (let k = Math.min(s.length, t.length); k > 0; k--) if (s.endsWith(t.slice(0, k))) return [s + t.slice(k), s.length - k, k, false]; return [s + t, s.length, 0, false]; }, O = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]], T = []; let best = null, W1 = null; for (const o of O) { const m1 = mg(Q[o[0]], Q[o[1]]), m2 = mg(m1[0], Q[o[2]]), s = m2[0], up = best === null || s.length < best.length || (s.length === best.length && s < best), why = best === null ? 0 : s.length < best.length ? 1 : s.length > best.length ? 3 : s < best ? 2 : s === best ? 5 : 4; if (up) { best = s; W1 = { o, off: [0, m1[1], m2[1]], s }; } T.push({ o, off: [0, m1[1], m2[1]], s, k: [m1[2], m2[2]], inn: [m1[3], m2[3]], up, why, b: best }); } const answer = best, sh = (x) => (x.length > 16 ? x.slice(0, 14) + "…" : x);
    push(0, ["Chuỗi ngắn nhất chứa cả ba", "The shortest string holding all three"], ["Cả ba chuỗi phải nằm <b>liền mạch</b> trong đáp án. Hòa thì lấy chuỗi nhỏ nhất theo từ điển.", "Each must appear <b>unbroken</b> in the answer. On a tie take the alphabetically smallest."], {});
    push(0, [`Đáp án: ${sh(answer)}`, `The answer: ${sh(answer)}`], [`Dài <b>${num(answer.length)}</b>, thay vì ${num(L[0] + L[1] + L[2])} nếu nối thẳng.`, `Length <b>${numE(answer.length)}</b>, instead of ${numE(L[0] + L[1] + L[2])} when simply joined.`], { ...W1 });
    push(1, ["Cứ ghép theo thứ tự đã cho?", "Just glue them in the given order?"], T[0].s !== answer ? [`Được <b>${sh(T[0].s)}</b>, chưa phải tốt nhất.`, `That gives <b>${sh(T[0].s)}</b>, not the best.`] : ["Ở đây tình cờ đúng, nhưng <b>thứ tự khác</b> có thể ngắn hơn.", "Right by luck here, but <b>another order</b> may be shorter."], { ...T[0], bad: T[0].s !== answer });
    push(2, ["Chỉ có 6 thứ tự", "There are only 6 orders"], ["Với một thứ tự đã chọn, chồng <b>càng nhiều càng ngắn</b>. Thử hết 6 thứ tự là chắc chắn.", "For a chosen order, <b>more overlap means shorter</b>. Trying all 6 leaves no doubt."], { lines: [0, 1, 2] });
    T.forEach((t) => push(2, [`${t.o.map((i) => sh(Q[i])).join(", ")}: dài ${t.s.length}`, `${t.o.map((i) => sh(Q[i])).join(", ")}: length ${t.s.length}`], [`${[0, 1].map((i) => (t.inn[i] ? `${sh(Q[t.o[i + 1]])} đã nằm sẵn` : `chồng ${t.k[i]} chữ`)).join(", ").replace(/^./, (x) => x.toUpperCase())}. ${["Ứng viên đầu tiên.", "<b>Ngắn hơn</b>: đổi.", "Bằng độ dài, <b>nhỏ hơn theo từ điển</b>: đổi.", "Dài hơn: bỏ.", "Bằng độ dài, lớn hơn theo từ điển: bỏ.", "Trùng ứng viên cũ."][t.why]}`, `${[0, 1].map((i) => (t.inn[i] ? `${sh(Q[t.o[i + 1]])} is already inside` : `overlap ${t.k[i]}`)).join(", ").replace(/^./, (x) => x.toUpperCase())}. ${["The first candidate.", "<b>Shorter</b>: switch.", "Same length, <b>alphabetically smaller</b>: switch.", "Longer: skip.", "Same length, alphabetically larger: skip.", "Same as the one kept."][t.why]}`], { ...t, b: sh(t.b), on: true, lines: [2, 3, 4] }));
    end([`Đáp án: <b>${sh(answer)}</b>.`, `The answer: <b>${sh(answer)}</b>.`], ["6 thứ tự, mỗi lần ghép so tối đa L²: <b>O(L²)</b>.", "6 orders, each merge compares at most L²: <b>O(L²)</b>."], ["Chỉ có <b>vài thứ tự</b>? Thử hết, đừng cố đoán thứ tự nào tốt.", "Only a <b>few orders</b>? Try them all instead of guessing the good one."], { ...W1, lines: [5] });
    return { answer, steps, Q, sm, out: sh(answer) };
  },

  draw(st, g, { Q, sm, out }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const h = 32, y0 = y; if (!st.o) { Q.forEach((s, i) => { const u = 32; [...s].forEach((c, j) => g.box(`s${i}_${j}`, W / 2 + (j + 0.5 - s.length / 2) * u, y0 + i * (h + 6) + 16, u - 4, h - 4, { t: c, size: 15, bold: true, ...look("g" + [0, 1, 3][i]) })); }); y = y0 + 3 * (h + 6) + 4; } else { const n = st.s.length, u = Math.min(34, (W - 16) / n), X = (j) => W / 2 + (j + 0.5 - n / 2) * u; st.o.forEach((q, r0) => [...Q[q]].forEach((c, j) => g.box(`s${q}_${j}`, X(st.off[r0] + j), y0 + r0 * (h + 4) + 16, u - 4, h - 4, { t: c, size: 15, bold: true, ...look("g" + [0, 1, 3][q]) }))); y = y0 + 3 * (h + 4) + 4; [...st.s].forEach((c, j) => g.box("r" + j, X(j), y + 17, u - 4, h, { t: c, size: 16, bold: true, ...look(st.bad ? "red!" : st.on ? (st.up ? "g2!" : "") : "g2!") })); y += 42; } }
    if (st.on) chips("z", [[`tốt nhất: ${st.b}`, `best: ${st.b}`]], () => "g2", { size: 14 });
    if (st.done) ans(out);
    g.text("floor", 0, y, "");
  },
};
