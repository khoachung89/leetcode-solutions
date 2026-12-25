const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3690, Split and Merge Array Transformation. Six elements have at most 720 orders, so treat every order as a point and every cut-and-paste as an edge. Breadth-first search then reaches the target in the fewest moves. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4], [4, 2, 1, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 2], [1, 2, 3]] },
    ex1: { name: ["Đã giống nhau", "Already equal"], input: [[4, 5], [4, 5]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 5), A = arr(n, () => r(1, 6)), B = [...A]; for (let i = n - 1; i > 0; i--) { const j = r(0, i); [B[i], B[j]] = [B[j], B[i]]; } return [A, B];
  },
  code: [
    ["khoảng cách[nums1] = 0,   hàng đợi = [nums1]", "dist[nums1] = 0,   queue = [nums1]"],
    ["khi hàng đợi còn:", "while the queue is not empty:"],
    ["    cur = lấy ra từ đầu hàng", "    cur = take from the front"],
    ["    với mỗi đoạn [l, r] và mỗi vị trí chèn vào phần còn lại:", "    for each block [l, r] and each position in the rest:"],
    ["        nxt = cur sau khi cắt dán", "        nxt = cur after the cut and paste"],
    ["        nếu nxt chưa gặp:   khoảng cách[nxt] = khoảng cách[cur] + 1,   cho vào cuối hàng", "        if nxt is new:   dist[nxt] = dist[cur] + 1,   put it at the back"],
    ["        nếu nxt = nums2:   return khoảng cách[nxt]", "        if nxt = nums2:   return dist[nxt]"],
  ],

  record([A, B]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, K = (a) => a.join(","), F = new Map([[K(A), null]]), goal = K(B), Y = [[A]]; let fd = K(A) === goal; while (!fd) { const N = []; for (const c of Y.at(-1)) { for (let l = 0; l < n && !fd; l++) for (let q = l; q < n && !fd; q++) { const bl = c.slice(l, q + 1), re = [...c.slice(0, l), ...c.slice(q + 1)]; for (let p = 0; p <= re.length; p++) { const x = [...re.slice(0, p), ...bl, ...re.slice(p)], k = K(x); if (F.has(k)) continue; F.set(k, [c, l, q, p]); N.push(x); if (k === goal) { fd = true; break; } } } if (fd) break; } Y.push(N); } const answer = Y.length - 1, P = []; let cu = B; while (F.get(K(cu))) { const f = F.get(K(cu)); P.unshift({ from: f[0], l: f[1], q: f[2], p: f[3], to: cu }); cu = f[0]; } const m = (v) => String(v).replace("-", "−"), sh = (a) => a.map(m).join(" ");
    let fac = 1; for (let i = 2; i <= n; i++) fac *= i; const lay = (d) => Y.slice(0, d + 1).map((q) => [q.length, q.slice(0, 5).map(sh)]);
    push(0, ["Cắt một đoạn, dán chỗ khác", "Cut a block, paste it elsewhere"], ["Mỗi thao tác cắt một <b>đoạn liên tiếp</b> rồi chèn vào đâu cũng được. Cần ít thao tác nhất.", "One operation cuts a <b>contiguous block</b> and inserts it anywhere. Use as few as possible."], { ab: true });
    push(0, [`Cần ${answer} thao tác`, `It takes ${answer} operation${es(answer)}`], answer ? [`Thao tác đầu: cắt <b>${sh(P[0].from.slice(P[0].l, P[0].q + 1))}</b>.`, `First operation: cut <b>${sh(P[0].from.slice(P[0].l, P[0].q + 1))}</b>.`] : ["Hai mảng <b>đã giống nhau</b>.", "The arrays <b>are equal already</b>."], answer ? { pa: 0, P1: true } : { ab: true });
    push(1, ["Có công thức gọn không?", "Is there a neat formula?"], ["Bài cắt dán khối nói chung <b>rất khó</b>, tham lam dễ sai.", "Block moving is <b>hard in general</b>, and greedy choices easily fail."], { ab: true });
    push(1, ["Nhìn vào giới hạn", "Look at the limits"], [`Mảng dài tối đa 6, chỉ có <b>6! = 720</b> cách xếp. Duyệt hết được.`, "Length at most 6 means only <b>6! = 720</b> orders. We can visit them all."], { ab: true });
    push(2, ["Mỗi cách xếp là một điểm", "Every order is a point"], ["Mỗi thao tác là một cạnh nối hai điểm. Ít thao tác nhất là <b>đường ngắn nhất</b>: loang theo từng lớp.", "Each operation is an edge. The fewest moves is <b>the shortest path</b>: spread layer by layer."], { Y: lay(0), lines: [0] });
    for (let d = 1; d <= answer; d++) push(2, [`Lớp ${d}: ${Y[d].length} cách xếp mới`, `Layer ${d}: ${Y[d].length} new order${es(Y[d].length)}`], d < answer ? ["Chưa có nums2 ở đây. <b>Loang tiếp</b> từ mọi cách xếp vừa thêm.", "nums2 is not among them. <b>Keep spreading</b> from all the new ones."] : ["Chạm <b>nums2</b>: dừng ngay. Lần chạm đầu tiên luôn là ngắn nhất.", "We hit <b>nums2</b>: stop. The first hit is always the shortest."], { Y: lay(d), hit: d === answer, lines: d < answer ? [1, 2, 3, 4, 5] : [1, 2, 3, 4, 5, 6] });
    P.forEach((q, i) => push(2, [`Thao tác ${i + 1}: cắt ${sh(q.from.slice(q.l, q.q + 1))}`, `Operation ${i + 1}: cut ${sh(q.from.slice(q.l, q.q + 1))}`], [q.p === 0 ? "Dán vào <b>đầu</b> phần còn lại." : q.p === n - (q.q - q.l + 1) ? "Dán vào <b>cuối</b> phần còn lại." : `Dán vào <b>sau ${q.p} phần tử</b> của phần còn lại.`, q.p === 0 ? "Paste it at <b>the front</b> of the rest." : q.p === n - (q.q - q.l + 1) ? "Paste it at <b>the end</b> of the rest." : `Paste it <b>after ${q.p} element${es(q.p)}</b> of the rest.`], { pa: i, lines: [3, 4] }));
    end([`Ít nhất <b>${answer}</b> thao tác.`, `At least <b>${answer}</b> operation${es(answer)}.`], ["Tối đa 720 điểm, mỗi điểm vài chục cách cắt dán: <b>rất nhanh</b>.", "At most 720 points with a few dozen moves each: <b>very fast</b>."], ["Không gian nhỏ và hỏi ít bước nhất? <b>Loang theo lớp</b> trên các trạng thái.", "A small space and a fewest-moves question? <b>Breadth-first search</b> over states."], answer ? { pa: answer - 1, lines: [6] } : { ab: true, lines: [6] });
    return { answer, steps, A, B, P, n };
  },

  draw(st, g, { A, B, P, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const M = (v) => String(v).replace("-", "−"), c = Math.min(46, (W - 80) / n), x0 = 74 + (W - 80 - c * n) / 2, X = (i) => x0 + (i + 0.5) * c, row = (k, R, t, f, gap) => { g.text("h" + k, 36, y + 18, t, { size: 13, bold: true }); R.forEach((v, i) => g.box(k + i, X(i), y + 18, c - 5, 34, { t: M(v), size: Math.max(11, Math.min(17, (c - 9) / String(v).length * 1.75)), bold: true, r: 6, ...look(f(i)) })); y += 38 + (gap || 0); };
    if (st.ab) { row("a", A, ["nums1", "nums1"], () => "g0"); row("b", B, ["nums2", "nums2"], () => "g2"); }
    if (st.pa != null) { const q = P[st.pa], L = q.q - q.l + 1, col = "g1"; row("f", q.from, st.pa ? ["đang có", "now"] : ["nums1", "nums1"], (i) => (i >= q.l && i <= q.q ? "g1!" : "g0"), 34); const y1 = y - 38, y2 = y; g.line("mv", (X(q.l) + X(q.q)) / 2, y1 + 1, (X(q.p) + X(q.p + L - 1)) / 2, y2 - 2, { c: "g1", w: 2.5, arrow: true, layer: 2 }); row("t", q.to, st.pa === P.length - 1 ? ["nums2", "nums2"] : ["sau đó", "after"], (i) => (i >= q.p && i < q.p + L ? "g1!" : "g0")); note("cn", ["cam: đoạn được cắt và dán", "orange: the block cut and pasted"], { size: 13 }); }
    if (st.Y) { row("b", B, ["nums2", "nums2"], () => "g2"); st.Y.forEach(([k, ex], d) => { const last = d === st.Y.length - 1; note("ln" + d, [`lớp ${d}: ${k} cách xếp`, `layer ${d}: ${k} order${k === 1 ? "" : "s"}`], { size: 13, bold: last }); const E = ex.slice(0, n > 4 ? 3 : 4), gl = B.map(M).join(" "); if (last && st.hit && !E.includes(gl)) E[E.length - 1] = gl; chips("l" + d + "_", E.concat(k > E.length ? ["…"] : []), (v) => (v === gl ? "g2#" : "g0"), { size: 13, h: 25 }); }); }
    if (st.done) ans([`${answer} thao tác`, `${answer} operation${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
