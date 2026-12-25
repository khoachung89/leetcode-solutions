const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 672, Bulb Switcher II. The order of presses is irrelevant and two presses of the same button cancel. So only which buttons are pressed an odd number of times counts, just 16 choices, and six bulbs decide the whole row. Viewers play, pause, step or scrub, switch language, change speed and try random up to nine bulbs and five presses.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [8, 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [2, 1] },
    ex1: { name: ["Bấm rất nhiều lần", "A great many presses"], input: [1000, 1000] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 9), r(0, 5)];
  },
  code: [
    ["chỉ cần xét min(n, 6) bóng đầu", "only the first min(n, 6) bulbs matter"],
    ["với mỗi cách chọn nút bấm lẻ lần (16 cách),     c = số nút được chọn:", "for each choice of buttons pressed oddly (16 ways),     c = buttons chosen:"],
    ["    c > số lần bấm,     hoặc phần dư lẻ:     bỏ qua", "    c > presses,     or the rest is odd:     skip"],
    ["    trạng thái = đảo đèn theo các nút đã chọn", "    state = flip the bulbs of the chosen buttons"],
    ["    ghi trạng thái vào tập", "    put the state into a set"],
    ["trả về số trạng thái khác nhau", "return the number of different states"],
  ],

  record([n, p]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const m = Math.min(n, 6), sh = Math.min(n, 9), B = [(i) => true, (i) => i % 2 === 0, (i) => i % 2 === 1, (i) => i % 3 === 1], FL = B.map((f) => Array.from({ length: sh }, (_, i) => (f(i + 1) ? 1 : 0))), set = new Set(), R = [], G = []; const pc = (x) => [0, 1, 2, 3].filter((b) => (x >> b) & 1); for (let c = 0; c <= 4; c++) { const ok = c <= p && (p - c) % 2 === 0, g0 = { c, ok, nw: 0, k: 0 }; for (let x = 0; x < 16; x++) { const L = pc(x); if (L.length !== c) continue; g0.k++; if (!ok) continue; const s = Array.from({ length: m }, (_, i) => (1 + L.filter((b) => B[b](i + 1)).length) % 2); const key = s.join(""), dup = set.has(key); if (!dup) { set.add(key); g0.nw++; } R.push({ L: L.map((b) => b + 1).join("+") || "–", s, dup, c }); } G.push(g0); } const answer = set.size, sq = p <= 10 ? [num(4 ** p), numE(4 ** p)] : [`4<sup>${num(p)}</sup>`, `4<sup>${numE(p)}</sup>`];
    push(0, ["Bấm xong có mấy kiểu sáng tắt?", "How many patterns after the presses?"], [`<b>${num(n)}</b> bóng đều đang sáng. Bốn nút: đảo <b>mọi bóng</b>, bóng <b>chẵn</b>, bóng <b>lẻ</b>, bóng <b>1, 4, 7…</b> Bấm đúng <b>${num(p)}</b> lần, có thể ra mấy trạng thái khác nhau?`, `<b>${numE(n)}</b> bulb${es(n)}, all on. Four buttons flip <b>all</b>, the <b>even</b>, the <b>odd</b>, and bulbs <b>1, 4, 7…</b> After exactly <b>${numE(p)}</b> press${p === 1 ? "" : "es"}, how many different states are possible?`], { v: 0 });
    push(0, [`${answer} trạng thái`, `${answer} state${es(answer)}`], ["Ít hơn hẳn số dãy bấm.", "Far fewer than the press sequences."], { v: 1, k: R.length, fi: 1 });
    push(1, ["Thử mọi dãy bấm?", "Try every press sequence?"], [`Mỗi lần có 4 nút, nên có <b>${sq[0]}</b> dãy bấm${p > 1 ? ", mà rất nhiều dãy ra cùng một kết quả" : ""}. ${p <= 10 ? "Với 1.000 lần bấm thì không thể." : "Không máy nào thử hết."}`, `With 4 buttons each time there are <b>${sq[1]}</b> sequences${p > 1 ? ", and very many give the same result" : ""}. ${p <= 10 ? "With 1,000 presses that is hopeless." : "No machine can try them all."}`], { v: 0 });
    push(2, ["Bấm hai lần là như chưa bấm", "Two presses cancel out"], ["Thứ tự bấm không quan trọng, và bấm một nút hai lần thì đèn trở lại như cũ. Chỉ cần biết <b>nút nào được bấm số lẻ lần</b>: 2 × 2 × 2 × 2 = <b>16</b> cách chọn.", "The order of presses does not matter, and pressing a button twice restores the bulbs. All that counts is <b>which buttons are pressed an odd number of times</b>: 2 × 2 × 2 × 2 = <b>16</b> choices."], { v: 0, lines: [1] });
    push(2, n > 6 ? ["Sáu bóng đầu quyết định cả hàng", "Six bulbs decide the whole row"] : [`Chỉ có ${n} bóng cần xem`, `Only ${n} bulb${es(n)} to look at`], n > 6 ? ["Chẵn lẻ lặp lại sau 2 bóng, nút thứ tư lặp lại sau 3 bóng. Nên bóng 7 luôn <b>giống hệt</b> bóng 1, bóng 8 giống bóng 2…", "Even and odd repeat every 2 bulbs, the fourth button every 3. So bulb 7 always <b>equals</b> bulb 1, bulb 8 equals bulb 2…"] : ["Hàng dài hơn thì cũng chỉ cần xem 6 bóng, vì các nút lặp lại sau mỗi 6 bóng.", "Even a longer row needs only 6 bulbs, since the buttons repeat every 6."], { v: 0, six: 1, lines: [0] });
    let seen = 0; for (const t of G) { if (!t.ok) continue; seen += t.k; push(2, t.c ? [`${t.c} nút bấm lẻ lần`, `${t.c} button${es(t.c)} pressed oddly`] : ["Không nút nào bấm lẻ lần", "No button pressed oddly"], [`${p - t.c ? `Còn ${num(p - t.c)} lần bấm thừa, ghép <b>từng cặp</b> cho triệt tiêu. ` : ""}${t.k} cách chọn, thêm <b>${t.nw}</b> trạng thái mới${t.k > t.nw ? `, ${t.k - t.nw} cái trùng` : ""}.`, `${p - t.c ? `The other ${numE(p - t.c)} press${p - t.c === 1 ? "" : "es"} cancel in <b>pairs</b>. ` : ""}${t.k} choice${es(t.k)}, <b>${t.nw}</b> new state${es(t.nw)}${t.k > t.nw ? `, ${t.k - t.nw} repeated` : ""}.`], { v: 1, k: seen, c: t.c, lines: [1, 2, 3, 4] }); }
    const no = G.filter((t) => !t.ok).map((t) => t.c); push(2, ["Các cách chọn còn lại không được", "The other choices are impossible"], [`Chọn ${no.join(", ")} nút thì ${no.some((c) => c > p) ? "không đủ lần bấm hoặc " : ""}thừa một số lẻ lần bấm, không triệt tiêu hết được.`, `With ${no.join(", ")} buttons ${no.some((c) => c > p) ? "there are too few presses, or " : ""}an odd number of presses is left over and cannot cancel.`], { v: 1, k: R.length, fi: 1, lines: [2, 5] });
    end([`Có <b>${answer}</b> trạng thái khác nhau.`, `There ${answer === 1 ? "is" : "are"} <b>${answer}</b> different state${es(answer)}.`], ["Luôn chỉ 16 cách chọn trên 6 bóng: <b>O(1)</b>, dù n và số lần bấm lớn tới đâu.", "Always 16 choices on 6 bulbs: <b>O(1)</b>, however large n and the presses are."], ["Thao tác <b>đổi chỗ được</b> và <b>làm hai lần thì hết</b>: chỉ cần xét chẵn hay lẻ.", "Operations that <b>commute</b> and <b>cancel when repeated</b>: only odd or even matters."], { v: 1, k: R.length, fi: 1 });
    return { answer, steps, n, sh, m, FL, R, answer };
  },

  draw(st, g, { n, sh, m, FL, R, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!st.v) { const sw = 100, cw = Math.min(34, (W - sw - 8) / sh), x0 = (W + sw - sh * cw) / 2, X = (i) => x0 + (i + 0.5) * cw, d = Math.min(26, cw - 4), nm = [["1. mọi bóng", "1. all"], ["2. chẵn", "2. even"], ["3. lẻ", "3. odd"], ["4. 1, 4, 7…", "4. 1, 4, 7…"]], t0 = y + 20; g.text("lb", x0 - 10, t0, ["bóng đèn", "bulbs"], { size: 13, a: "end", c: "soft" }); for (let i = 0; i < sh; i++) { const o = st.six && i >= 6; g.box("b" + i, X(i), t0, d, d, { t: String(i + 1), size: 13, bold: true, r: d / 2, c: o ? "soft" : "g1", fill: o ? "tint" : "solid", dash: o }); } nm.forEach((w, q) => { const yy = t0 + 44 + q * 34; g.text("n" + q, x0 - 10, yy, w, { size: 13.5, bold: true, a: "end", c: "g0" }); for (let i = 0; i < sh; i++) g.box("f" + q + "_" + i, X(i), yy, d, d, { t: FL[q][i] ? "⇄" : "", size: 14, bold: true, r: 5, c: st.six && i >= 6 ? "soft" : FL[q][i] ? "g0" : "line", fill: FL[q][i] ? "tint" : "pane" }); }); y = t0 + 44 + 3 * 34 + 26; if (n > sh) note("mr", ["… và cứ thế lặp lại", "… and so on, repeating"], { size: 13, c: "soft" }); } else { const cw = 25, sw = 70, x0 = (W + sw - 56 - m * cw) / 2, X = (i) => x0 + (i + 0.5) * cw; note("hd", ["số của nút bấm lẻ lần → các bóng", "numbers of the buttons used → bulbs"], { size: 12.5, c: "soft" }); const t0 = y + 14; R.forEach((q, j) => { if (j >= st.k) return; const yy = t0 + j * 28, now = st.c === q.c; g.text("r" + j, x0 - 12, yy, q.L, { size: 13.5, bold: true, a: "end", c: now ? "g0" : "ink" }); q.s.forEach((v, i) => g.box("s" + j + "_" + i, X(i), yy, 20, 20, { r: 10, c: v ? "g1" : "line", fill: v ? (q.dup ? "tint" : "solid") : "pane" })); g.text("u" + j, X(m - 1) + 20, yy, q.dup ? ["trùng", "again"] : ["mới", "new"], { size: 12.5, a: "start", c: q.dup ? "soft" : "g2", bold: !q.dup }); }); y = t0 + (R.length - 1) * 28 + 22; note("lg", ["cam: đang sáng, trống: đã tắt", "orange: on, empty: off"], { size: 12, c: "soft" }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
