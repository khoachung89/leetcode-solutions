const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3176, Find the Maximum Length of a Good Subsequence I. A new number either follows its own value for free or follows any pick that has one change less. So keep the longest pick per last value and number of changes, plus the best over all values. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays with few values.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 1, 3, 3, 1, 2, 1], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 1, 1, 3], 2] },
    ex1: { name: ["Không được đổi giá trị", "No change allowed"], input: [[1, 2, 3, 2, 1, 2], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(1, 4)), r(0, 3)];
  },
  code: [
    ["bảng[v][j]:   dài nhất khi kết thúc bằng v với ≤ j lần đổi", "table[v][j]:   longest pick ending in v with ≤ j changes"],
    ["nhất[j]:   số lớn nhất trong cột j", "best[j]:   the largest number in column j"],
    ["với mỗi số x,     j từ k xuống 0:", "for each number x,     j from k down to 0:"],
    ["    nối sau x cũ:   bảng[x][j]          (không tốn lần đổi)", "    after an older x:   table[x][j]          (no change used)"],
    ["    nối sau số bất kỳ:   nhất[j − 1]          (tốn một lần đổi)", "    after anything:   best[j − 1]          (uses one change)"],
    ["    bảng[x][j] = max của hai cách + 1,     cập nhật nhất[j]", "    table[x][j] = the larger of the two + 1,     update best[j]"],
    ["trả về nhất[k]", "return best[k]"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set(A)].sort((a, b) => a - b), sm = n <= 9 && V.length <= 5 && k <= 4, D = new Map(), B = Array(k + 1).fill(0), LB = Array.from({ length: k + 1 }, () => []), LD = new Map(), T = []; for (let i = 0; i < n; i++) { const x = A[i]; if (!D.has(x)) { D.set(x, Array(k + 1).fill(0)); LD.set(x, Array.from({ length: k + 1 }, () => [])); } const w = D.get(x), lw = LD.get(x), src = []; for (let j = k; j >= 0; j--) { const o = j ? B[j - 1] : 0, own = w[j] >= o; if (sm) { lw[j] = [...(own ? lw[j] : LB[j - 1]), i]; src[j] = own ? 0 : 1; } w[j] = Math.max(w[j], o) + 1; if (w[j] > B[j]) { B[j] = w[j]; if (sm) LB[j] = lw[j]; } } if (sm) T.push({ i, x, src, D: V.map((v) => (D.has(v) ? [...D.get(v)] : Array(k + 1).fill(0))), B: [...B] }); } const answer = B[k], S = sm ? LB[k] : [];
    push(0, [`Dãy con đổi giá trị tối đa ${num(k)} lần`, `A pick with at most ${numE(k)} change${es(k)}`], ["Bỏ bớt số, giữ thứ tự. Đếm số cặp kề nhau <b>khác giá trị</b>. Lấy dài nhất.", "Drop some numbers, keep the order. Count neighbors <b>that differ</b>. Make it longest."], {});
    push(0, [`Dài nhất là ${num(answer)}`, `The longest is ${numE(answer)}`], sm ? [`Đó là <b>${S.map((i) => A[i]).join(", ")}</b>.`, `It is <b>${S.map((i) => A[i]).join(", ")}</b>.`] : [`Dùng không quá ${num(k)} lần đổi.`, `It uses at most ${numE(k)} change${es(k)}.`], { S });
    push(1, ["Thử mọi dãy con?", "Try every pick?"], ["Có <b>2ⁿ</b> dãy con.", "There are <b>2ⁿ</b> picks."], {});
    push(2, ["Chỉ cần nhớ số cuối và số lần đổi", "Remember the last value and the changes"], ["Số mới nối sau <b>số giống nó</b> (miễn phí) hoặc sau <b>bất kỳ dãy nào</b> (tốn một lần đổi).", "A new number follows <b>an equal one</b> (free) or <b>any pick</b> (one change)."], { D: V.map(() => Array(k + 1).fill(0)), B: Array(k + 1).fill(0), lines: [0, 1] });
    T.forEach((t) => { const f = t.src.some((s) => s); push(2, [`Số ${t.x}: tính lại hàng ${t.x}`, `Number ${t.x}: redo row ${t.x}`], f ? [`Có ô nối từ dòng “nhất” ở cột bên trái: <b>đổi sang ${t.x}</b> có lợi hơn.`, `Some cells extend “best” in the column to the left: <b>switching to ${t.x}</b> pays off.`] : ["Mọi ô đều nối sau số giống nó: <b>cộng 1</b>.", "Every cell follows an equal number: <b>plus 1</b>."], { ...t, lines: f ? [2, 3, 4, 5] : [2, 3, 5] }); }); if (!sm) push(2, ["Mỗi số tính lại một hàng", "Each number redoes one row"], ["Mỗi hàng chỉ có k + 1 ô.", "A row has just k + 1 cells."], { lines: [2, 3, 4, 5] });
    end([`Dãy con dài nhất có <b>${num(answer)}</b> số.`, `The longest pick has <b>${numE(answer)}</b> number${es(answer)}.`], ["Mỗi số tính k + 1 ô: <b>O(n × k)</b>.", "Each number computes k + 1 cells: <b>O(n × k)</b>."], ["Đừng nhìn lại mọi vị trí trước. Nhớ theo <b>giá trị cuối</b> và <b>cái tốt nhất chung</b>.", "Do not look back at every position. Keep it by <b>last value</b> plus <b>the overall best</b>."], { S, D: sm ? T[n - 1].D : null, B: sm ? T[n - 1].B : null, lines: [6] });
    return { answer, steps, A, k, n, V, sm };
  },

  draw(st, g, { A, k, n, V, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(dữ liệu quá lớn để vẽ)", "(input too large to draw)"]); else { const co = ["g0", "g1", "g3", "g4", "soft"], cl = (v) => co[V.indexOf(v) % 5]; cells("a", A, (v, i) => (st.S ? (st.S.includes(i) ? cl(v) + "!" : "-") : st.i == null ? cl(v) : i === st.i ? cl(v) + "!" : i < st.i ? cl(v) : "-"), { max: 42, h: 34, idx: false }); if (st.D) { const R = [...st.D, st.B], xr = st.i != null ? V.indexOf(st.x) : -1; table("t", R.map((w) => [...w]), (v, i, j) => (i === V.length ? (st.done ? (j === k ? "g2#" : "g2") : xr >= 0 && j < k && st.src[j + 1] ? "g2!" : "g2") : i === xr ? cl(st.x) + "!" : v ? "" : "-"), { top: Array.from({ length: k + 1 }, (_, j) => (j ? [`≤ ${j} đổi`, `≤ ${j} ch.`] : ["0 đổi", "0 ch."])), side: [...V.map((v) => [`cuối ${v}`, `ends ${v}`]), ["nhất", "best"]], sw: 52, max: 50, h: 27 }); } }
    if (st.done) ans([`dài ${answer}`, `length ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
