const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3290, Maximum Multiplication Score. Reading b from left to right, the past boils down to how many numbers of a are already paired, just five cases. Keep the best score for each case, and let every new number either pair up or pass by. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -1, 3, 1], [4, -2, 1, 5, -3, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 2, 5, 6], [2, -6, 4, -5, -3, 2, -7]] },
    ex1: { name: ["Toàn số âm", "All negative"], input: [[-1, 4, 5, -2], [-5, -1, -3, -2, -4]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(4, () => r(-4, 6)), arr(r(4, 7), () => r(-6, 6))];
  },
  code: [
    ["tốt[0] = 0,     tốt[1] … tốt[4] = −∞", "best[0] = 0,     best[1] … best[4] = −∞"],
    ["với mỗi số x của b:", "for each number x of b:"],
    ["    với j từ 4 xuống 1:", "    for j from 4 down to 1:"],
    ["        ghép x với a[j − 1]:   tốt[j − 1] + a[j − 1] × x", "        pair x with a[j − 1]:   best[j − 1] + a[j − 1] × x"],
    ["        tốt[j] = max(tốt[j],   số vừa tính)", "        best[j] = max(best[j],   that number)"],
    ["trả về tốt[4]", "return best[4]"],
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = b.length, NG = -Infinity, sm = n <= 8 && [...a, ...b].every((v) => Math.abs(v) < 100), D = [0, NG, NG, NG, NG], B = [[...D]], CH = []; b.forEach((x) => { const c = [0, 0, 0, 0, 0]; for (let j = 4; j; j--) { const v = D[j - 1] + a[j - 1] * x; if (v > D[j]) { D[j] = v; c[j] = 1; } } if (sm) { B.push([...D]); CH.push(c); } }); const answer = D[4], K = [], W1 = []; if (sm) { let j = 4; W1.push(4); for (let i = n - 1; i >= 0; i--) { if (CH[i][j]) { K.unshift(i); j--; } W1.unshift(j); } } const p = (v, f) => (v < 0 ? `(${f(v)})` : f(v));
    push(0, ["Chọn 4 số của b, ghép lần lượt với a", "Pick 4 numbers of b to pair with a in order"], ["Các vị trí phải <b>tăng dần</b>. Tìm tổng bốn tích lớn nhất.", "Their positions must <b>increase</b>. Find the largest sum of the four products."], {});
    push(0, [`Tổng lớn nhất là ${num(answer)}`, `The largest sum is ${numE(answer)}`], sm ? [K.map((i, j) => `${p(a[j], num)}×${p(b[i], num)}`).join(" + ") + ".", K.map((i, j) => `${p(a[j], numE)}×${p(b[i], numE)}`).join(" + ") + "."] : ["Đó là cách ghép tốt nhất.", "That is the best pairing."], { K });
    push(1, ["Lấy 4 số lớn nhất của b?", "Take the 4 largest of b?"], ["Sai khi a có <b>số âm</b>, và còn phải giữ đúng <b>thứ tự</b>.", "Wrong when a has <b>negatives</b>, and <b>the order</b> matters too."], {});
    push(1, ["Thử mọi bộ bốn vị trí?", "Try every set of four positions?"], ["Khoảng <b>m⁴</b> bộ, quá nhiều.", "About <b>m⁴</b> sets, far too many."], {});
    push(2, ["Chỉ cần nhớ đã ghép được mấy số", "Just remember how many are paired"], ["Có 5 khả năng: 0 tới 4. Mỗi khả năng giữ <b>điểm tốt nhất</b>.", "There are 5 cases, 0 to 4. Each keeps <b>its best score</b>."], { k: 0, lines: [0] });
    if (sm) b.forEach((x, i) => { const js = [1, 2, 3, 4].filter((j) => CH[i][j]), j = js.at(-1); push(2, [`Số ${num(x)}: ${js.length ? `cải thiện ${num(js.length)} ô` : "không giúp gì"}`, `Number ${numE(x)}: ${js.length ? `improves ${numE(js.length)} cell${es(js.length)}` : "no help"}`], j ? [`Ví dụ ghép với a[${j - 1}]: ${num(B[i][j - 1])} + ${p(a[j - 1], num)} × ${p(x, num)} = <b>${num(B[i + 1][j])}</b>.`, `For instance with a[${j - 1}]: ${numE(B[i][j - 1])} + ${p(a[j - 1], numE)} × ${p(x, numE)} = <b>${numE(B[i + 1][j])}</b>.`] : ["Mọi cách ghép đều kém hơn, giữ nguyên hàng trên.", "Every pairing is worse, so keep the row above."], { k: i + 1, up: js, eg: j, lines: [1, 2, 3, 4] }); }); else push(2, ["Mỗi số cập nhật 4 ô", "Each number updates 4 cells"], ["Đi từ ô 4 xuống ô 1 để không dùng một số hai lần.", "Go from cell 4 down to 1 so no number is used twice."], { lines: [1, 2, 3, 4] });
    end([`Tổng lớn nhất: <b>${num(answer)}</b>.`, `The largest sum: <b>${numE(answer)}</b>.`], ["Mỗi số của b bốn phép: <b>O(m)</b>.", "Four steps per number of b: <b>O(m)</b>."], ["Ghép theo thứ tự? Nhớ <b>đã ghép tới đâu</b> và điểm tốt nhất ở đó.", "Pairing in order? Remember <b>how far you have paired</b> and the best score there."], { K, k: n, P: true, lines: [5] });
    return { answer, steps, a, b, W1, n, sm, B: B.map((w) => w.map((v) => (v === NG ? "−∞" : String(v).replace("-", "−")))) };
  },

  draw(st, g, { a, b, W1, n, sm, B, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá dài hoặc số quá lớn để vẽ)", "(too long or numbers too large to draw)"]); else { const M = (v) => String(v).replace("-", "−"), co = ["g0", "g1", "g3", "g4"], K = st.K, c = Math.min(38, (W - 50) / n - 4), d = c + 4, X = (i) => W / 2 + 12 + (i - (n - 1) / 2) * d, Z = (j) => W / 2 + 12 + (j - 1.5) * d; if (!st.k || st.P) { const y1 = y + 18, y2 = y + 84; g.text("la", X(0) - c / 2 - 14, y1, "a", { size: 15, bold: true }); g.text("lb", X(0) - c / 2 - 14, y2, "b", { size: 15, bold: true }); (K || []).forEach((i, j) => g.line("m" + j, Z(j), y1 + 16, X(i), y2 - 16, { c: co[j], w: 3.5 })); a.forEach((v, j) => g.box("a" + j, Z(j), y1, c, 30, { t: M(v), size: 16, bold: true, r: 6, ...look(co[j] + (K ? "!" : "")) })); b.forEach((v, i) => { const q = K ? K.indexOf(i) : -1; g.box("b" + i, X(i), y2, c, 30, { t: M(v), size: 16, bold: true, r: 6, ...look(q >= 0 ? co[q] + "!" : K ? "-" : "") }); }); y = y2 + 24; }
    if (st.k != null) { y += 2; note("tn", ["cột: a đã ghép tới đâu; hàng: số của b", "column: paired so far; row: number of b"], { size: 13 }); table("t", B.map((w, i) => (i <= st.k ? w : w.map(() => ""))), (v, i, j) => (i > st.k ? "-" : st.P ? (W1[i] === j ? "g2!" : v === "−∞" ? "-" : "") : i === st.k && st.up && st.up.includes(j) ? "g2" + (j === st.eg ? "!" : "") : i === st.k - 1 && st.eg && j === st.eg - 1 ? "g1!" : v === "−∞" ? "-" : i === st.k ? "g0!" : "g0"), { top: ["∅", ...a.map(M)], side: ["", ...b.map(M)], sw: 30, max: 50, h: 25, size: 14 }); } }
    if (st.done) ans([String(answer).replace("-", "−"), String(answer).replace("-", "−")]);
    g.text("floor", 0, y, "");
  },
};
