const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3489, Zero Array Transformation IV. Every position decides for itself whether to use a query, so the array splits into separate little knapsacks. For each number, watch the reachable sums grow query by query until it is hit. Viewers play, pause, step or scrub, switch language, change speed and try random queries.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 0, 4, 2], [[0, 2, 1], [0, 1, 2], [2, 3, 3], [1, 3, 2], [0, 3, 5]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[2, 0, 2], [[0, 2, 1], [0, 2, 1], [1, 1, 3]]] },
    ex1: { name: ["Không thể", "Impossible"], input: [[4, 3, 2, 1], [[1, 3, 2], [0, 2, 1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(3, 4); return [arr(n, () => r(0, 5)), arr(r(3, 5), () => { const a = r(0, n - 1); return [a, r(a, n - 1), r(1, 3)]; })];
  },
  code: [
    ["đáp án = 0", "answer = 0"],
    ["với mỗi vị trí i có nums[i] > 0:", "for each position i with nums[i] > 0:"],
    ["    đạt được = {0}", "    reachable = {0}"],
    ["    với mỗi truy vấn k phủ i, theo thứ tự:", "    for each query k covering i, in order:"],
    ["        thêm (s + val) cho mọi s trong đạt được", "        add (s + val) for every s in reachable"],
    ["        nums[i] đã đạt được:   sớm[i] = k,   dừng", "        nums[i] is reachable:   first[i] = k,   stop"],
    ["    hết truy vấn mà chưa đạt:   trả về −1", "    queries ran out:   return −1"],
    ["    đáp án = max(đáp án, sớm[i])", "    answer = max(answer, first[i])"],
  ],

  record([A, Q]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, mx = Math.max(...A, 1), sm = n <= 6 && Q.length <= 6 && mx <= 9, T = [], F = Array(n).fill(null); let answer = 0; for (let i = 0; i < n; i++) { if (!A[i]) { F[i] = 0; if (sm) T.push({ i, z: true, F: [...F], ans: answer }); continue; } let S = new Set([0]), hit = 0, any = false; for (let k = 0; k < Q.length && !hit; k++) { const [l, e, v] = Q[k]; if (i < l || i > e) continue; any = true; const nw = []; [...S].forEach((s) => { if (s + v <= A[i] && !S.has(s + v)) { nw.push(s + v); } }); nw.forEach((s) => S.add(s)); if (S.has(A[i])) { hit = k + 1; F[i] = hit; answer = Math.max(answer, hit); } if (sm) T.push({ i, k, v, nw, S: [...S], hit, F: [...F], ans: answer }); } if (!hit) { answer = -1; F[i] = -1; if (sm) T.push({ i, S: [...S], fail: true, any, F: [...F], ans: -1 }); break; } }
    const bi = answer > 0 ? F.indexOf(answer) : -1;
    push(0, ["Đưa mọi số về đúng 0", "Bring every number to exactly 0"], ["Mỗi truy vấn phủ một đoạn. Từng vị trí trong đoạn <b>tự chọn</b> trừ hoặc không trừ.", "Each query covers a range. Every position there <b>chooses</b> to subtract or not."], {});
    push(0, answer < 0 ? ["Không làm được: −1", "Impossible: −1"] : [`Cần ${num(answer)} truy vấn đầu tiên`, `The first ${numE(answer)} quer${answer === 1 ? "y is" : "ies are"} needed`], ["Phải dùng các truy vấn <b>theo thứ tự từ đầu</b>, tìm số ít nhất.", "Queries are used <b>in order from the start</b>; find the fewest."], { F: sm ? [...F] : null, upto: Math.max(0, answer) });
    push(1, ["Tìm cách chọn cho cả mảng một lúc?", "Choose for the whole array at once?"], ["Số cách chọn <b>khổng lồ</b>: mỗi truy vấn, mỗi vị trí đều có hai khả năng.", "The number of choices is <b>enormous</b>: two per query per position."], {});
    push(1, ["Trừ càng nhiều càng tốt?", "Subtract as much as possible?"], ["Không. Phải về <b>đúng 0</b>, trừ quá là hỏng.", "No. It must reach <b>exactly 0</b>; overshooting ruins it."], {});
    push(2, ["Mỗi vị trí là một bài riêng", "Each position is its own puzzle"], ["Vị trí này chọn gì cũng <b>không ảnh hưởng</b> vị trí kia. Chỉ hỏi: khi nào ghép được đúng nums[i]?", "One position's choices <b>never affect</b> another. Just ask: when can nums[i] be built?"], { lines: [1, 2] });
    T.slice(0, 22).forEach((t) => push(2, t.z ? [`Vị trí ${t.i}: đã là 0`, `Position ${t.i}: already 0`] : t.fail ? [`Vị trí ${t.i}: không ghép được ${num(A[t.i])}`, `Position ${t.i}: cannot build ${numE(A[t.i])}`] : [`Vị trí ${t.i}, truy vấn ${t.k + 1}: thêm ${num(t.v)}`, `Position ${t.i}, query ${t.k + 1}: add ${numE(t.v)}`], t.z ? ["Không cần truy vấn nào.", "No query needed."] : t.fail ? ["Hết truy vấn rồi, nên cả bài trả về <b>−1</b>.", "No queries left, so the whole answer is <b>−1</b>."] : t.hit ? [`Đạt được đúng <b>${num(A[t.i])}</b>! Vị trí này cần ${num(t.hit)} truy vấn đầu.`, `Exactly <b>${numE(A[t.i])}</b> is reachable! This position needs the first ${numE(t.hit)}.`] : t.nw.length ? [`Tổng mới: <b>${t.nw.map((v) => num(v)).join("; ")}</b>. Chưa có ${num(A[t.i])}.`, `New sums: <b>${t.nw.map((v) => numE(v)).join("; ")}</b>. No ${numE(A[t.i])} yet.`] : ["Mọi tổng mới đều <b>vượt quá</b> hoặc đã có.", "Every new sum <b>overshoots</b> or is already there."], { ...t, lines: t.z ? [1] : t.fail ? [6] : t.hit ? [3, 4, 5, 7] : [3, 4] }));
    end(answer < 0 ? ["Không thể: <b>−1</b>.", "Impossible: <b>−1</b>."] : [`Lấy số lớn nhất: <b>${num(answer)}</b>.`, `Take the largest: <b>${numE(answer)}</b>.`], ["n vị trí, q truy vấn, tổng tới V: <b>O(n · q · V)</b>, khoảng 10 triệu bước.", "n positions, q queries, sums up to V: <b>O(n · q · V)</b>, about 10 million steps."], ["Các vị trí <b>không ràng buộc nhau</b>? Giải từng cái rồi lấy lớn nhất.", "Positions <b>do not constrain each other</b>? Solve each and take the largest."], { F: sm ? [...F] : null, upto: Math.max(0, answer), bi, lines: [answer < 0 ? 6 : 7] });
    return { answer, steps, A, Q, mx, sm };
  },

  draw(st, g, { A, Q, mx, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều truy vấn để vẽ)", "(too many queries to draw)"]); else { const n = A.length, cur = st.i, tb = table("q", [A, ...Q.map(([l, e, v]) => A.map((_, i) => (i >= l && i <= e ? "−" + v : "")))], (v, i, j) => { if (!i) return j === cur || j === st.bi ? "g1!" : "g3"; const [l, e] = Q[i - 1], on = j >= l && j <= e; if (st.upto != null) return i <= st.upto ? (on ? "g0" : "") : "-"; if (!on) return cur != null && j !== cur ? "-" : ""; return cur == null ? "g0" : j !== cur ? "-" : st.k != null && i - 1 === st.k ? "g2!" : st.k != null && i - 1 > st.k ? "" : "g0"; }, { side: ["nums", ...Q.map((_, i) => [`truy vấn ${i + 1}`, `query ${i + 1}`])], sw: 76, max: 48, h: 27, size: 15 });
    y += 2; table("f", [A.map((_, i) => (st.F && st.F[i] != null ? (st.F[i] < 0 ? "✗" : st.F[i]) : ""))], (v, _, j) => (v === "✗" ? "red!" : v === "" ? "~" : "g2" + (j === st.bi ? "!" : "")), { side: [["cần", "needs"]], sw: 76, max: 48, h: 27, size: 15 }); y += 2;
    note("n", cur != null && !st.z ? [`tổng ghép được cho vị trí ${cur}, cần ${A[cur]}`, `reachable sums for position ${cur}, need ${A[cur]}`] : [`tổng ghép được`, `reachable sums`], { size: 13 }); const S = new Set(st.S || []), t = cur != null ? A[cur] : -1; cells("s", Array.from({ length: mx + 1 }, (_, i) => i), (v) => (st.S && !st.z ? (S.has(v) ? (v === t ? "g2#" : "g2" + ((st.nw || []).includes(v) ? "!" : "")) : v === t ? "g1~!" : "-") : "-"), { idx: false, max: 36, h: 32 }); }
    if (st.done) ans([answer < 0 ? "−1" : `${answer} truy vấn`, answer < 0 ? "−1" : `${answer} quer${answer === 1 ? "y" : "ies"}`]);
    g.text("floor", 0, y, "");
  },
};
