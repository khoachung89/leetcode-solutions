const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2730, Find the Longest Semi-Repetitive Substring. Only the places where two equal digits touch matter; each is drawn as a small bridge. The window may hold one bridge. When a second comes in, the left edge moves past the first. Viewers play, pause, step or scrub, switch language, change speed and try random short digit strings with a few repeated neighbours.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["522334661"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["52233"] },
    ex1: { name: ["Toàn một chữ số", "A single digit"], input: ["1111111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 11), () => r(1, 3)).join("")];
  },
  code: [
    ["trái = 0,     cặp = 0,     tốt = 1", "left = 0,     pairs = 0,     best = 1"],
    ["với phải từ 1:", "for right from 1:"],
    ["    s[phải] = s[phải − 1]:   cặp += 1", "    s[right] = s[right − 1]:   pairs += 1"],
    ["    chừng nào cặp > 1:   s[trái] = s[trái + 1] thì cặp −= 1;     trái += 1", "    while pairs > 1:   if s[left] = s[left + 1] then pairs −= 1;     left += 1"],
    ["    tốt = max(tốt,   phải − trái + 1)", "    best = max(best,   right − left + 1)"],
    ["trả về tốt", "return best"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, T = []; let l = 0, p = 0, answer = 1, W1 = [0, 0]; for (let q = 1; q < n; q++) { const nw = s[q] === s[q - 1], o = l; if (nw) p++; while (p > 1) { if (s[l] === s[l + 1]) p--; l++; } const c = q - l + 1, up = c > answer; if (up) { answer = c; W1 = [l, q]; } if (sm) T.push({ q, l, o, nw, p, up, b: answer }); } const all = [...s].filter((c, i) => i && c === s[i - 1]).length;
    push(0, ["Nhiều nhất một chỗ hai chữ số trùng nhau", "At most one pair of equal neighbours"], ["Tìm đoạn liền nhau dài nhất chỉ có <b>nhiều nhất một cặp kề giống nhau</b>.", "Find the longest stretch with <b>at most one equal pair of neighbours</b>."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], [`Cả chuỗi có <b>${num(all)}</b> cặp kề giống nhau.`, `The whole string has <b>${numE(all)}</b> such pair${es(all)}.`], { w: W1 });
    push(1, ["Đếm lại cho mọi đoạn?", "Recount for every stretch?"], ["Tốn <b>O(n³)</b>, hoặc O(n²) nếu đếm cộng dồn.", "It takes <b>O(n³)</b>, or O(n²) with running counts."], {});
    push(2, ["Co lại thì vẫn hợp lệ", "Shrinking keeps it valid"], ["Số cặp chỉ giảm khi đoạn ngắn đi. Vậy dùng <b>cửa sổ trượt</b> và đếm số cầu bên trong.", "Pairs only decrease as the stretch gets shorter. So use a <b>sliding window</b> and count the bridges inside."], { lines: [0] });
    T.forEach((t) => push(2, t.l > t.o ? [`Thêm ${s[t.q]}: thừa cặp, trái nhảy tới ${t.l}`, `Add ${s[t.q]}: one pair too many, left goes to ${t.l}`] : [`Thêm ${s[t.q]}: ${t.nw ? "có một cặp" : `dài ${t.q - t.l + 1}`}`, `Add ${s[t.q]}: ${t.nw ? "now one pair" : `length ${t.q - t.l + 1}`}`], t.l > t.o ? ["Bỏ các số bên trái cho đến khi <b>qua khỏi cặp cũ</b>.", "Drop digits on the left until <b>past the old pair</b>."] : t.up ? [`<b>${t.b}</b> là dài nhất đến giờ.`, `<b>${t.b}</b> is the longest so far.`] : [`Dài ${t.q - t.l + 1}, không hơn ${t.b}.`, `Length ${t.q - t.l + 1}, no better than ${t.b}.`], { w: [t.l, t.q], ...t, on: true, lines: [1, ...(t.nw ? [2] : []), ...(t.l > t.o ? [3] : []), 4] })); if (!T.length) push(2, sm ? ["Chỉ có một chữ số", "Just one digit"] : ["Trượt hết chuỗi", "Slide along the string"], sm ? ["Dài 1 luôn hợp lệ.", "Length 1 is always valid."] : ["Mỗi mép chỉ tiến về phía trước.", "Both edges only move forward."], { lines: [1, 2, 3, 4] });
    end([`Dài nhất: <b>${num(answer)}</b>.`, `The longest: <b>${numE(answer)}</b>.`], ["Mỗi mép đi nhiều nhất n bước: <b>O(n)</b>.", "Each edge moves at most n steps: <b>O(n)</b>."], ["\"Nhiều nhất k chỗ xấu\"? <b>Cửa sổ trượt</b>, đếm chỗ xấu.", "\"At most k bad spots\"? A <b>sliding window</b> counting the bad spots."], { w: W1, lines: [5] });
    return { answer, steps, s, sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { y += 20; const top = y, w = st.w, inn = (i) => !w || (i >= w[0] && i <= w[1]), C = cells("a", [...s], (_, i) => (w ? (inn(i) ? (st.on && i === st.q ? "g1!" : "g2") : "-") : ""), { max: 42 }); for (let i = 1; i < s.length; i++) if (s[i] === s[i - 1]) { const a = inn(i) && inn(i - 1); g.line("b" + i, C.X(i - 1), top - 2, C.X(i), top - 2, { c: a ? "g3" : "soft", w: a ? 3.4 : 1.8, bend: 13, dim: !a }); } if (w) { g.line("w", C.X(w[0]) - C.c / 2 + 3, y + 2, C.X(w[1]) + C.c / 2 - 3, y + 2, { c: "g2", w: 3.2 }); y += 12; } if (st.on) chips("z", [[`số cầu: ${st.p}`, `bridges: ${st.p}`], [`dài: ${st.q - st.l + 1}`, `length: ${st.q - st.l + 1}`], [`tốt nhất: ${st.b}`, `best: ${st.b}`]], (_, i) => ["g3", "", st.up ? "g2!" : "g2"][i], { size: 13 }); else note("nn", ["cầu tím: hai chữ số kề giống nhau", "purple bridge: two equal neighbours"], { size: 12.5 }); }
    if (st.done) ans([`dài ${out}`, `length ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
