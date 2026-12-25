const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2571, Minimum Operations to Reduce an Integer to 0. Look at the lowest 1 bit. If it stands alone, subtract it. If it starts a run of 1s, add it: the carry wipes out the whole run at once and leaves a single 1 above. Each row is the number after one operation. Viewers play, pause, step or scrub, switch language, change speed and try random a number up to 250.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [110] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [39] },
    ex1: { name: ["Lũy thừa của 2", "A power of 2"], input: [8] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 250)];
  },
  code: [
    ["đếm = 0", "count = 0"],
    ["chừng nào n > 0:", "while n > 0:"],
    ["    p = lũy thừa của 2 ở bit 1 thấp nhất", "    p = the power of 2 at the lowest 1 bit"],
    ["    bit ngay trên nó cũng là 1:   n += p          (xoá cả dãy 1)", "    the bit just above is 1 too:   n += p          (clears the whole run)"],
    ["    ngược lại:   n −= p", "    otherwise:   n −= p"],
    ["    đếm += 1", "    count += 1"],
    ["trả về đếm", "return count"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const T = []; let v = n; while (v > 0) { const p = v & -v, up = (v & (p * 2)) > 0, w = up ? v + p : v - p; let run = 0; while (v & (p * 2 ** run)) run++; T.push({ v, p, up, w, run }); v = w; } const answer = T.length, sm = n < 1024, pc = n.toString(2).split("").filter((c) => c === "1").length, H = [n, ...T.map((t) => t.w)], L = Math.max(...H).toString(2).length, ops = T.map((t) => (t.up ? "+ " : "− ") + num(t.p));
    push(0, ["Đưa n về 0 bằng lũy thừa của 2", "Bring n to 0 with powers of 2"], ["Mỗi thao tác <b>cộng hoặc trừ</b> một trong các số 1, 2, 4, 8, … Dùng ít thao tác nhất.", "Each step <b>adds or subtracts</b> one of 1, 2, 4, 8, … Use as few as possible."], { k: 0 });
    push(0, [`Cần ${num(answer)} thao tác`, `${numE(answer)} step${es(answer)} needed`], [`${num(n)} ${ops.join(" ")} = 0.`, `${numE(n)} ${T.map((t) => (t.up ? "+ " : "− ") + numE(t.p)).join(" ")} = 0.`], { k: sm ? answer : 0, all: true });
    push(1, ["Chỉ trừ từng bit 1?", "Just subtract every 1 bit?"], pc > answer ? [`Tốn <b>${pc}</b> thao tác, nhiều hơn ${answer}. Nhiều số 1 liền nhau thì trừ rất phí.`, `That takes <b>${pc}</b> steps, more than ${answer}. A run of 1s makes it wasteful.`] : [`Ở đây cũng tốn ${pc}, nhưng với 7 = 111₂ thì trừ mất 3, còn 7 + 1 − 8 chỉ mất 2.`, `Here it also takes ${pc}, but for 7 = 111₂ it takes 3, while 7 + 1 − 8 takes 2.`], { k: 0 });
    push(2, ["Nhìn bit 1 thấp nhất", "Look at the lowest 1 bit"], ["Đứng một mình: <b>trừ</b>. Mở đầu một dãy số 1: <b>cộng</b>, số nhớ sẽ quét sạch cả dãy.", "Alone: <b>subtract</b>. At the start of a run of 1s: <b>add</b>, and the carry sweeps the run away."], { k: 0, lines: [0] });
    if (sm) T.forEach((t, i) => push(2, [`${t.v} ${t.up ? "+" : "−"} ${t.p} = ${t.w}`, `${t.v} ${t.up ? "+" : "−"} ${t.p} = ${t.w}`], t.up ? [`Có <b>${t.run}</b> số 1 liền nhau: một lần cộng xoá hết, để lại một số 1 phía trên.`, `<b>${t.run}</b> ones in a row: one addition clears them, leaving a 1 above.`] : ["Bit này đứng một mình: trừ là hết.", "This bit stands alone: subtract it."], { k: i + 1, cur: t, lines: t.up ? [1, 2, 3, 5] : [1, 2, 4, 5] })); else push(2, ["Làm từ bit thấp lên", "From the low bits up"], ["Mỗi lần xoá ít nhất một dãy số 1.", "Each step clears at least one run of 1s."], { lines: [1, 2, 3, 4, 5] });
    end([`Ít nhất: <b>${num(answer)}</b> thao tác.`, `Fewest: <b>${numE(answer)}</b> step${es(answer)}.`], ["Đi qua các bit một lần: <b>O(log n)</b>.", "One pass over the bits: <b>O(log n)</b>."], ["Cộng trừ lũy thừa của 2? Viết số ra <b>nhị phân</b> và nhìn các <b>dãy số 1</b>.", "Adding or subtracting powers of 2? Write it in <b>binary</b> and look at the <b>runs of 1s</b>."], { k: sm ? answer : 0, all: true, lines: [6] });
    return { answer, steps, H, L, sm, ops, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { H, L, sm, ops, out, outE, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá lớn để vẽ)", "(number too large to draw)"]); else { const R = H.slice(0, st.k + 1), bt = (v) => [...v.toString(2).padStart(L, "0")], c = st.cur, wt = (j) => 2 ** (L - 1 - j); table("t", R.map(bt), (b, i, j) => { const w = wt(j); if (c && i === st.k - 1) { if (c.up && w >= c.p && w < c.p * 2 ** c.run) return "g1!"; if (!c.up && w === c.p) return "red!"; } if (c && i === st.k && b === "1" && c.up && w === c.p * 2 ** c.run) return "g2!"; return b === "1" ? "g0" : "-"; }, { top: Array.from({ length: L }, (_, j) => String(wt(j))), side: R.map((v, i) => (i ? `${ops[i - 1]} → ${v}` : String(v))), sw: 82, max: 34, h: 30, size: 14.5 }); }
    if (st.done) ans([`${out} thao tác`, `${outE} step${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
