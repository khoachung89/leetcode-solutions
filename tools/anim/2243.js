const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2243, Calculate Digit Sum of a String. While the string is longer than k, cut it into blocks of k digits, replace each block by its digit sum and join the sums; the last block may be shorter and still counts. Viewers play, pause, step or scrub, switch language, change speed and try random strings of 5 to 10 digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["11111222223", 3] },
    ex1: { name: ["Toàn số 0", "All zeros"], input: ["00000000", 3] },
    ex2: { name: ["Nhiều vòng", "Many rounds"], input: ["99999", 2] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const k = r(2, 4); return [arr(r(k + 2, 10), () => r(0, 9)).join(""), k];
  },
  code: [
    "while len(s) > k:",
    "    parts = []",
    "    for i in range(0, len(s), k):",
    "        block = s[i:i + k]",
    "        parts.append(str(sum(map(int, block))))",
    "    s = \"\".join(parts)",
    "return s",
  ],

  record([S0, k]) {
    const steps = [],
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cutUp = (s) => { const B = []; for (let i = 0; i < s.length; i += k) B.push(s.slice(i, i + k)); return B; }, add = (t) => [...t].reduce((a, c) => a + +c, 0), Rn = []; let s = S0; while (s.length > k) { const B = cutUp(s), P = B.map((b) => String(add(b))); Rn.push({ s, B, P, next: P.join("") }); s = P.join(""); } const answer = s;
    { let a = [...S0].map(Number); while (a.length > k) { const o = []; let q = 0; a.forEach((d, i) => { q += d; if (i % k === k - 1 || i === a.length - 1) { if (q > 99) o.push(Math.floor(q / 100)); if (q > 9) o.push(Math.floor(q / 10) % 10); o.push(q % 10); q = 0; } }); a = o; } if (a.join("") !== answer) throw new Error("differs from the digit-by-digit run"); }
    const T = Rn.length, F = Rn[0], short = F && F.B.at(-1).length < k, drop = short ? F.P.slice(0, -1).join("") : "";
    push(0, [`Cộng từng khối ${k} chữ số cho tới khi đủ ngắn`, `Add blocks of ${k} digits until it is short enough`], [`Cắt chuỗi thành khối ${k} chữ số, thay mỗi khối bằng <b>tổng</b> của nó rồi nối lại. Lặp lại khi chuỗi còn dài hơn ${k}.`, `Cut the string into blocks of ${k} digits, replace each block by its <b>sum</b> and join. Repeat while it is longer than ${k}.`], { s: S0 });
    push(0, [`Cuối cùng còn “${answer}”`, `It ends as “${answer}”`], T ? [`Sau ${T} vòng, chuỗi còn ${answer.length} chữ số.`, `After ${T} round${es(T)} the string has ${answer.length} digit${es(answer.length)}.`] : ["Chuỗi đã đủ ngắn ngay từ đầu.", "The string is short enough from the start."], { s: answer, fin: 1 });
    push(1, short ? ["Bỏ khối cuối vì thiếu chữ số?", "Drop the last block because it is short?"] : ["Làm một vòng là xong?", "Is one round enough?"], short ? [`Khối cuối “${F.B.at(-1)}” chỉ có ${F.B.at(-1).length} chữ số. Bỏ nó đi thì vòng đầu ra <b>${drop}</b> thay vì <b>${F.next}</b>: sai.`, `The last block “${F.B.at(-1)}” has only ${F.B.at(-1).length} digit${es(F.B.at(-1).length)}. Dropping it turns round one into <b>${drop}</b> instead of <b>${F.next}</b>: wrong.`] : T > 1 ? [`Vòng đầu ra <b>${F.next}</b>, vẫn dài hơn ${k}. Phải làm tiếp.`, `Round one gives <b>${F.next}</b>, still longer than ${k}. Go on.`] : ["Ở đây thì đủ, nhưng tổng có thể có hai chữ số, nên chuỗi có khi vẫn còn dài.", "Here it is, but a sum may have two digits, so the string can stay too long."], { s: S0, b: F ? F.B.length - 1 : -1, cut: 1, bad: short ? 1 : 0 });
    push(1, ["Làm đúng như đề, và nó luôn dừng", "Do as told, and it always stops"], [`Khối thiếu vẫn cộng bình thường. Tổng được viết ra thành <b>chữ số</b>, kể cả số 0. Một khối ${k} chữ số thường co lại, nên chỉ vài vòng là xong.`, `A short block is added like the others. Each sum is written as <b>digits</b>, even a 0. A block of ${k} digits usually shrinks, so a few rounds are enough.`], { s: S0, cut: 1 });
    Rn.forEach((q, t) => { push(2, [`Vòng ${t + 1}: dài ${q.s.length} > ${k}`, `Round ${t + 1}: length ${q.s.length} > ${k}`], [`Cắt thành ${q.B.length} khối: ${q.B.join(", ")}.`, `Cut into ${q.B.length} blocks: ${q.B.join(", ")}.`], { s: q.s, cut: 1, t: t + 1, P: [], lines: [0, 1] }); q.B.forEach((b, i) => push(2, b.length > 1 ? [`${[...b].join(" + ")} = ${q.P[i]}`, `${[...b].join(" + ")} = ${q.P[i]}`] : [`Khối “${b}” giữ nguyên`, `Block “${b}” stays the same`], [q.P[i].length > 1 ? `Viết ra <b>${q.P[i].length} chữ số</b>: ${[...q.P[i]].join(" và ")}.` : `Viết ra chữ số <b>${q.P[i]}</b>.`, q.P[i].length > 1 ? `Write <b>${q.P[i].length} digits</b>: ${[...q.P[i]].join(" and ")}.` : `Write the digit <b>${q.P[i]}</b>.`], { s: q.s, cut: 1, t: t + 1, b: i, P: q.P.slice(0, i + 1), lines: i === q.B.length - 1 ? [2, 3, 4, 5] : [2, 3, 4] })); });
    push(2, [`“${answer}” dài ${answer.length}: dừng`, `“${answer}” has length ${answer.length}: stop`], [`Không còn dài hơn ${k}.`, `It is no longer than ${k}.`], { s: answer, fin: 1, lines: [0, 6] });
    end([`Chuỗi cuối cùng: <b>${answer}</b>.`, `The final string: <b>${answer}</b>.`], [`Mỗi vòng đọc chuỗi một lần, mà chuỗi co nhanh: khoảng <b>O(n)</b>. Ở đây ${T} vòng.`, `Each round reads the string once, and it shrinks fast: about <b>O(n)</b>. Here: ${T} round${es(T)}.`], ["Bài mô phỏng: làm đúng từng câu của đề, và tự hỏi <b>vòng lặp có chắc dừng không</b>. Khối cuối bị thiếu là chỗ hay quên nhất.", "In a simulation, follow every sentence of the task and ask <b>whether the loop must stop</b>. The short last block is what people forget most."], { s: answer, fin: 1, hist: 1, lines: [6] });
    return { answer, steps, S0, k, Rn };
  },

  draw(st, g, { S0, k, Rn, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.hist) { note("h", ["chuỗi qua từng vòng", "the string after each round"], { size: 13.5 }); [S0, ...Rn.map((q) => q.next)].forEach((t, i, L) => { g.text("hs" + i, W / 2, y + 12, t, { size: 17, bold: true, c: i === L.length - 1 ? "g2" : "ink" }); y += 27; if (i < L.length - 1) { g.line("hl" + i, W / 2, y - 3, W / 2, y + 11, { arrow: true, c: "soft", w: 2 }); y += 17; } }); }
    else { if (st.t) note("r", [`vòng ${st.t}`, `round ${st.t}`], { size: 13.5 }); y += 6;
      const D = [...st.s], n = D.length, gap = st.cut ? 9 : 0, B = Math.ceil(n / k), c = Math.min(44, (W - 14 - gap * (B - 1)) / n), full = n * c + gap * (B - 1), X = (i) => W / 2 - full / 2 + (i + .5) * c + (st.cut ? Math.floor(i / k) * gap : 0), Y = y + 20;
      D.forEach((v, i) => { const b = Math.floor(i / k), on = st.b === b; g.box("d" + i, X(i), Y, c - 3, 38, { t: v, size: 18, bold: true, r: 6, ...look(st.fin ? "g2#" : on ? (st.bad ? "red#" : "g1#") : st.P && b < st.P.length ? "line" : "g0") }); }); y += 50;
      if (st.P) { const mid = (b) => (X(b * k) + X(Math.min(n, b * k + k) - 1)) / 2; st.P.forEach((p, b) => { const on = b === st.b; g.line("l" + b, mid(b), Y + 22, mid(b), Y + 44, { arrow: true, c: on ? "g1" : "soft", w: 2 }); g.box("p" + b, mid(b), Y + 64, Math.max(32, p.length * 12 + 14), 34, { t: p, size: 18, bold: true, r: 7, ...look(on ? "g2#" : "g2") }); }); y += 60; note("j", st.P.length ? [`nối lại: ${st.P.join("")}`, `joined: ${st.P.join("")}`] : [" ", " "], { size: 16, bold: true, c: "g2" }); }
    }
    if (st.done) ans(answer);
    g.text("floor", 0, y, "");
  },
};
