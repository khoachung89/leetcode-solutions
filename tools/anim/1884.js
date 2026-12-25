const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1884, Egg Drop With 2 Eggs and N Floors. Ask the reverse question, how many floors k drops can cover. The first egg jumps k floors, then k − 1, then k − 2, so that every branch costs exactly k drops. Viewers play, pause, step or scrub, switch language, change speed and try random building heights.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [14] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2] },
    ex1: { name: ["Toà nhà 100 tầng", "A 100-floor building"], input: [100] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(0, 2) ? r(1, 21) : r(22, 1000)];
  },
  code: [
    ["k = 0,     phủ = 0", "k = 0,     covered = 0"],
    ["khi phủ < n:", "while covered < n:"],
    ["    k + 1", "    k + 1"],
    ["    phủ + k          (có thêm một lần thả thì bước đầu dài thêm một tầng)", "    covered + k          (one more drop makes the first jump one floor longer)"],
    ["trả về k", "return k"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let k = 0, cv = 0; const T = []; while (cv < n) { k++; cv += k; T.push([k, cv]); } const answer = k; let eq = Infinity, es2 = 1; for (let s = 1; s <= n; s++) { const w = Math.floor(n / s) + s - 1; if (w < eq) { eq = w; es2 = s; } } const D = []; { let p = 0; for (let j = k; j > 0 && p < n; j--) { p = Math.min(n, p + j); D.push(p); } } const E = []; for (let p = es2; p <= n; p += es2) E.push(p); if (E[E.length - 1] !== n) E.push(n); const sm = n <= 21, seg = (Q) => { const o = []; let q = 0; for (let f = 1; f <= n; f++) { o.push(q); if (f === Q[q]) q++; } return o; };
    push(0, ["Hai quả trứng, tìm tầng làm vỡ", "Two eggs, find where they break"], [`Toà nhà <b>${num(n)}</b> tầng. Từ một tầng nào đó trở lên thì trứng vỡ. Trứng chưa vỡ thì dùng lại được. Chắc chắn tìm ra thì cần ít nhất mấy lần thả?`, `The building has <b>${numE(n)}</b> floor${es(n)}. From some floor up, eggs break. An unbroken egg can be reused. How few drops always find that floor?`], { sg: null });
    push(0, [`${num(answer)} lần thả là đủ`, `${numE(answer)} drop${es(answer)} suffice`.replace(answer === 1 ? "suffice" : "\u0000", "suffices")], ["Tính cho trường hợp xui nhất.", "Counting the worst case."], { sg: sm ? seg(D) : null, D });
    push(1, ["Nhảy đều nhau với quả đầu?", "Equal jumps with the first egg?"], eq > answer ? [`Tốt nhất là nhảy ${num(es2)} tầng một, xui nhất vẫn mất <b>${num(eq)}</b> lần. Vỡ ở trên cao thì đã <b>tốn nhiều lượt nhảy</b> rồi.`, `The best is jumps of ${numE(es2)}, and the worst case still costs <b>${numE(eq)}</b>. Breaking high up means <b>many jumps already spent</b>.`] : ["Ở đây cũng không thua. Nhưng nhà cao thì vỡ ở trên cao là đã <b>tốn nhiều lượt nhảy</b> rồi.", "No loss here. But in a tall building, breaking high up means <b>many jumps already spent</b>."], { sg: sm ? seg(E) : null, D: E, bad: eq > answer });
    push(2, ["Hỏi ngược lại: k lần phủ được mấy tầng?", "Ask instead: how far do k drops reach?"], ["Quả đầu vỡ ở tầng x thì quả sau phải <b>dò từng tầng</b> bên dưới: tối đa x − 1 lần. Vậy bước đầu dài nhất là k.", "If the first egg breaks at floor x, the second must <b>try floor by floor</b> below: up to x − 1 drops. So the first jump is at most k."], { sg: null, lines: [0, 1] });
    const W0 = T.length <= 6 ? T : [...T.slice(0, 3), ...T.slice(-2)]; W0.forEach(([a, c], i) => { if (T.length > 6 && i === 3) push(2, ["Cứ thế tăng k", "Keep raising k"], ["Mỗi lần phủ thêm đúng k tầng.", "Each time covers k more floors."], { lines: [1, 2, 3] }); push(2, [`k = ${a}: phủ ${num(c)} tầng`, `k = ${a}: ${numE(c)} floor${es(c)}`], [a === 1 ? "Một lần thả chỉ kiểm tra được một tầng." : `${a > 4 ? `${a} + ${a - 1} + … + 1` : Array.from({ length: a }, (_, x) => a - x).join(" + ")} = <b>${num(c)}</b>${c >= n ? `, đủ ${num(n)} tầng.` : ", chưa đủ."}`, a === 1 ? "One drop can test just one floor." : `${a > 4 ? `${a} + ${a - 1} + … + 1` : Array.from({ length: a }, (_, x) => a - x).join(" + ")} = <b>${numE(c)}</b>${c >= n ? `, enough for ${numE(n)}.` : ", not enough."}`], { cv: Math.min(c, n), sg: null, lines: [1, 2, 3] }); });
    push(2, ["Bước nhảy ngắn dần", "Shorter and shorter jumps"], [`Quả đầu thả ở tầng ${D.slice(0, 4).join(", ")}${D.length > 4 ? ", …" : ""}. Mỗi lần không vỡ thì <b>mất một lượt</b>, nên bước sau ngắn đi một tầng.`, `The first egg is dropped at floor${es(D.length)} ${D.slice(0, 4).join(", ")}${D.length > 4 ? ", …" : ""}. Each survival <b>uses a drop</b>, so the next jump is one shorter.`], { sg: sm ? seg(D) : null, D, lines: [4] });
    if (D.length > 1) push(2, [`Vỡ ở lần thả thứ 2: vẫn ${answer} lần`, `Breaks on drop 2: still ${answer}`], D[1] - D[0] > 1 ? [`Dò từng tầng từ ${D[0] + 1} tới ${D[1] - 1}: 2 + ${D[1] - D[0] - 1} = ${2 + D[1] - D[0] - 1}. Mọi nhánh đều <b>không quá ${answer}</b>.`, `Try each floor from ${D[0] + 1} to ${D[1] - 1}: 2 + ${D[1] - D[0] - 1} = ${2 + D[1] - D[0] - 1}. No branch ever <b>exceeds ${answer}</b>.`] : [`Không còn tầng nào ở giữa để dò: 2 lần là xong.`, "No floors in between to try: 2 drops and done."], { sg: sm ? seg(D) : null, D, brk: 1, lines: [4] });
    end([`Cần <b>${num(answer)}</b> lần thả.`, `<b>${numE(answer)}</b> drop${es(answer)} needed.`], ["Số tầng phủ tăng theo k²: <b>O(√n)</b>.", "Coverage grows like k²: <b>O(√n)</b>."], ["Khó tính “n cần mấy lần”? Đổi thành <b>“k lần làm được tới đâu”</b>.", "Hard to find “how many for n”? Turn it into <b>“how far does k get”</b>."], { sg: sm ? seg(D) : null, D, lines: [4] });
    return { answer, steps, n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { if (st.D && !st.cv) { const L = st.D.slice(0, 12); chips("d", L.concat(st.D.length > 12 ? ["…"] : []), (v, i) => (st.brk === i ? "red!" : st.bad ? "red" : "g0"), { size: 15, h: 30 }); } else if (st.cv) chips("cv", [[`phủ ${st.cv} / ${n}`, `covers ${st.cv} / ${n}`]], () => (st.cv >= n ? "g2!" : "g1"), { size: 15, h: 32 }); note("b", st.cv ? ["", ""] : st.D ? ["(các tầng thả quả đầu)", "(floors for the first egg)"] : ["(toà nhà quá cao để vẽ)", "(building too tall to draw)"], { size: 13 }); } else { const h = Math.min(26, 252 / n), y0 = y + 8, Y = (f) => y0 + (n - f + 0.5) * h, bx = W / 2 - 24, bw = 104, C = ["g0", "g1", "g3", "g4", "g2"], fs = Math.max(11, Math.min(14, h - 1)); for (let f = 1; f <= n; f++) { const q = st.sg ? st.sg[f - 1] : -1, d = st.D && st.D.includes(f), cvd = st.cv && f <= st.cv, bk = st.brk != null && q === st.brk, off = st.brk != null && !bk; g.box("f" + f, bx, Y(f), bw, h - 1.5, { t: "", r: 2, c: off ? "line" : bk ? (d ? "red" : "g1") : q >= 0 ? (st.bad ? (q % 2 ? "red" : "soft") : C[q % 5]) : cvd ? "g2" : "line", fill: off ? "pane" : q >= 0 || cvd ? (d && !st.bad ? "solid" : "tint") : "pane" }); if (h >= 12 || f % 2) g.text("n" + f, bx - bw / 2 - 14, Y(f), String(f), { size: fs, bold: d, c: d ? "ink" : "soft" }); } if (st.D) st.D.forEach((f, i) => { if (h >= 13 || i < st.D.length - 1 || st.D.length < 2 || f - st.D[i - 1] > 1) g.text("d" + i, bx + bw / 2 + 36, Y(f), st.brk === i ? ["lần 2: vỡ", "2: breaks"] : [`← lần ${i + 1}`, `← drop ${i + 1}`], { size: Math.min(13, fs + 1), bold: true, c: st.bad || st.brk === i ? "red" : C[i % 5] }); }); y = y0 + n * h + 8; }
    if (st.done) ans([`${out} lần`, `${outE} drop${n === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
