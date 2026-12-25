const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3713, Longest Balanced Substring I. Extend each start one letter at a time and keep two numbers, the distinct letters and the highest count. The part is balanced exactly when their product equals its length. Viewers play, pause, step or scrub, switch language, change speed and try random strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["dabbacc"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["abbac"] },
    ex1: { name: ["Cả chuỗi cân bằng", "The whole string is balanced"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["tốt nhất = 0", "best = 0"],
    ["với mỗi điểm đầu i:", "for each start i:"],
    ["    đếm = toàn 0,   khác = 0,   cao = 0", "    count = all 0,   distinct = 0,   top = 0"],
    ["    với j = i → n − 1:", "    for j = i → n − 1:"],
    ["        đếm[s[j]] += 1,   chữ mới thì khác += 1,   cao = max(cao, đếm[s[j]])", "        count[s[j]] += 1,   if new: distinct += 1,   top = max(top, count[s[j]])"],
    ["        nếu cao · khác = j − i + 1:   tốt nhất = max(tốt nhất, j − i + 1)", "        if top · distinct = j − i + 1:   best = max(best, j − i + 1)"],
    ["return tốt nhất", "return best"],
  ],

  record([s]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, H = [], R = []; let b = 0, sg = null; for (let i = 0; i < n; i++) { const c = {}, u = Array(n).fill(null); let d = 0, t = 0, z = -1; for (let j = i; j < n; j++) { const h = s[j]; if (!c[h]) d++; c[h] = (c[h] || 0) + 1; t = Math.max(t, c[h]); if (t * d === j - i + 1) z = j; if (n <= 12) u[j] = [t, d, { ...c }]; } const up = z - i + 1 > b; if (up) { b = z - i + 1; sg = [i, z]; } if (n <= 12) H.push(u); R.push([z, up, b]); } const answer = b, sb = s.slice(sg[0], sg[1] + 1), ks = [...new Set(sb)].sort(), kl = ks.length > 6 ? ks.slice(0, 6).join(", ") + ", …" : ks.join(", ");
    push(0, ["Mọi chữ có mặt xuất hiện bằng nhau", "All letters present appear equally often"], [`Trong <b>${sb.slice(0, 12)}${sb.length > 12 ? "…" : ""}</b>, mỗi chữ ${kl} có ${sb.length / ks.length} lần.`, `In <b>${sb.slice(0, 12)}${sb.length > 12 ? "…" : ""}</b> each of ${kl} appears ${sb.length / ks.length} time${es(sb.length / ks.length)}.`], { sg });
    push(0, [`Dài nhất: ${answer}`, `The longest: ${answer}`], ["Đó là đoạn con cân bằng dài nhất.", "It is the longest balanced part."], { sg });
    push(1, ["Với mỗi đoạn, đếm lại từ đầu?", "Recount each part from scratch?"], ["Chuỗi dài 1.000 thì mất khoảng <b>1 tỉ</b> bước.", "A string of 1,000 needs about <b>1 billion</b> steps."], {});
    push(1, ["Phải so mọi số đếm với nhau?", "Compare all the counts?"], ["Không cần. Độ dài là <b>tổng</b> các số đếm, mỗi số không quá <b>cao</b>. Tổng bằng <b>cao · khác</b> chỉ khi tất cả đều bằng cao.", "No need. The length is the <b>sum</b> of the counts, each at most <b>top</b>. It equals <b>top · distinct</b> only if all equal top."], {});
    push(2, ["Bắt đầu ở 0, kéo dần sang phải", "Start at 0 and extend right"], ["Giữ hai số: <b>cao</b> là số lần nhiều nhất, <b>khác</b> là số chữ khác nhau.", "Keep two numbers: <b>top</b>, the highest count, and <b>distinct</b>, the number of letters."], { t: 0, j: -1, b: 0, lines: [0, 1, 2] });
    if (n <= 12) { let b0 = 0; for (let j = 0; j < n && j < 9; j++) { const [t, d] = H[0][j], ok = t * d === j + 1; if (ok) b0 = j + 1; push(2, [`Thêm ${s[j]}: cao ${t}, khác ${d}`, `Add ${s[j]}: top ${t}, distinct ${d}`], ok ? [`${t} · ${d} = ${t * d}, đúng bằng độ dài: <b>cân bằng</b>.`, `${t} · ${d} = ${t * d}, exactly the length: <b>balanced</b>.`] : [`${t} · ${d} = ${t * d} > ${j + 1}: <b>có chữ xuất hiện ít hơn ${t} lần</b>.`, `${t} · ${d} = ${t * d} > ${j + 1}: <b>some letter appears fewer than ${t} times</b>.`], { t: 0, j, sg: [0, j], b: b0, lines: ok ? [3, 4, 5] : [3, 4] }); }
    for (let i = 1; i < n && i < 10; i++) { const [z, up, bb] = R[i]; push(2, [`Bắt đầu ở ${i}`, `Start at ${i}`], [`Cân bằng xa nhất ở ${z}: dài <b>${z - i + 1}</b>${up ? ", tốt nhất tới giờ" : ""}.`, `Balanced last at ${z}: length <b>${z - i + 1}</b>${up ? ", the best so far" : ""}.`], { t: i + 1, row: i, sg: [i, z], b: bb, lines: [1, 2, 3, 4, 5] }); } }
    else push(2, ["Thử mọi điểm đầu", "Try every start"], ["Giữ độ dài lớn nhất.", "Keep the longest."], { t: n, b, lines: [1, 2, 3, 4, 5] });
    end([`Dài nhất: <b>${answer}</b>.`, `The longest: <b>${answer}</b>.`], ["Mỗi lần kéo dài chỉ O(1): tổng <b>O(n²)</b>.", "Each extension is O(1): <b>O(n²)</b> in all."], ["Kiểm tra mọi số bằng nhau? So <b>tổng</b> với <b>lớn nhất nhân số lượng</b>.", "Are all numbers equal? Compare <b>the sum</b> with <b>the largest times how many</b>."], { t: n, sg, lines: [6] });
    return { answer, steps, s, H, n, K: [...new Set(s)].sort() };
  },

  draw(st, g, { s, H, n, K, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const sg = st.sg, sw = 58, c = Math.min(44, (W - sw - 8) / n), x0 = (W - sw - c * n) / 2 + sw, X = (j) => x0 + (j + 0.5) * c, col = (h) => "g" + [0, 1, 3, 4][K.indexOf(h) % 4];
    g.text("nl", x0 - 30, y + 18, ["chuỗi s", "string s"], { size: 13 }); [...s].forEach((h, i) => { const inn = !sg || (i >= sg[0] && i <= sg[1]); g.box("a" + i, X(i), y + 18, c - 5, 34, { t: h, size: 18, bold: true, r: 6, ...look(inn ? col(h) + (sg ? "!" : "") : "-") }); }); y += 42;
    if (sg) { const ct = {}; [...s.slice(sg[0], sg[1] + 1)].forEach((h) => (ct[h] = (ct[h] || 0) + 1)); const E = Object.entries(ct).sort(); chips("ct", E.slice(0, 9).map(([h, k]) => `${h}: ${k}`), (v, i) => col(E[i][0]), { size: 14, h: 26 }); }
    if (st.t != null) { note("tn", ["ô = cao · khác; xanh lá: bằng độ dài", "cell = top · distinct; green: equals the length"], { size: 13 }); H.forEach((R, i) => { const yy = y + 14 + i * 28; g.text("rl" + i, x0 - 30, yy, [`từ ${i}`, `from ${i}`], { size: 13 }); R.forEach((v, j) => { if (v == null) return; const seen = i < st.t || (i === 0 && j <= st.j), cur = (i === 0 && j === st.j) || i === st.row, ok = v[0] * v[1] === j - i + 1; g.box(`h${i}_${j}`, X(j), yy, c - 5, 24, { t: seen ? v[0] * v[1] : "", size: 14, bold: ok, r: 5, ...look(!seen ? "~" : (ok ? (st.done && i === sg[0] && j === sg[1] ? "g2#" : "g2") : "") + (cur ? "!" : "")) }); }); }); y += n * 28 + 4; }
    if (st.b != null) chips("b", [[`tốt nhất = ${st.b}`, `best = ${st.b}`]], () => "g2"); if (st.done) ans([`độ dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
