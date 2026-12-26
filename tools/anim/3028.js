const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3028, Ant on the Boundary. The ant's place after each move is the running sum of the moves, so count how often that sum is zero. Viewers play, pause, step or scrub, switch language, change speed and try random lists of 4 to 7 moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -5, 3, 1, -1, 4]] },
    ex1: { name: ["Không lần nào về vạch", "Never back on the line"], input: [[3, 2, -3, -4]] },
    ex2: { name: ["Qua lại liên tục", "Back and forth"], input: [[1, -1, 1, -1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(4, 7), a = []; let p = 0; while (a.length < n) { let s = p && r(0, 9) < 4 ? -p : r(-6, 6); if (!s || Math.abs(p + s) > 9) continue; p += s; a.push(s); } return [a];
  },
  code: [
    "position = 0",
    "returns = 0",
    "for step in nums:",
    "    position += step",
    "    if position == 0:",
    "        returns += 1",
    "return returns",
  ],

  record([A]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, P = [0]; let answer = 0, cross = 0; A.forEach((s) => { const p = P.at(-1), q = p + s; P.push(q); if (q === 0) answer++; else if (p * q < 0) cross++; });
    let plain = 0; for (let i = 1; i <= n; i++) if (A.slice(0, i).reduce((a, b) => a + b, 0) === 0) plain++;
    if (plain !== answer) throw new Error("recorded run differs from adding up every prefix");
    const sg = (v) => (v < 0 ? "−" + -v : String(v)), ci = A.findIndex((_, i) => P[i] * P[i + 1] < 0), where = (p) => (p === 0 ? ["đúng trên vạch", "right on the line"] : [`${p > 0 ? "bên phải" : "bên trái"} vạch ${Math.abs(p)} ô`, `${Math.abs(p)} to the ${p > 0 ? "right" : "left"} of the line`]);
    push(0, ["Con kiến đi qua lại quanh một vạch", "An ant walks to and fro around a line"], ["Số dương là sang phải, số âm là sang trái. Đếm số lần nó <b>dừng đúng trên vạch</b> sau một bước đi.", "A positive number means right, a negative one left. Count how often it <b>stops exactly on the line</b> after a move."], { k: 0 });
    push(0, [`Đáp án của ví dụ này: ${answer} lần`, `This example's answer: ${answer} time${es(answer)}`], [n > 12 ? `Có ${n} bước đi.` : `Vị trí sau từng bước: ${P.slice(1).map(sg).join(", ")}.`, n > 12 ? `There are ${n} moves.` : `Its place after each move: ${P.slice(1).map(sg).join(", ")}.`], { k: n, all: 1 });
    push(1, cross ? ["Cứ chạm vạch là đếm?", "Count every time it touches the line?"] : ["Mỗi lần lại cộng từ đầu?", "Add up from the start each time?"], cross ? [`Bước ${sg(A[ci])} đi từ ${sg(P[ci])} tới ${sg(P[ci + 1])}, chỉ <b>băng ngang</b> vạch. Đếm cả những lần đó ra <b>${answer + cross}</b>, trong khi đáp án là <b>${answer}</b>.`, `The move ${sg(A[ci])} goes from ${sg(P[ci])} to ${sg(P[ci + 1])} and only <b>passes over</b> the line. Counting those too gives <b>${answer + cross}</b>, but the answer is <b>${answer}</b>.`] : [`Muốn biết vị trí sau bước ${n} phải cộng ${n} số. Cộng lại từ đầu cho mọi bước là <b>${n * (n + 1) / 2}</b> phép cộng.`, `The place after move ${n} takes adding ${n} numbers. Starting over for every move means <b>${n * (n + 1) / 2}</b> additions.`], cross ? { k: ci + 1, one: 1, bad: 1 } : { k: 0 });
    push(1, ["Vị trí chính là tổng các bước đã đi", "The place is the sum of the moves so far"], ["Coi vạch là số 0. Giữ <b>một</b> biến cộng dồn và chỉ nhìn nó <b>sau mỗi bước</b>: bằng 0 là đang đứng trên vạch.", "Call the line 0. Keep <b>one</b> running sum and look at it only <b>after each move</b>: zero means standing on the line."], { k: 0 });
    push(2, ["Xuất phát ở vạch, vị trí 0", "Start on the line, at 0"], ["Lúc xuất phát <b>không tính</b> là một lần về vạch.", "The start itself does <b>not count</b> as a return."], { k: 0, run: 1, cnt: 0, lines: [0, 1] });
    let c = 0; A.forEach((s, i) => { const q = P[i + 1], hit = q === 0; if (hit) c++; const w = where(q); push(2, [`${sg(P[i])} ${s < 0 ? "−" : "+"} ${Math.abs(s)} = ${sg(q)}${hit ? ": về vạch!" : ""}`, `${sg(P[i])} ${s < 0 ? "−" : "+"} ${Math.abs(s)} = ${sg(q)}${hit ? ": back on the line!" : ""}`], hit ? [`Dừng đúng trên vạch. Số lần: <b>${c}</b>.`, `It stops right on the line. Count: <b>${c}</b>.`] : P[i] * q < 0 ? [`Băng qua vạch nhưng dừng ở ${w[0]}, <b>không đếm</b>.`, `It passes the line but stops ${w[1]}, so it is <b>not counted</b>.`] : [`Đang ở ${w[0]}.`, `It is ${w[1]}.`], { k: i + 1, run: 1, cnt: c, lines: hit ? [2, 3, 4, 5] : [2, 3, 4] }); });
    end([`Kiến về vạch <b>${answer}</b> lần.`, `The ant returns <b>${answer}</b> time${es(answer)}.`], ["Mỗi bước một phép cộng: <b>O(n)</b>, chỉ nhớ hai số.", "One addition per move: <b>O(n)</b>, remembering two numbers."], ["Vị trí sau nhiều bước là <b>tổng dồn</b>. Đọc kỹ đề: tính <b>lúc dừng</b> hay cả lúc đi ngang.", "The place after many moves is a <b>running sum</b>. Read closely whether only <b>stops</b> count or passing by too."], { k: n, all: 1, lines: [6] });
    return { answer, steps, A, P, n, sg };
  },

  draw(st, g, { A, P, n, sg, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    y += 2;
    cells("a", A.map(sg), (v, i) => (st.all ? (P[i + 1] === 0 ? "g2#" : "g0") : i === st.k - 1 && (st.run || st.one) ? (st.bad ? "red#" : "g1#") : i < st.k ? "g0" : "line"), { idx: false, max: 46, h: 36 });
    const lo = Math.min(-3, ...P) - 1, hi = Math.max(3, ...P) + 1, sp = Math.min(34, (W - 16) / (hi - lo + 1)), X = (v) => W / 2 + (v - (lo + hi) / 2) * sp, rh = 26, rows = n, y0 = y + 26, Y = (i) => y0 + i * rh, bot = Y(rows) + 14;
    g.text("zl", Math.max(24, Math.min(W - 24, X(0))), y + 8, ["vạch", "the line"], { size: 13.5, bold: true, c: "g3" });
    g.line("z", X(0), y + 21, X(0), bot, { c: "g3", w: 4 });
    for (let v = lo; v <= hi; v++) { if (v) g.line("v" + v, X(v), y + 18, X(v), bot, { c: "line", w: 1 }); if (sp > 21 || v % 2 === 0) g.text("x" + v, X(v), bot + 11, sg(v), { size: 12.5 }); }
    const from = st.one ? st.k - 1 : 0;
    for (let i = from; i <= st.k; i++) {
      const now = i === st.k && !st.all, hit = i > 0 && P[i] === 0, col = st.bad && now ? "red" : hit ? "g2" : now ? "g1" : "g0";
      if (i > from) { const d = Math.sign(P[i] - P[i - 1]); g.line("s" + i, X(P[i - 1]) + d * 2, Y(i), X(P[i]) - d * 9, Y(i), { c: st.bad ? "red" : now ? "g1" : "soft", w: 2.5, arrow: true }); g.line("j" + i, X(P[i - 1]), Y(i - 1) + 8, X(P[i - 1]), Y(i), { c: "soft", w: 1.5, dash: true }); }
      g.box("d" + i, X(P[i]), Y(i), 15, 15, { t: "", r: 8, c: col, fill: "solid" });
    }
    y = bot + 24;
    if (st.cnt !== undefined) note("c", [`vị trí: ${sg(P[st.k])}   số lần về vạch: ${st.cnt}`, `place: ${sg(P[st.k])}   returns: ${st.cnt}`], { size: 15.5, bold: true, c: "g2" });
    if (st.done) ans([`${answer} lần`, `${answer} time${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
