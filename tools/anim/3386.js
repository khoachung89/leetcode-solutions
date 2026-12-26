const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3386, Button with Longest Push Time. A push lasts from the previous event to this one, so each event only looks at its left neighbour. Keep the longest push, and on a tie keep the smaller button. Viewers play, pause, step or scrub, switch language, change speed and try random logs of 3 to 6 pushes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[7, 3], [2, 5], [4, 10], [3, 15], [4, 17]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1, 2], [2, 5], [3, 9], [1, 15]]] },
    ex1: { name: ["Lần đầu lâu nhất", "The first push is the longest"], input: [[[10, 5], [1, 7]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    let t = 0; return [arr(r(3, 6), () => { t += r(2, 7); return [r(1, 9), t]; })];
  },
  code: [
    "best, longest = events[0]",
    "for k in range(1, len(events)):",
    "    index, time = events[k]",
    "    d = time - events[k - 1][1]",
    "    if d > longest or (d == longest and index < best):",
    "        best, longest = index, d",
    "return best",
  ],

  record([E]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = E.length, D = E.map((e, k) => e[1] - (k ? E[k - 1][1] : 0)), mx = Math.max(...D), answer = Math.min(...E.filter((e, k) => D[k] === mx).map((e) => e[0]));
    let bi = E[0][0], bt = D[0], bk = 0; const S = [{ k: 0, how: 0, bi, bt, bk }]; for (let k = 1; k < n; k++) { const x = E[k][0], d = D[k]; let how = d > bt ? 1 : d === bt ? (x < bi ? 2 : 3) : 4; const old = bi, ot = bt; if (how < 3) { bi = x; bt = d; bk = k; } S.push({ k, how, bi, bt, bk, old, ot }); }
    if (bi !== answer) throw new Error("one pass differs from the full comparison");
    const firstK = D.indexOf(mx), keep = E[firstK][0], ak = bk, tie = keep !== answer, lateK = D.length - 1;
    push(0, ["Mỗi lần bấm kéo dài bao lâu?", "How long does each push last?"], ["Nhật ký ghi <b>nút</b> và <b>thời điểm</b>. Một lần bấm tính từ thời điểm ngay trước nó, lần đầu tính từ 0. Tìm nút của lần bấm lâu nhất.", "The log gives a <b>button</b> and a <b>time</b>. A push lasts from the previous time to its own, the first one from 0. Find the button of the longest push."], { k: -1, s: 0 });
    push(0, [`Đáp án: nút ${num(answer)}`, `The answer: button ${numE(answer)}`], [`Lần bấm lâu nhất kéo dài <b>${num(mx)}</b>. Bằng nhau thì lấy nút có <b>số nhỏ hơn</b>.`, `The longest push lasts <b>${numE(mx)}</b>. On a tie, take the button with the <b>smaller number</b>.`], { k: -1, s: n, bk: ak });
    push(1, tie ? [`Giữ lần gặp trước: ra nút ${num(keep)}, sai`, `Keeping the earlier one gives button ${numE(keep)}, wrong`] : ["Đừng quên luật khi bằng nhau", "Do not forget the tie rule"], tie ? [`Nút ${num(keep)} và nút ${num(answer)} cùng kéo dài ${num(mx)}. Chỉ so "lâu hơn" thì <b>bỏ lỡ</b> nút số nhỏ hơn đến sau.`, `Buttons ${numE(keep)} and ${numE(answer)} both last ${numE(mx)}. Testing only "longer" <b>misses</b> the smaller button that comes later.`] : ["Nút số lớn có thể đạt kỷ lục trước, nút số nhỏ <b>bằng kỷ lục</b> đến sau. Khi đó phải đổi.", "A larger button may set the record first, and a smaller one may <b>equal it</b> later. Then we must switch."], tie ? { k: -1, s: n, bk: ak, wk: firstK } : { k: -1, s: 0 });
    push(1, ["Chỉ cần nhìn dòng ngay trước", "Only the line just before matters"], ["Kéo dài = <b>thời điểm này − thời điểm trước</b>. Đi một lượt, giữ kỷ lục gồm độ dài và số nút.", "Duration = <b>this time − previous time</b>. Go through once, keeping the record: its length and its button."], { k: -1, s: 0 });
    S.forEach((q) => { const [x, t] = E[q.k], d = D[q.k], pt = q.k ? E[q.k - 1][1] : 0; push(2, [`Nút ${num(x)}: ${num(t)} − ${num(pt)} = ${num(d)}`, `Button ${numE(x)}: ${numE(t)} − ${numE(pt)} = ${numE(d)}`], [[`Lần đầu tiên, tạm giữ làm kỷ lục.`, `${num(d)} > ${num(q.ot)}: <b>kỷ lục mới</b>.`, `Bằng kỷ lục, mà ${num(x)} < ${num(q.old)}: <b>đổi sang nút ${num(x)}</b>.`, `Bằng kỷ lục, nhưng nút ${num(x)} không nhỏ hơn ${num(q.old)}: giữ nguyên.`, `${num(d)} < ${num(q.ot)}: giữ nguyên.`][q.how], [`The first push, take it as the record for now.`, `${numE(d)} > ${numE(q.ot)}: <b>a new record</b>.`, `It equals the record, and ${numE(x)} < ${numE(q.old)}: <b>switch to button ${numE(x)}</b>.`, `It equals the record, but button ${numE(x)} is not smaller than ${numE(q.old)}: keep it.`, `${numE(d)} < ${numE(q.ot)}: keep the record.`][q.how]], { k: q.k, s: q.k + 1, bk: q.bk, rec: [q.bi, q.bt], lines: q.k === 0 ? [0] : q.how < 3 ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] }); });
    end([`Nút <b>${num(answer)}</b>, kéo dài ${num(mx)}.`, `Button <b>${numE(answer)}</b>, lasting ${numE(mx)}.`], ["Đi qua nhật ký một lượt: <b>O(n)</b> thời gian, O(1) bộ nhớ.", "One pass through the log: <b>O(n)</b> time, O(1) memory."], ["Tìm lớn nhất kèm luật phụ? Viết rõ <b>cả trường hợp bằng nhau</b> trong điều kiện cập nhật.", "A maximum with a tie rule? Write <b>the equal case</b> into the update condition too."], { k: -1, s: n, bk: ak, lines: [6] });
    return { answer, steps, E, D };
  },

  draw(st, g, { E, D, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const n = E.length, end = E[n - 1][1], x0 = 16, x1 = W - 34, X = (t) => x0 + t / end * (x1 - x0), k = st.k, col = (i) => (i === st.wk ? "red#" : i === k ? (i === st.bk ? "g2#" : "g1#") : i === st.bk ? "g2" : "g0");
    note("l", ["trục thời gian, mỗi khúc là một lần bấm", "time line, one piece per push"], { size: 13, c: "soft" });
    E.forEach(([b, t], i) => { const a = X(i ? E[i - 1][1] : 0), z = X(t), s = look(i < st.s || k < 0 ? col(i) : "line~"); g.box("s" + i, (a + z) / 2, y + 18, Math.max(3, z - a - 2), 32, { t: z - a > 14 ? b : "", size: 16, bold: true, r: 5, ...s }); });
    if (k >= 0) { const a = k ? E[k - 1][1] : 0, t = E[k][1]; g.text("ta", X(a) + 2, y + 47, a, { size: 14, bold: true, c: "g1", a: X(a) < 24 ? "start" : "end" }); g.text("tb", X(t) - 2 + (X(a) < 24 && X(t) - X(a) < 34 ? 14 : 0), y + 47, t, { size: 14, bold: true, c: "g1", a: "start" }); }
    else { g.text("ta", x0, y + 47, 0, { size: 14, c: "soft" }); g.text("tb", x1, y + 47, end, { size: 14, c: "soft" }); }
    y += 62;
    table("t", [E.map((e) => e[0]), E.map((e) => e[1]), E.map((_, i) => (i < st.s ? D[i] : ""))], (v, r, i) => (r === 1 ? (i === k || i === k - 1 ? "g1" : "line") : i < st.s ? col(i) : r === 2 ? "line~" : "g0"), { side: [["nút", "button"], ["lúc", "time"], ["kéo dài", "lasts"]], sw: 60, h: 36, max: 50 });
    if (st.rec && !st.done) note("r", [`kỷ lục: nút ${st.rec[0]}, kéo dài ${st.rec[1]}`, `record: button ${st.rec[0]}, lasting ${st.rec[1]}`], { size: 15, bold: true, c: "g2" });
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
