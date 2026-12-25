const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1638, Count Substrings That Differ by One Character. Every valid pair has exactly one spot that differs. Fix that spot, see how far the letters match just before and just after it, and multiply the two choices. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["abcab", "bdab"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["aba", "baba"] },
    ex1: { name: ["Hai chuỗi giống hệt nhau", "The same letter only"], input: ["aaa", "aaa"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(1, 3), w = () => arr(r(1, 6), () => "abc"[r(0, k - 1)]).join(""); return [w(), w()];
  },
  code: [
    ["trái[i][j] = số chữ khớp liền ngay trước (i, j)     = trái[i − 1][j − 1] + 1 nếu hai chữ trước bằng nhau", "left[i][j] = matching letters just before (i, j)     = left[i − 1][j − 1] + 1 if the previous two match"],
    ["phải[i][j] = số chữ khớp liền ngay sau (i, j)", "right[i][j] = matching letters just after (i, j)"],
    ["tổng = 0", "total = 0"],
    ["với mỗi (i, j) mà s[i] ≠ t[j]:", "for each (i, j) with s[i] ≠ t[j]:"],
    ["    tổng + (trái + 1) × (phải + 1)", "    total + (left + 1) × (right + 1)"],
    ["trả về tổng", "return total"],
  ],

  record([s, t]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, m = t.length, V = [], L = [], R = []; let answer = 0; for (let i = 0; i < n; i++) { V.push([]); L.push([]); R.push([]); for (let j = 0; j < m; j++) { if (s[i] === t[j]) { V[i].push(0); L[i].push(0); R[i].push(0); continue; } let l = 0, q = 0; while (i - l - 1 >= 0 && j - l - 1 >= 0 && s[i - l - 1] === t[j - l - 1]) l++; while (i + q + 1 < n && j + q + 1 < m && s[i + q + 1] === t[j + q + 1]) q++; V[i].push((l + 1) * (q + 1)); L[i].push(l); R[i].push(q); answer += (l + 1) * (q + 1); } } const sm = n <= 6 && m <= 7, D = []; for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) if (V[i][j]) D.push([i, j]); D.sort((p, q) => V[q[0]][q[1]] - V[p[0]][p[1]]); const top = D[0], one = D.length ? D[Math.min(D.length - 1, 1)] : null;
    push(0, ["Hai đoạn khác nhau đúng một chỗ", "Two pieces differing in one spot"], ["Lấy một đoạn liền của s và một đoạn liền của t, <b>cùng độ dài</b>. Có bao nhiêu cặp khác nhau <b>đúng một chữ</b>?", "Take one stretch of s and one of t, <b>same length</b>. How many pairs differ in <b>exactly one letter</b>?"], { r: -1 });
    push(0, [`Có ${num(answer)} cặp`, `${numE(answer)} pair${es(answer)}`], ["Ô xanh lá là hai chữ giống nhau. Ô số là số cặp có <b>chỗ lệch ở đó</b>.", "Green cells are equal letters. A number counts the pairs whose <b>differing spot is there</b>."], { r: n });
    push(1, ["Thử mọi cặp đoạn?", "Try every pair of stretches?"], [`Chọn điểm đầu ở s, điểm đầu ở t, rồi độ dài: khoảng n × m × độ dài. Lại phải <b>đếm chỗ lệch</b> cho từng cặp.`, `Pick a start in s, a start in t, and a length: about n × m × length, <b>counting the differences</b> for each.`], { r: -1 });
    push(2, ["Đếm theo chỗ lệch", "Count by the differing spot"], ["Mỗi cặp có <b>đúng một</b> chỗ lệch, nên cứ cố định chỗ đó. Đi chéo lên và chéo xuống xem khớp được bao xa.", "Each pair has <b>exactly one</b> such spot, so fix it. Follow the diagonal up and down to see how far the letters match."], { r: -1, eq: true, lines: [0, 1, 2] });
    if (sm && top) { const f = ([i, j]) => { const l = L[i][j], q = R[i][j]; push(2, [`Lệch ở ${s[i]} và ${t[j]}: ${l + 1} × ${q + 1} = ${V[i][j]}`, `${s[i]} against ${t[j]}: ${l + 1} × ${q + 1} = ${V[i][j]}`], [`Trước đó khớp ${l} chữ, sau đó khớp ${q} chữ. Kéo sang trái 0 … ${l}, sang phải 0 … ${q}, <b>tùy ý</b>.`, `${l} match${l === 1 ? "es" : ""} before, ${q} after. Extend left by 0 … ${l} and right by 0 … ${q}, <b>freely</b>.`], { r: -1, eq: true, c: [i, j], l, q, lines: [3, 4] }); }; f(top); if (one && one !== top) f(one); let acc = 0; for (let i = 0; i < n; i++) { const a = V[i].reduce((x, z) => x + z, 0); acc += a; push(2, [`Hàng ${s[i]}: thêm ${a}, được ${acc}`, `Row ${s[i]}: add ${a}, total ${acc}`], a ? ["Làm vậy cho mọi chỗ lệch trong hàng.", "Do the same for every mismatch in the row."] : ["Hàng này không có chỗ lệch nào.", "This row has no mismatch."], { r: i + 1, eq: true, row: i, lines: [3, 4] }); } } else push(2, ["Cộng mọi chỗ lệch", "Add up every mismatch"], ["Hai bảng khớp trước và khớp sau điền theo đường chéo.", "The before and after tables fill along diagonals."], { r: n, eq: true, lines: [3, 4] });
    end([`Có <b>${num(answer)}</b> cặp.`, `<b>${numE(answer)}</b> pair${es(answer)}.`], ["Mỗi ô một phép nhân: <b>O(n × m)</b>.", "One multiplication per cell: <b>O(n × m)</b>."], ["Mỗi thứ cần đếm có <b>đúng một điểm đặc biệt</b>? Đếm theo điểm đó, hai bên nhân với nhau.", "Each thing counted has <b>exactly one special spot</b>? Count by that spot and multiply the two sides."], { r: n, eq: true, lines: [5] });
    return { answer, steps, s: sm ? s : "", t: sm ? t : "", V: sm ? V : [], sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, t, V, sm, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(strings too long to draw)"]); else { const diag = (i, j) => { if (!st.c) return 0; const d = i - st.c[0]; if (d !== j - st.c[1]) return 0; return d === 0 ? 2 : d < 0 && -d <= st.l ? 1 : d > 0 && d <= st.q ? 1 : 0; }; table("t", V.map((r, i) => r.map((v, j) => (s[i] === t[j] ? "=" : i < st.r ? v : diag(i, j) === 2 ? v : ""))), (v, i, j) => { const d = diag(i, j); if (d === 2) return "g1#"; if (d === 1) return "g2!"; if (s[i] === t[j]) return st.r < 0 && !st.eq ? "" : st.c ? "g2-" : "g2"; return i < st.r ? (st.row === i ? "g1!" : "g1") : ""; }, { top: [...t], side: [...s], sw: 26, max: 46, h: 34, size: 17 }); }
    if (st.done) ans([`${out} cặp`, `${outE} pair` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
