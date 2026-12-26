const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 319, Bulb Switcher. Watch one bulb instead of one round. Bulb k is touched once per divisor of k, divisors come in pairs, and only a square has one left over, so the answer is the number of squares up to n. Viewers play, pause, step or scrub, switch language, change speed and try random from 1 to 14 bulbs.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [3] },
    ex1: { name: ["Vừa đúng số chính phương", "Exactly a square"], input: [16] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(1, 14)];
  },
  code: [
    ["bóng k bị chạm ở vòng d   ⇔   d là ước của k", "bulb k is touched in round d   ⇔   d divides k"],
    ["các ước đi theo cặp   (d,   k / d)", "divisors come in pairs   (d,   k / d)"],
    ["số ước lẻ   ⇔   có d = k / d   ⇔   k = d × d", "an odd count   ⇔   some d = k / d   ⇔   k = d × d"],
    ["trả về số các số chính phương trong 1..n     =     ⌊√n⌋", "return how many squares are in 1..n     =     ⌊√n⌋"],
  ],

  record([N]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let q = Math.floor(Math.sqrt(N)); while (q * q > N) q--; while ((q + 1) * (q + 1) <= N) q++; const answer = q, sm = N <= 16 && N > 0, st0 = (m) => Array.from({ length: sm ? N : 0 }, (_, i) => { let c = 0; for (let d = 1; d <= m; d++) if ((i + 1) % d === 0) c++; return c % 2; }), dv = (k) => { const o = []; for (let d = 1; d * d <= k; d++) if (k % d === 0) o.push([d, k / d]); return o; }, sq = q * q; let ns = 0; for (let k = 2; k <= Math.min(N, 16); k++) if (Math.sqrt(k) % 1 && dv(k).length >= (ns ? dv(ns).length : 1)) ns = k; const SQ = Array.from({ length: Math.min(q, 6) }, (_, i) => (i + 1) * (i + 1)), sl = (f) => SQ.map(f).join(", ") + (q > 6 ? `, …, ${f(sq)}` : "");
    if (sm && st0(N).reduce((a, b) => a + b, 0) !== answer) throw new Error("bulbs");
    push(0, [`${num(N)} bóng đèn, ${num(N)} vòng bật tắt`, `${numE(N)} bulb${es(N)}, ${numE(N)} round${es(N)} of switching`], ["Lúc đầu đều tắt. Vòng d đổi trạng thái các bóng <b>d, 2d, 3d…</b>. Cuối cùng còn mấy bóng sáng?", "All start off. Round d flips the bulbs <b>d, 2d, 3d…</b>. How many are on at the end?"], { on: st0(0), m: 0 });
    push(0, [`Còn ${num(answer)} bóng sáng`, `${numE(answer)} bulb${es(answer)} stay${answer === 1 ? "s" : ""} on`], [N ? `Đó là các bóng ${sl(num)}.` : "Không có bóng nào.", N ? `They are bulb${es(answer)} ${sl(numE)}.` : "There are no bulbs."], { on: st0(N), m: 0 });
    push(1, ["Làm đúng từng vòng?", "Play out every round?"], ["Được, nhưng n có thể là <b>1 tỉ</b>: tổng cộng hơn 20 tỉ lần bật tắt.", "It works, but n may be <b>a billion</b>: more than 20 billion flips in all."], { on: st0(0), m: 0 });
    if (sm) for (let d = 1; d <= Math.min(3, N); d++) push(2, [`Vòng ${d}: ${d === 1 ? "chạm mọi bóng" : `cứ ${d} bóng chạm một`}`, `Round ${d}: ${d === 1 ? "touch every bulb" : `touch every ${d === 2 ? "2nd" : "3rd"} one`}`], [`Đang sáng: ${st0(d).reduce((a, b) => a + b, 0)} bóng.`, `Now on: ${st0(d).reduce((a, b) => a + b, 0)}.`], { on: st0(d), m: d, hr: d }); if (sm && N > 3) push(2, ["Làm nốt các vòng còn lại", "Finish the remaining rounds"], ["Mỗi dấu chấm là một lần chạm. Giờ nhìn theo <b>cột</b>: các dấu chấm của bóng k nằm ở <b>các ước của k</b>.", "Each dot is one touch. Now look down a <b>column</b>: the dots of bulb k sit at <b>the divisors of k</b>."], { on: st0(N), m: N, lines: [0] });
    if (sm && ns) push(2, [`Bóng ${ns}: các ước đi theo cặp`, `Bulb ${ns}: divisors pair up`], [`${dv(ns).map((p) => p.join(" × ")).join(", ")}. Số lần chạm <b>chẵn</b> nên cuối cùng <b>tắt</b>.`, `${dv(ns).map((p) => p.join(" × ")).join(", ")}. An <b>even</b> number of touches, so it ends <b>off</b>.`], { on: st0(N), m: N, k: ns, pr: dv(ns), lines: [1] });
    if (sm) push(2, [`Bóng ${sq}: ${q} × ${q}, một ước lẻ đôi`, `Bulb ${sq}: ${q} × ${q}, one divisor left over`], [`${q} ghép với chính nó, chỉ tính <b>một lần</b>. Số lần chạm <b>lẻ</b> nên bóng <b>sáng</b>.`, `${q} pairs with itself and counts <b>once</b>. An <b>odd</b> number of touches, so the bulb is <b>on</b>.`], { on: st0(N), m: N, k: sq, pr: dv(sq), lines: [1, 2] }); else push(2, ["Bóng k bị chạm một lần cho mỗi ước", "Bulb k is touched once per divisor"], ["Các ước đi theo cặp, trừ khi <b>k = d × d</b>. Chỉ số chính phương mới sáng.", "Divisors pair up unless <b>k = d × d</b>. Only squares stay on."], { on: st0(N), m: 0, lines: [0, 1, 2] });
    push(2, ["Đếm số chính phương", "Count the squares"], [N ? `${sl(num)}: tới ${num(q)} × ${num(q)} = ${num(sq)} ≤ ${num(N)}, còn ${num(q + 1)} × ${num(q + 1)} = ${num((q + 1) * (q + 1))} thì quá.` : "Không có số nào.", N ? `${sl(numE)}: up to ${numE(q)} × ${numE(q)} = ${numE(sq)} ≤ ${numE(N)}, while ${numE(q + 1)} × ${numE(q + 1)} = ${numE((q + 1) * (q + 1))} is too large.` : "There are none."], { on: st0(N), m: N, sq: 1, lines: [3] });
    end([`Còn <b>${num(answer)}</b> bóng sáng.`, `<b>${numE(answer)}</b> bulb${es(answer)} on.`], ["Chỉ một phép căn: <b>O(1)</b>.", "A single square root: <b>O(1)</b>."], ["Mô phỏng quá lâu thì đổi góc nhìn: <b>theo dõi một vật</b> thay vì một bước.", "When simulating is too slow, switch sides: <b>follow one object</b> instead of one step."], { on: st0(N), m: N, sq: 1 });
    return { answer, steps, N, sm, as: num(answer), answer };
  },

  draw(st, g, { N, sm, as }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", N ? ["(quá nhiều bóng để vẽ)", "(too many bulbs to draw)"] : ["(không có bóng nào)", "(no bulbs)"]); else { const sw = 46, cw = Math.min(30, (W - sw - 4) / N), x0 = (W - sw - N * cw) / 2 + sw, X = (k) => x0 + (k - 0.5) * cw, rh = Math.min(22, cw), y1 = y + 16, t0 = y1 + 28 + rh / 2, Y = (d) => t0 + (d - 1) * rh; g.text("s0", x0 - 8, y1, g.t(["bóng", "bulb"]), { size: 12, c: "soft", a: "end" }); st.on.forEach((v, i) => { const k = i + 1, me = st.k === k, z = Math.min(28, cw - 1.5); g.box("b" + k, X(k), y1, z, z, { t: String(k), size: Math.max(11, Math.min(14, z * 0.52)), bold: true, r: z / 2, c: v ? "g1" : "soft", fill: v ? "solid" : "tint", on: me }); }); const pc = {}; (st.pr || []).forEach(([a, b], i) => { pc[a] = pc[b] = a === b ? "g1" : ["g2", "g3", "g0", "g4"][i % 4]; }); for (let d = 1; d <= N; d++) { const on = d <= st.m; g.text("r" + d, x0 - 8, Y(d), String(d), { size: 11.5, a: "end", c: on ? (st.hr === d || (st.k && st.k % d === 0) ? "g0" : "soft") : "line", bold: st.hr === d || (!!st.k && st.k % d === 0) }); g.line("h" + d, x0, Y(d), x0 + N * cw, Y(d), { c: "line", w: 1 }); if (on) for (let k = d; k <= N; k += d) { const me = st.k === k, sqr = st.sq && k === d * d, z = me || sqr ? 11 : 8, c = me ? pc[d] : sqr ? "g1" : st.k || st.sq ? "line" : st.hr === d ? "g0" : "soft"; g.box("d" + d + "_" + k, X(k), Y(d), z, z, { t: "", r: z / 2, c, fill: "solid" }); } } (st.pr || []).forEach(([a, b], i) => { if (a === b) return; const L = X(st.k) - x0 > (N * cw) / 2; g.line("p" + i, X(st.k) + (L ? -7 : 7), Y(a), X(st.k) + (L ? -7 : 7), Y(b), { c: pc[a], w: 2.4, bend: (L ? -1 : 1) * Math.min(cw * 2.6, 6 + (b - a) * 3.4), layer: 2 }); }); y = Y(N) + 16; }
    if (st.done) ans([as, as.replace(/\./g, ",")]);
    g.text("floor", 0, y, "");
  },
};
