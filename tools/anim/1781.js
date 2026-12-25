const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1781, Sum of Beauty of All Substrings. Fix the start and stretch the end. Each new letter changes just one counter, so the most and the least frequent letters are read off without recounting. Viewers play, pause, step or scrub, switch language, change speed and try random short strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abbcbb"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aabcb"] },
    ex1: { name: ["Mọi chữ giống nhau", "All letters alike"], input: ["aaaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 9), () => "abcd"[r(0, 3)]).join("")];
  },
  code: [
    ["tổng = 0", "sum = 0"],
    ["với mỗi điểm đầu i:", "for each start i:"],
    ["    đếm = 26 số 0", "    count = 26 zeros"],
    ["    với điểm cuối j = i, i + 1, …:", "    for each end j = i, i + 1, …:"],
    ["        đếm[s[j]] + 1          (chỉ một ô đổi)", "        count[s[j]] + 1          (only one cell changes)"],
    ["        tổng + (đếm lớn nhất − đếm nhỏ nhất khác 0)", "        sum + (largest count − smallest nonzero count)"],
    ["trả về tổng", "return sum"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 7, B = [], R = []; let answer = 0; const A = [...new Set(s)].sort(), T = []; for (let i = 0; i < n; i++) { const c = Array(26).fill(0), row = []; let rs = 0; for (let j = i; j < n; j++) { c[s.charCodeAt(j) - 97]++; let hi = 0, lo = n + 1; for (const v of c) if (v) { if (v > hi) hi = v; if (v < lo) lo = v; } answer += hi - lo; rs += hi - lo; if (sm) { row.push(hi - lo); if (i === 0) T.push({ j, hi, lo, c: A.map((ch) => c[ch.charCodeAt(0) - 97]), tot: answer }); } } if (sm) { B.push(row); R.push({ i, rs, tot: answer, c: A.map((ch) => c[ch.charCodeAt(0) - 97]) }); } } const cnt = (n * (n + 1)) / 2;
    push(0, ["Tổng độ đẹp của mọi chuỗi con", "Total beauty of all substrings"], ["Độ đẹp = số lần của chữ <b>nhiều nhất</b> − số lần của chữ <b>ít nhất</b> (chỉ tính chữ có mặt). Cộng trên mọi chuỗi con liền nhau.", "Beauty = count of the <b>most</b> frequent letter − count of the <b>least</b> frequent one present. Add it over all substrings."], {});
    push(0, [`Tổng là ${num(answer)}`, `The total is ${numE(answer)}`], sm ? ["Mỗi ô là một chuỗi con: hàng là điểm đầu, cột là điểm cuối.", "Each cell is a substring: row is the start, column the end."] : [`Có ${num(cnt)} chuỗi con.`, `There are ${numE(cnt)} substrings.`], { rows: n });
    push(1, ["Đếm lại từng chuỗi con?", "Recount every substring?"], [`Có ${num(cnt)} chuỗi con, mỗi chuỗi đếm lại từ đầu là <b>O(n³)</b>. Với 500 chữ là hơn 20 triệu lượt đọc chữ, phần lớn đọc lại chữ cũ.`, `There are ${numE(cnt)} substring${es(cnt)}; recounting each is <b>O(n³)</b>. For 500 letters that is over 20 million reads, mostly of the same letters.`], {});
    push(2, ["Kéo dài thêm một chữ, đổi một ô đếm", "One more letter changes one counter"], ["Giữ điểm đầu, kéo điểm cuối sang phải. Chuỗi mới <b>chỉ hơn một chữ</b>, nên không đếm lại.", "Keep the start and move the end right. The new substring has <b>just one more letter</b>, so no recount."], { rows: 0, lines: [0, 1, 2] });
    if (sm) { T.forEach((t) => push(2, [`“${s.slice(0, t.j + 1)}”: ${t.hi} − ${t.lo} = ${t.hi - t.lo}`, `“${s.slice(0, t.j + 1)}”: ${t.hi} − ${t.lo} = ${t.hi - t.lo}`], [`Thêm chữ <b>${s[t.j]}</b>. Nhiều nhất ${t.hi}, ít nhất ${t.lo}.`, `Add the letter <b>${s[t.j]}</b>. Most ${t.hi}, least ${t.lo}.`], { rows: 0, i: 0, j: t.j, c: t.c, hi: t.hi, lo: t.lo, tot: t.tot, lines: [3, 4, 5] })); R.slice(1).forEach((q) => push(2, [`Bắt đầu từ chỗ ${q.i}: thêm ${q.rs}`, `Starting at ${q.i}: ${q.rs} more`], [`Xóa bộ đếm rồi lại kéo dài. Tổng tới giờ <b>${q.tot}</b>.`, `Clear the counters and stretch again. Total so far <b>${q.tot}</b>.`], { rows: q.i + 1, i: q.i, j: n - 1, c: q.c, tot: q.tot, lines: [1, 2, 3, 4, 5] })); } else push(2, ["Làm vậy với mọi điểm đầu", "Do it for every start"], ["Mỗi bước chỉ xem 26 ô đếm.", "Each step only looks at 26 counters."], { lines: [1, 2, 3, 4, 5] });
    end([`Tổng độ đẹp là <b>${num(answer)}</b>.`, `The total beauty is <b>${numE(answer)}</b>.`], ["Mỗi chuỗi con xem 26 ô đếm: <b>O(26 · n²)</b>.", "26 counters per substring: <b>O(26 · n²)</b>."], ["Phải xét mọi chuỗi con? <b>Cố định đầu, kéo dài cuối</b>, cập nhật thay vì tính lại.", "Every substring needed? <b>Fix the start, stretch the end</b>, and update instead of recomputing."], { rows: n, lines: [6] });
    return { answer, steps, s: sm ? s : "", A: sm ? A : [], B, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, A, B, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const C = ["g0", "g1", "g3", "g4", "g2", "red"], col = (ch) => C[A.indexOf(ch) % 6]; table("t", [s.split(""), ...(st.rows == null ? [] : B.map((row, i) => Array.from({ length: n }, (_, j) => (j < i ? "" : i < st.rows || (st.i === i && j <= st.j) ? row[j - i] : ""))))], (v, i, j) => { if (!i) return st.i != null && (j < st.i || j > st.j) ? col(v) + "-" : col(v) + (st.i != null && j === st.j ? "!" : ""); if (j < i - 1) return "-line"; const now = st.i === i - 1 && (st.c && st.hi ? j === st.j : true); return v === "" ? "" : v ? (now ? "g2#" : "g2") : now ? "!" : ""; }, { max: 38, h: 26, size: 15 }); y += 4; if (st.c) { const P = A.map((ch, a) => [`${ch}: ${st.c[a]}`, st.c[a], ch]).filter((x) => x[1]); chips("c", P.map((x) => x[0]), (v, i) => col(P[i][2]) + (st.hi && st.hi !== st.lo && (P[i][1] === st.hi || P[i][1] === st.lo) ? "!" : ""), { size: 14, h: 26 }); } if (st.tot != null) chips("s", [[`tổng: ${st.tot}`, `sum: ${st.tot}`]], () => "g2", { size: 14, h: 26 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
