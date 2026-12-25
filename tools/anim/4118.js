const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4118, Minimum Operations to Make Mountain Array I. Raise or lower bars until they climb strictly to an inner peak and fall strictly after it. Two tables hold the cheapest rising and falling slopes that stay below each height, and they meet at the peak. Viewers play, pause, step or scrub, switch language, change speed and try random bars.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 2, 4, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[9, 4, 9]] },
    ex1: { name: ["Bằng phẳng", "Flat"], input: [[3, 3, 3, 3]] },
    ex2: { name: ["Quá ngắn", "Too short"], input: [[1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(3, 6), () => r(1, 6))];
  },
  code: [
    ["nếu n < 3: return −1", "if n < 3: return −1"],
    ["trái[i][v] = rẻ nhất để 0…i tăng ngặt và số ở i < v", "left[i][v] = cheapest strictly rising 0…i with the number at i < v"],
    ["    = min(trái[i][v−1], |nums[i] − (v−1)| + trái[i−1][v−1])", "    = min(left[i][v−1], |nums[i] − (v−1)| + left[i−1][v−1])"],
    ["phải[i][v] = tương tự, giảm ngặt từ i tới cuối", "right[i][v] = the same, strictly falling from i to the end"],
    ["với mỗi đỉnh p ở giữa, mỗi độ cao v:", "for each inner peak p and height v:"],
    ["    phí = trái[p−1][v] + |nums[p] − v| + phải[p+1][v]", "    cost = left[p−1][v] + |nums[p] − v| + right[p+1][v]"],
    ["return phí nhỏ nhất", "return the smallest cost"],
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, I = 1e9, V = Math.max(...A) + n, side = (seq) => { const T = [], F = []; let prev = Array(V + 2).fill(0); prev[0] = I; for (const i of seq) { const row = Array(V + 2).fill(I), who = []; for (let v = 2; v <= V + 1; v++) { const c = Math.abs(A[i] - (v - 1)) + prev[v - 1]; if (c < row[v - 1]) { row[v] = c; who[v] = v - 1; } else { row[v] = row[v - 1]; who[v] = who[v - 1]; } } T[i] = row; F[i] = who; prev = row; } return [T, F]; };
    const ids = A.map((_, i) => i), [L, LF] = side(ids), [R, RF] = side([...ids].reverse()), peaks = []; let answer = I, win = null;
    for (let p = 1; p < n - 1; p++) { let c = I, h = 0; for (let v = 1; v <= V; v++) { const z = L[p - 1][v] + Math.abs(A[p] - v) + R[p + 1][v]; if (z < c) { c = z; h = v; } } const b = [...A]; b[p] = h; for (let i = p - 1, v = h; i >= 0; i--) b[i] = v = LF[i][v]; for (let i = p + 1, v = h; i < n; i++) b[i] = v = RF[i][v]; const o = { p, h, c, b, lc: L[p - 1][h], rc: R[p + 1][h] }; if (c < answer) { answer = c; win = o; } o.best = answer; peaks.push(o); }
    if (!win) answer = -1; const m = Math.max(...A), top = A.indexOf(m), W1 = win ? [`Ít nhất <b>${answer}</b> thao tác, thành ${n > 12 ? "…" : win.b.join(", ")}.`, `At least <b>${answer}</b> operation${es(answer)}, giving ${n > 12 ? "…" : win.b.join(", ")}.`] : ["Cần ít nhất 3 số để có đỉnh ở giữa: trả về <b>−1</b>.", "A peak inside needs at least 3 numbers: return <b>−1</b>."];
    push(0, ["Biến dãy thành ngọn núi", "Turn the row into a mountain"], ["Tăng <b>ngặt</b> tới một đỉnh không nằm ở hai đầu, rồi giảm <b>ngặt</b>. Mỗi thao tác tăng hoặc giảm một số đi 1, không được xuống dưới 1.", "Rise <b>strictly</b> to a peak that is not at either end, then fall <b>strictly</b>. One operation changes a number by 1, never below 1."], {});
    push(0, ["Cần ít nhất bao nhiêu thao tác?", "What is the least number?"], W1, win ? { b: win.b, p: win.p } : {});
    const bad = win && peaks.find((o) => o.p === top); push(1, ["Số lớn nhất phải là đỉnh?", "Must the largest number be the peak?"], win && !bad ? [`Số lớn nhất ${m} nằm ở <b>đầu dãy</b>, không được làm đỉnh.`, `The largest number ${m} sits <b>at an end</b> and cannot be the peak.`] : bad && bad.c > answer ? [`Chọn ${m} làm đỉnh tốn <b>${bad.c}</b>, trong khi đỉnh khác chỉ tốn <b>${answer}</b>.`, `Using ${m} as the peak costs <b>${bad.c}</b>, while another peak costs <b>${answer}</b>.`] : ["Không phải lúc nào cũng vậy: hai sườn có thể phải sửa quá nhiều.", "Not always: the two slopes may then need too many changes."], bad ? { b: bad.b, p: bad.p, bad: bad.c > answer } : {});
    push(1, ["Sửa tham lam từ trái sang?", "Fix greedily from the left?"], ["Nâng một số có thể buộc <b>mọi số sau nó</b> phải nâng theo. Phải cân nhắc mọi độ cao cùng lúc.", "Raising one number may force <b>all later ones</b> up too. Every height has to be weighed at once."], {});
    if (!win) push(2, ["Quá ngắn", "Too short"], ["Đỉnh cần có hàng xóm ở <b>cả hai bên</b>.", "A peak needs a neighbour on <b>both sides</b>."], { lines: [0] });
    else {
      push(2, ["Hỏi: sườn này thấp hơn v thì tốn bao nhiêu?", "Ask: how cheap is a slope below v?"], ["Khi đã biết đỉnh cao v, sườn trái chỉ cần <b>thấp hơn v</b>. Vậy ghi sẵn phí rẻ nhất cho mỗi v.", "Once the peak has height v, the left slope only has to stay <b>below v</b>. So store the cheapest cost for each v."], { t: "L", upto: -1, lines: [1] });
      for (let i = 0; i < Math.min(n - 2, 8); i++) push(2, [`Sườn trái tới vị trí ${i}`, `Left slope up to position ${i}`], [`Thử mọi giá trị cho số ${A[i]}, cộng phí của sườn trước nó. Số nhỏ nhất tới giờ được <b>mang sang phải</b>.`, `Try every value for the ${A[i]}, plus the cost of the slope before it. The smallest so far is <b>carried to the right</b>.`], { t: "L", upto: i, cur: i, lines: [1, 2] });
      push(2, ["Sườn phải cũng vậy, đi từ cuối", "The right slope too, from the end"], ["Cùng một bảng, nhưng tính từ số cuối ngược về.", "The same table, computed backwards from the last number."], { t: "R", upto: 99, lines: [3] });
      peaks.slice(0, 12).forEach((o) => push(2, [`Đỉnh ở ${o.p}, cao ${o.h}: tốn ${o.c}`, `Peak at ${o.p}, height ${o.h}: cost ${o.c}`], [`Trái ${o.lc} + đỉnh |${A[o.p]} − ${o.h}| = ${Math.abs(A[o.p] - o.h)} + phải ${o.rc} = <b>${o.c}</b>. Rẻ nhất tới giờ: ${o.best}.`, `Left ${o.lc} + peak |${A[o.p]} − ${o.h}| = ${Math.abs(A[o.p] - o.h)} + right ${o.rc} = <b>${o.c}</b>. Cheapest so far: ${o.best}.`], { b: o.b, p: o.p, lines: [4, 5] }));
    }
    end(W1, ["n vị trí × 2.000 độ cao: khoảng <b>4 triệu</b> phép tính cho hai bảng.", "n positions × 2,000 heights: about <b>4 million</b> steps for both tables."], ["Núi là hai sườn gặp nhau. Hãy <b>tính sẵn từng sườn</b> cho mọi độ cao rồi ghép ở đỉnh.", "A mountain is two slopes that meet. <b>Prepare each slope</b> for every height, then join them at the peak."], win ? { b: win.b, p: win.p, lines: [6] } : { lines: [0] });
    return { answer, steps, A, L, R, V, n, m };
  },

  draw(st, g, { A, L, R, V, n, m, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const bars = (k, list, H, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, most = Math.max(1, o.top || 0, ...list), base = y + H + 2, size = sizeOf(list, c - 4, 16); list.forEach((v, i) => { const h = Math.max(3, v / most * H); g.box(k + i, X(i), base - h / 2, c - (c > 24 ? 8 : 3), h, { r: 3, ...look(f(v, i)) }); g.text(k + "v" + i, X(i), base + 13, v, { size, bold: true, c: "ink" }); if (o.idx) g.text(k + "i" + i, X(i), base + 30, i, { size: 12.5 }); }); y = base + (o.idx ? 42 : 26); return { X, c, base, Y: (v) => base - v / most * H }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    note("cap", st.b ? ["núi sau khi sửa (nét đứt: dãy ban đầu)", "the mountain after changes (dashed: original)"] : ["dãy ban đầu", "the given row"]);
    const y0 = y, b = st.b || A, tt = Math.max(m, ...(st.b || [])), c = bars("a", b, 96, (v, i) => (st.b ? (i === st.p ? "g1!" : st.bad ? "red" : "g2") : st.cur === i ? "g0!" : "g0"), { top: tt + 1 });
    if (st.b) { A.forEach((v, i) => { const h = v / (tt + 1) * 96; g.box("o" + i, c.X(i), c.base - h / 2, c.c - 2, h, { r: 3, c: "soft", fill: "none", dash: true, layer: 2 }); }); const d = b.map((v, i) => v - A[i]); cells("d", d.map((v) => (v > 0 ? "+" + v : v < 0 ? "−" + -v : "0")), (v) => (v === "0" ? "-" : "g3"), { idx: false, h: 26, size: 15 }); note("dn", [`tổng thay đổi: ${d.reduce((s, v) => s + Math.abs(v), 0)}`, `total change: ${d.reduce((s, v) => s + Math.abs(v), 0)}`]); }
    if (st.t) { const T = st.t === "L" ? L : R, cols = Math.min(V, 9), ids = st.t === "L" ? A.map((_, i) => i).slice(0, n - 2) : A.map((_, i) => i).slice(2); note("tc", st.t === "L" ? ["sườn trái thấp hơn v: phí rẻ nhất", "left slope below v: cheapest cost"] : ["sườn phải thấp hơn v: phí rẻ nhất", "right slope below v: cheapest cost"]); table("t", ids.map((i) => Array.from({ length: cols }, (_, j) => (i > st.upto ? "" : T[i][j + 1] >= 1e9 ? "×" : T[i][j + 1]))), (v, r) => (v === "" || v === "×" ? "-" : ids[r] === st.cur ? "g0!" : "g0"), { top: Array.from({ length: cols }, (_, j) => (j ? j + 1 : "v=1")), side: ids.map((i) => (st.t === "L" ? [`tới ${i}`, `to ${i}`] : [`từ ${i}`, `from ${i}`])), sw: 46, h: 28, size: 14 }); }
    if (st.done) ans([`đáp án ${String(answer).replace("-", "−")}`, `answer ${String(answer).replace("-", "−")}`]);
    g.text("floor", 0, y, "");
  },
};
