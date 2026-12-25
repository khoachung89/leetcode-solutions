const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1054, Distant Barcodes. Slots 0, 2, 4, … never touch each other. Lay the most frequent code there first, go on with the others, and wrap round to slots 1, 3, 5, … No heap is needed. Viewers play, pause, step or scrub, switch language, change speed and try random short lists that can be arranged.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 3, 2, 2, 1, 2, 2]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 1, 2, 2, 3, 3]] },
    ex1: { name: ["Mỗi mã một lần", "Each code once"], input: [[4, 1, 3, 2]] },
  },
  expected: () => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const a = arr(r(1, 9), () => r(1, 4)), c = {}; a.forEach((v) => { c[v] = (c[v] || 0) + 1; }); if (Math.max(...Object.values(c)) <= Math.ceil(a.length / 2)) return [a]; }
  },
  code: [
    ["đếm số lần của mỗi mã", "count each code"],
    ["xếp các mã theo số lần giảm dần", "order the codes by count, largest first"],
    ["chỗ = 0", "slot = 0"],
    ["với mỗi mã, lặp đủ số lần:", "for each code, as often as it occurs:"],
    ["    đặt mã vào chỗ,     chỗ + 2", "    put it in the slot,     slot + 2"],
    ["    quá cuối dãy:     chỗ = 1", "    past the end:     slot = 1"],
    ["trả về dãy", "return the list"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, ct = {}; A.forEach((v) => { ct[v] = (ct[v] || 0) + 1; }); const ks = Object.keys(ct).map(Number).sort((a, b) => ct[b] - ct[a] || a - b), od = ks.flatMap((v) => A.map((x, i) => (x === v ? i : -1)).filter((i) => i >= 0)), sl = []; let p = 0; const answer = Array(n); od.forEach((i) => { sl[i] = p; answer[p] = A[i]; p += 2; if (p >= n && p % 2 === 0) p = 1; }); for (let i = 1; i < n; i++) if (answer[i] === answer[i - 1]) throw new Error("adjacent"); const sm = n <= 12 && ks.length <= 8 && Math.max(...A) < 1000, nv = [], lf = A.map((_, i) => i); if (sm) for (;;) { const j = lf.findIndex((i) => !nv.length || A[i] !== A[nv.at(-1)]); if (j < 0) break; nv.push(lf.splice(j, 1)[0]); } const hf = Math.ceil(n / 2);
    push(0, ["Không cho hai mã giống nhau đứng cạnh", "No two equal codes side by side"], [`Xếp lại ${num(n)} mã. Đề bảo đảm luôn có cách, trả về cách nào cũng được.`, `Rearrange ${numE(n)} code${es(n)}. A way always exists, and any one will do.`], { k: 0, o: 0 });
    push(0, sm && n <= 9 ? [`Ví dụ: ${answer.join(", ")}`, `For example: ${answer.join(", ")}`] : ["Có thể có nhiều đáp án", "There may be many answers"], [`Mã nhiều nhất có ${num(ct[ks[0]])} cái.`, `The most frequent code occurs ${numE(ct[ks[0]])} time${es(ct[ks[0]])}.`], { k: n, o: 0, sl: 1 });
    push(1, ["Cứ đặt mã nào khác mã vừa đặt?", "Just place any code unlike the last one?"], sm && lf.length ? [`<b>Kẹt</b>: còn ${lf.length} mã ${A[lf[0]]} mà mã cuối cũng là ${A[lf[0]]}. Mã nhiều nhất phải được rải ra sớm.`, `<b>Stuck</b>: ${lf.length} code${es(lf.length)} ${A[lf[0]]} left, and the last one placed is ${A[lf[0]]} too. The most frequent code must be spread out early.`] : ["Lần này không kẹt. Nhưng nếu để dồn mã nhiều nhất lại cuối thì chúng phải đứng cạnh nhau.", "It works this time. But if the most frequent code is left for the end, its copies must touch."], { k: 0, o: 0, nv: sm ? nv : null, bad: lf.length > 0 && sm });
    push(2, ["Các chỗ 0, 2, 4, … không chạm nhau", "Slots 0, 2, 4, … never touch"], [`Có ${num(hf)} chỗ như vậy, vừa đủ cho mã nhiều nhất. Xếp các mã theo <b>số lần giảm dần</b>, rồi rải theo đường 0, 2, 4, …, 1, 3, 5, …`, `There ${hf === 1 ? "is 1 such slot" : `are ${numE(hf)} of them`}, enough for the most frequent code. Order codes by <b>count, largest first</b>, and lay them along 0, 2, 4, …, 1, 3, 5, …`], { k: 0, o: 1, sl: 1, lines: [0, 1, 2] });
    if (sm) { let q = 0; ks.forEach((v) => { const a = q, sp = []; for (let j = 0; j < ct[v]; j++) sp.push(sl[od[q++]]); push(2, [`Mã ${v} vào chỗ ${sp.join(", ")}`, `Code ${v} takes slot${es(sp.length)} ${sp.join(", ")}`], sp.some((x) => x % 2) && sp.some((x) => x % 2 === 0) ? ["Hết chỗ chẵn nên <b>vòng về chỗ 1</b>. Hai đầu cách xa nhau, không chạm.", "Even slots ran out, so <b>wrap round to slot 1</b>. The two ends are far apart and do not touch."] : [sp[0] % 2 ? "Tiếp tục trên các chỗ lẻ." : "Trên các chỗ chẵn, cách nhau một ô.", sp[0] % 2 ? "Going on over the odd slots." : "On even slots, one apart."], { k: q, o: 1, sl: 1, v, lines: sp.some((x) => x % 2) && sp.some((x) => x % 2 === 0) ? [3, 4, 5] : [3, 4] }); }); } else push(2, ["Rải từng mã", "Lay down each code"], [`${num(ks.length)} mã khác nhau.`, `${numE(ks.length)} different codes.`], { k: 0, o: 1, sl: 1, lines: [3, 4, 5] });
    end([sm ? `<b>[${answer.join(", ")}]</b>` : `Đã xếp xong ${num(n)} mã.`, sm ? `<b>[${answer.join(", ")}]</b>` : `All ${numE(n)} codes are placed.`], ["Đếm, sắp k mã khác nhau rồi rải: <b>O(n + k log k)</b>.", "Count, sort k different codes, lay down: <b>O(n + k log k)</b>."], ["Cần giãn cách? Hãy <b>rải thứ nhiều nhất trước</b>, vào những chỗ vốn đã cách nhau.", "Need spacing? <b>Spread the most frequent first</b>, over slots that are apart anyway."], { k: n, o: 1, sl: 1 });
    return { answer, steps, A: sm ? A : [], od, slt: sl, ks, ct, n, sm, answer };
  },

  draw(st, g, { A, od, slt, ks, ct, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều mã để vẽ)", "(too many codes to draw)"]); else { const C = ["g1", "g0", "g3", "g4", "g2"], co = (i) => C[ks.indexOf(A[i]) % 5], u = Math.min(42, (W - 12) / n), X = (p) => W / 2 + (p - (n - 1) / 2) * u, h = 36, y1 = y + 18, y2 = y1 + 62, rk = []; od.forEach((i, p) => { rk[i] = p; }); const fs = (v) => Math.max(11, Math.min(18, ((u - 8) / String(v).length) * 1.6)), s2 = st.sl || st.nv; if (s2) for (let p = 0; p < n; p++) { const ev = st.sl && p % 2 === 0; g.box("s" + p, X(p), y2, u - 3, h + 3, { r: 7, c: ev ? "g2" : "line", fill: "pane", dash: true, layer: 0 }); g.text("sx" + p, X(p), y2 + 32, String(p), { size: 12.5, bold: ev, c: ev ? "g2" : "soft" }); } A.forEach((v, i) => { const dn = st.nv ? st.nv.includes(i) : st.k && rk[i] < st.k, pt = st.nv ? st.nv.indexOf(i) : slt[i]; g.box("c" + i, X(dn ? pt : st.o ? rk[i] : i), dn ? y2 : y1, u - 7, h - 4, { t: String(v), size: fs(v), bold: true, r: 6, c: st.bad && !dn ? "red" : co(i), fill: "tint", on: st.v === v || (st.bad && !dn) }); }); y = s2 ? y2 + 42 : y1 + 26; if (st.o || !s2) chips("ct", ks.map((v) => g.t(["mã ", "code "]) + v + " × " + ct[v]), (v, i) => C[i % 5] + (st.v === ks[i] ? "!" : ""), { size: 13.5, h: 27 }); }
    if (st.done) ans(["không có hai mã giống nhau kề nhau", "no equal neighbours"]);
    g.text("floor", 0, y, "");
  },
};
