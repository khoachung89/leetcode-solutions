const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3986, Number of Elapsed Seconds Between Two Times. Turn both times into seconds since midnight, and only one subtraction is left. Viewers play, pause, step or scrub, switch language, change speed and try random pairs of times in one day.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["12:34:56", "13:00:00"] },
    ex1: { name: ["Qua giờ mới đúng 1 giây", "One second into a new hour"], input: ["09:59:59", "10:00:00"] },
    ex2: { name: ["Cùng một lúc", "The same moment"], input: ["07:30:15", "07:30:15"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const t = [r(0, 86399), r(0, 86399)].sort((a, b) => a - b); return t.map((v) => [Math.floor(v / 3600), Math.floor(v / 60) % 60, v % 60].map((q) => String(q).padStart(2, "0")).join(":"));
  },
  code: [
    "def seconds(t):",
    "    h, m, s = map(int, t.split(\":\"))",
    "    return h * 3600 + m * 60 + s",
    "",
    "return seconds(end) - seconds(start)",
  ],

  record([a, b]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [a, b].map((t) => t.split(":").map(Number)), U = [3600, 60, 1], V = P.map((p) => p.map((v, i) => v * U[i])), tot = V.map((v) => v[0] + v[1] + v[2]), answer = tot[1] - tot[0];
    const c = [...P[0]]; let tick = 0; while (c.join() !== P[1].join() && tick < 90000) { tick++; if (++c[2] === 60) { c[2] = 0; if (++c[1] === 60) { c[1] = 0; c[0]++; } } } if (tick !== answer) throw new Error("recorded run differs from ticking second by second");
    const raw = P.map((p) => p[0] * 10000 + p[1] * 100 + p[2]), wrong = raw[1] - raw[0], nm = [["giờ", "phút", "giây"], ["hours", "minutes", "seconds"]], who = [["Bắt đầu", "Start"], ["Kết thúc", "End"]];
    push(0, [`Từ ${a} tới ${b}`, `From ${a} to ${b}`], ["Hai mốc trong cùng một ngày, mốc sau không sớm hơn. Hỏi cách nhau <b>bao nhiêu giây</b>?", "Two times on one day, the second not earlier. How many <b>seconds</b> lie between them?"], { k: 0 });
    push(0, [`Cách nhau ${num(answer)} giây`, `They are ${numE(answer)} second${es(answer)} apart`], [`Tức là ${Math.floor(answer / 3600)} giờ ${Math.floor(answer / 60) % 60} phút ${answer % 60} giây.`, `That is ${Math.floor(answer / 3600)} h ${Math.floor(answer / 60) % 60} min ${answer % 60} s.`], { k: 0, gap: 1 });
    push(1, ["Bỏ dấu hai chấm rồi trừ?", "Drop the colons and subtract?"], wrong !== answer ? [`${num(raw[1])} − ${num(raw[0])} = <b>${num(wrong)}</b>, sai: đáp án là ${num(answer)}. Một phút có 60 giây, không phải 100.`, `${numE(raw[1])} − ${numE(raw[0])} = <b>${numE(wrong)}</b>, wrong: the answer is ${numE(answer)}. A minute has 60 seconds, not 100.`] : [`Lần này ra đúng ${num(wrong)}, nhưng chỉ vì hai mốc cùng một phút. Một phút có 60 giây, không phải 100.`, `It gives ${numE(wrong)}, right only because both times share the same minute. A minute has 60 seconds, not 100.`], { k: 0, bad: wrong });
    push(1, ["Đổi hết ra giây", "Turn everything into seconds"], ["Trừ từng phần thì phải mượn khi phút, giây bị thiếu. Đổi cả hai mốc ra <b>số giây từ nửa đêm</b> thì chỉ còn một phép trừ.", "Part by part, you must borrow when minutes or seconds fall short. As <b>seconds since midnight</b>, one subtraction is left."], { k: 0, unit: 1 });
    for (let t = 0; t < 2; t++) for (let i = 0; i < 3; i++) { const v = P[t][i], w = V[t][i], s = V[t].slice(0, i + 1).reduce((x, y) => x + y, 0); push(2, i === 2 ? [`${who[t][0]}: thêm ${v} giây lẻ`, `${who[t][1]}: add the ${v} second${es(v)}`] : [`${who[t][0]}: ${v} ${nm[0][i]} = ${num(w)} giây`, `${who[t][1]}: ${v} ${v === 1 ? nm[1][i].slice(0, -1) : nm[1][i]} = ${numE(w)} second${es(w)}`], [`${i < 2 ? `${v} × ${num(U[i])} = ${num(w)}. ` : ""}Từ nửa đêm tới giờ cộng được <b>${num(s)}</b>.`, `${i < 2 ? `${v} × ${numE(U[i])} = ${numE(w)}. ` : ""}Since midnight so far: <b>${numE(s)}</b>.`], { k: t * 3 + i + 1, now: 1, unit: 1, lines: i < 2 ? [1] : [1, 2] }); }
    push(2, [`Trừ: ${num(tot[1])} − ${num(tot[0])} = ${num(answer)}`, `Subtract: ${numE(tot[1])} − ${numE(tot[0])} = ${numE(answer)}`], ["Cùng một đơn vị nên trừ thẳng, không phải mượn.", "Both are in the same unit, so there is nothing to borrow."], { k: 6, unit: 1, sub: 1, lines: [4] });
    end([`Hai mốc cách nhau <b>${num(answer)}</b> giây.`, `The two times are <b>${numE(answer)}</b> second${es(answer)} apart.`], ["Vài phép nhân và cộng: <b>O(1)</b>.", "A few multiplications and additions: <b>O(1)</b>."], ["Gặp giờ, phút, giây thì đổi về <b>đơn vị nhỏ nhất</b> trước, tính xong mới đổi lại nếu cần.", "With hours, minutes and seconds, convert to the <b>smallest unit</b> first; convert back at the end only if asked."], { k: 6, unit: 1, sub: 1, lines: [4] });
    return { answer, steps, a, b, P, V, tot };
  },

  draw(st, g, { a, b, P, V, tot, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const L = (v) => [String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."), String(v).replace(/\B(?=(\d{3})+(?!\d))/g, ",")], c = Math.min(104, (W - 14) / 3), X = (i) => W / 2 + (i - 1) * c;
    [["giờ", "hours"], ["phút", "minutes"], ["giây", "seconds"]].forEach((v, i) => { g.text("h" + i, X(i), 12, v, { size: 14, bold: true }); if (st.unit) g.text("u" + i, X(i), 30, i === 2 ? "× 1" : i ? "× 60" : ["× 3.600", "× 3,600"], { size: 13.5, c: "g3", bold: true }); });
    y = st.unit ? 42 : 24;
    for (let t = 0; t < 2; t++) {
      const yy = y + 24, col = t ? "g0" : "g4";
      P[t].forEach((v, i) => { const q = t * 3 + i, now = st.now && q === st.k - 1, on = q < st.k; g.box(`b${t}_${i}`, X(i), yy, c - 22, 40, { t: String(v).padStart(2, "0"), size: 22, bold: true, r: 8, c: st.bad !== undefined ? "red" : now ? "g1" : col, fill: now ? "solid" : "tint", ink: now ? undefined : "ink" }); if (i < 2) g.text(`c${t}_${i}`, (X(i) + X(i + 1)) / 2, yy, ":", { size: 20, bold: true }); if (st.unit) g.text(`p${t}_${i}`, X(i), yy + 34, on ? L(V[t][i]) : "", { size: 16, bold: true, c: now ? "g1" : col }); if (st.unit && i < 2) g.text(`q${t}_${i}`, (X(i) + X(i + 1)) / 2, yy + 34, q + 1 < st.k ? "+" : "", { size: 15 }); });
      y = yy + (st.unit ? 48 : 26);
      if (st.unit) { const d = Math.max(0, Math.min(3, st.k - t * 3)), s = V[t].slice(0, d).reduce((u, v) => u + v, 0), v = L(s); note("s" + t, d ? [`${t ? "kết thúc" : "bắt đầu"} = ${v[0]} giây`, `${t ? "end" : "start"} = ${v[1]} s`] : [" ", " "], { size: 15, bold: true, c: col }); y += 6; }
    }
    if (st.bad !== undefined) { const f = (t) => P[t].map((v) => String(v).padStart(2, "0")).join(""); y += 4; note("bad", `${f(1)} − ${f(0)} = ${st.bad}`, { size: 17, bold: true, c: "red" }); }
    if (st.gap || st.sub) { const v = L(answer), p = L(tot[1]), q = L(tot[0]); if (st.sub) note("sub", [`${p[0]} − ${q[0]}`, `${p[1]} − ${q[1]}`], { size: 17, bold: true }); ans([`${v[0]} giây`, `${v[1]} second${answer === 1 ? "" : "s"}`]); }
    g.text("floor", 0, y, "");
  },
};
