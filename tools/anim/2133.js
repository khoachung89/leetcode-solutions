const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2133, Check if Every Row and Column Contains All Numbers. A line of n cells holding values from 1 to n is complete exactly when nothing repeats, so row i and column i are read together and the first repeat ends the check. Viewers play, pause, step or scrub, switch language, change speed and try random square matrices of side 3 or 4.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 4], [2, 1, 4, 3], [3, 4, 1, 2], [4, 3, 1, 2]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2, 3], [3, 1, 2], [2, 3, 1]]] },
    ex1: { name: ["Hàng đầu đã lặp", "The first row repeats"], input: [[[2, 1, 2], [1, 2, 3], [3, 3, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 4), s = arr(n, (i) => i), p = arr(n, (i) => i + 1).sort(() => Math.random() - .5), q = s.sort(() => Math.random() - .5); const M = arr(n, (i) => arr(n, (j) => p[(q[i] + j) % n])); if (r(0, 2)) M[r(0, n - 1)][r(0, n - 1)] = r(1, n); return [M];
  },
  code: [
    "for i in range(n):",
    "    row_seen = [False] * (n + 1)",
    "    col_seen = [False] * (n + 1)",
    "    for j in range(n):",
    "        r, c = matrix[i][j], matrix[j][i]",
    "        if row_seen[r] or col_seen[c]:",
    "            return False",
    "        row_seen[r] = col_seen[c] = True",
    "return True",
  ],

  record([M]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = M.length, S = [];
    let hit = null;
    for (let i = 0; i < n && !hit; i++) {
      const rs = [], cs = [];
      for (let j = 0; j < n && !hit; j++) {
        const a = M[i][j], b = M[j][i], p = rs.indexOf(a), q = cs.indexOf(b);
        if (p >= 0) hit = { row: true, i, v: a, p, q: j }; else if (q >= 0) hit = { row: false, i, v: b, p: q, q: j };
        rs.push(a); cs.push(b);
        S.push({ i, j, rs: [...rs], cs: [...cs], a, b, hit });
      }
    }
    const answer = !hit, want = Array.from({ length: n }, (_, i) => i + 1), full = (line) => want.every((v) => line.includes(v)), rowsOk = M.every(full);
    if (answer !== (rowsOk && want.every((_, j) => full(M.map((r) => r[j]))))) throw new Error("recorded run differs from the plain search");
    const where = hit && (hit.row ? [`hàng ${hit.i + 1}`, `row ${hit.i + 1}`] : [`cột ${hit.i + 1}`, `column ${hit.i + 1}`]), none = { i: -1, j: -1 };
    push(0, [`Hàng nào, cột nào cũng đủ 1 đến ${n}?`, `Does every line hold all of 1 to ${n}?`], [`Bảng <b>${n} × ${n}</b>, mỗi ô là một số từ 1 đến ${n}. Mỗi hàng và mỗi cột phải có <b>đủ mọi số</b>.`, `A <b>${n} × ${n}</b> grid with values from 1 to ${n}. Every row and every column must hold <b>every number</b>.`], none);
    push(0, answer ? ["Đủ cả: true", "All complete: true"] : ["Có dòng bị thiếu: false", "One line falls short: false"], answer ? ["Không hàng nào, cột nào thiếu số.", "No row and no column misses a number."] : [`Trong ${where[0]}, số <b>${hit.v}</b> xuất hiện hai lần, nên phải thiếu một số khác.`, `In ${where[1]} the number <b>${hit.v}</b> appears twice, so some other number is missing.`], { ...none, hit, all: answer });
    push(1, rowsOk && !answer ? ["Chỉ xem hàng thì tưởng là đúng", "Looking at rows only says true"] : ["Dò từng số trong từng dòng?", "Search every line for every number?"], rowsOk && !answer ? [`Cả ${n} hàng đều đủ số, nhưng cột thì chưa chắc. Còn dò từng số trong từng dòng thì tới 2 × ${n}³ = <b>${num(2 * n ** 3)}</b> lần nhìn.`, `All ${n} rows are complete, but the columns may not be. And searching each line for each number takes up to 2 × ${n}³ = <b>${numE(2 * n ** 3)}</b> looks.`] : [`${n} số, ${2 * n} dòng, mỗi lần dò tới ${n} ô: 2 × ${n}³ = <b>${num(2 * n ** 3)}</b> lần nhìn.`, `${n} number${es(n)}, ${2 * n} lines, up to ${n} cell${es(n)} per search: 2 × ${n}³ = <b>${numE(2 * n ** 3)}</b> looks.`], { ...none, rows: rowsOk && !answer });
    push(1, ["Không lặp nghĩa là đủ", "No repeat means complete"], [`Một dòng có ${n} ô và chỉ chứa số từ 1 đến ${n}. Nếu <b>không số nào lặp</b>, ${n} ô đó phải là đủ ${n} số. Chỉ cần tìm chỗ lặp.`, `A line has ${n} cell${es(n)} and only values from 1 to ${n}. If <b>nothing repeats</b>, those cells must be all ${n} number${es(n)}. So just look for a repeat.`], none);
    push(2, ["Mỗi dòng một dãy đánh dấu", "One row of marks per line"], ["Hàng i và cột i được đọc <b>cùng lúc</b>, mỗi bên đánh dấu các số đã gặp.", "Row i and column i are read <b>together</b>, each marking the numbers it has met."], { i: 0, j: -1, rs: [], cs: [], lines: [0, 1, 2] });
    S.forEach((q) => {
      const h = q.hit, o = { i: q.i, j: q.j, rs: q.rs, cs: q.cs, hit: h };
      if (h) push(2, [`${h.row ? "Hàng" : "Cột"} ${q.i + 1} gặp lại số ${h.v}`, `${h.row ? "Row" : "Column"} ${q.i + 1} meets ${h.v} again`], [`Ô thứ ${h.p + 1} và ô thứ ${h.q + 1} cùng là <b>${h.v}</b>. Dòng này chắc chắn thiếu số khác: dừng ngay.`, `Cells ${h.p + 1} and ${h.q + 1} are both <b>${h.v}</b>. This line must miss another number: stop here.`], { ...o, lines: [3, 4, 5, 6] });
      else if (q.i === 0 && n > 1 && q.j < n - 1) push(2, [`Hàng 1 có ${q.a}, cột 1 có ${q.b}`, `Row 1 has ${q.a}, column 1 has ${q.b}`], ["Cả hai đều <b>chưa gặp</b> trong dòng của mình: đánh dấu.", "Both are <b>new</b> to their own line: mark them."], { ...o, lines: [3, 4, 5, 7] });
      else if (q.j === n - 1) push(2, [`Hàng ${q.i + 1} và cột ${q.i + 1}: không lặp`, `Row ${q.i + 1} and column ${q.i + 1}: no repeat`], [`Mọi dấu từ 1 đến ${n} đều đã bật, hai dòng này <b>đủ số</b>.`, `Every mark from 1 to ${n} is on, so both lines are <b>complete</b>.`], { ...o, lines: [3, 4, 5, 7] });
    });
    end(answer ? ["Mọi hàng và cột đều không lặp: <b>true</b>.", "No row or column repeats: <b>true</b>."] : [`Số ${hit.v} lặp trong ${where[0]}: <b>false</b>.`, `The number ${hit.v} repeats in ${where[1]}: <b>false</b>.`], ["Mỗi ô đọc hai lần: <b>O(n²)</b>. Dãy đánh dấu tốn O(n) ô nhớ.", "Each cell is read twice: <b>O(n²)</b>. The marks take O(n) memory."], ["Có đúng n chỗ cho n giá trị thì “đủ” và “không lặp” là <b>một chuyện</b>. Bài 36 (Sudoku) cũng tìm chỗ lặp như vậy.", "With exactly n places for n values, “complete” and “no repeat” are <b>the same thing</b>. Problem 36 (Sudoku) looks for repeats in the same way."], { ...none, hit, all: answer, lines: [answer ? 8 : 6] });
    return { answer, steps, M, n };
  },

  draw(st, g, { M, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 4;
    const h = st.hit, bad = (i, j) => h && (h.row ? i === h.i && (j === h.p || j === h.q) : j === h.i && (i === h.p || i === h.q));
    table("m", M, (v, i, j) => {
      if (bad(i, j)) return "red#";
      if (st.all || st.rows) return "g2";
      if (st.i < 0) return "line";
      if (i === st.i && j === st.j || j === st.i && i === st.j) return "g1#";
      if (i === st.i && j <= st.j) return "g0";
      if (j === st.i && i <= st.j) return "g3";
      return i < st.i || j < st.i ? "g2" : "line";
    }, { max: 50, h: 42 });
    if (st.rs) {
      y += 10;
      const V = Array.from({ length: n }, (_, i) => i + 1);
      table("f", [V.map((v) => (st.rs.includes(v) ? v : "")), V.map((v) => (st.cs.includes(v) ? v : ""))], (v, i, j) => (h && h.row === (i === 0) && h.v === j + 1 ? "red#" : v === "" ? "line~" : i ? "g3" : "g0"), { top: V, side: [[`hàng ${st.i + 1}`, `row ${st.i + 1}`], [`cột ${st.i + 1}`, `col ${st.i + 1}`]], sw: 56, max: 44, h: 34 });
      note("cap", ["các số đã gặp", "numbers met so far"], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
