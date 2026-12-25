const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1654, Minimum Jumps to Reach Home. Spread out in waves, but remember two things for each spot: where the bug is and whether its last jump went back. The same spot reached both ways is two different states. Viewers play, pause, step or scrub, switch language, change speed and try random jump lengths, forbidden spots and homes.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4], 5, 2, 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[14, 4, 18, 1, 15], 3, 15, 9] },
    ex1: { name: ["Không về được", "Cannot get home"], input: [[2], 2, 1, 1] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const x = r(0, 9), F = [...new Set(arr(r(1, 3), () => r(1, 12)))].filter((v) => v !== x); return [F.length ? F : [x + 1], r(1, 5), r(1, 6), x];
  },
  code: [
    ["trần = max(x, các ô cấm) + a + b", "limit = max(x, forbidden) + a + b"],
    ["hàng đợi = [(0, tới)],     bước = 0", "queue = [(0, forward)],     steps = 0"],
    ["mỗi đợt, với từng (p, kiểu) trong hàng:", "each wave, for every (p, kind) in the queue:"],
    ["    p = x → trả về bước", "    p = x → return steps"],
    ["    tới p + a:     không cấm, không quá trần,     trạng thái mới → thêm", "    forward to p + a:     allowed, within limit,     new state → add"],
    ["    lùi về p − b:     chỉ khi vừa rồi không lùi", "    back to p − b:     only if the last jump was not back"],
    ["    hết đợt: bước + 1", "    wave done: steps + 1"],
    ["trả về −1", "return −1"],
  ],

  record([F, a, b, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const bad = new Set(F), lim = Math.max(x, ...F) + a + b, run = (nv) => { const D = [new Map([[0, 0]]), new Map()], P = new Map(); let q = [[0, 0]], s = 0; while (q.length) { const nx = []; for (const [p, k] of q) { if (p === x) return { s, D, P, k }; const cand = [[p + a, 0]]; if (!k) cand.push([p - b, 1]); for (const [z, t] of cand) { if (z < 0 || z > lim || bad.has(z) || D[t].has(z) || (nv && (D[0].has(z) || D[1].has(z)))) continue; D[t].set(z, s + 1); P.set(z * 2 + t, p * 2 + k); nx.push([z, t]); } } q = nx; s++; } return { s: -1, D, P }; }, R = run(false), N = run(true), answer = R.s, fz = (D) => [...D].filter((e) => answer < 0 || e[1] <= answer), S0 = fz(R.D[0]), S1 = fz(R.D[1]), last = Math.max(...S0.concat(S1).map((p) => p[1])), hi = Math.max(x, ...F, ...S0.concat(S1).map((p) => p[0])), sm = hi <= 18 && last <= 12, path = []; if (sm && answer >= 0) { let c = x * 2 + R.k; while (c !== undefined) { path.unshift(Math.floor(c / 2)); c = R.P.get(c); } } const nb = N.s !== answer, fv = F.length <= 6 ? F.join(", ") : `${num(F.length)}`, sp = path.join(" → ");
    push(0, ["Con bọ nhảy về nhà", "A bug hops home"], [`Từ 0, mỗi bước <b>tới ${num(a)}</b> hoặc <b>lùi ${num(b)}</b>. Không lùi hai lần liền, không xuống dưới 0, tránh các ô cấm. Ít nhất mấy bước tới ô <b>${num(x)}</b>?`, `From 0, each jump goes <b>forward ${numE(a)}</b> or <b>back ${numE(b)}</b>. Never back twice in a row, never below 0, never on a forbidden spot. Fewest jumps to <b>${numE(x)}</b>?`], { k: -1 });
    push(0, answer < 0 ? ["Không về được: −1", "No way home: −1"] : [`${num(answer)} bước`, `${numE(answer)} jump${es(answer)}`], answer < 0 ? ["Không có đường nào.", "No route exists."] : sm ? [`${sp}.`, `${sp}.`] : ["Có đường về.", "There is a way home."], { k: -1, pt: answer >= 0 });
    push(1, ["Mỗi ô chỉ ghé một lần?", "Visit each spot once?"], nb ? [`Đánh dấu theo ô thì ra <b>${num(N.s).replace("-", "−")}</b>, sai. Có ô bị tới <b>bằng bước lùi</b> trước, nên lần tới bằng bước tiến, còn được lùi tiếp, lại bị bỏ.`, `Marking spots alone gives <b>${numE(N.s).replace("-", "−")}</b>, which is wrong. A spot reached <b>by a back jump</b> first blocks the forward arrival, which could still go back.`] : ["Chưa đủ: cùng một ô, tới bằng bước tiến thì <b>còn được lùi</b>, tới bằng bước lùi thì không.", "Not enough: at the same spot, a forward arrival <b>may still go back</b>, a backward one may not."], { k: -1 });
    push(2, ["Hai trạng thái cho mỗi ô", "Two states per spot"], [`Hàng trên: vừa <b>tới</b>. Hàng dưới: vừa <b>lùi</b>. Loang từng đợt từ 0, và không cần đi quá ${num(lim)}.`, `Top row: just went <b>forward</b>. Bottom row: just went <b>back</b>. Spread in waves from 0, never needing to pass ${numE(lim)}.`], { k: 0, lines: [0, 1] });
    if (sm) { for (let s = 1; s <= last; s++) { const f = S0.filter((p) => p[1] === s).map((p) => p[0]), bk = S1.filter((p) => p[1] === s).map((p) => p[0]), hit = answer === s; push(2, hit ? [`Đợt ${s}: tới nhà!`, `Wave ${s}: home!`] : [`Đợt ${s}`, `Wave ${s}`], [[f.length ? `Tới: ${f.join(", ")}.` : "", bk.length ? `Lùi về: ${bk.join(", ")}.` : ""].filter(Boolean).join(" "), [f.length ? `Forward to: ${f.join(", ")}.` : "", bk.length ? `Back to: ${bk.join(", ")}.` : ""].filter(Boolean).join(" ")], { k: s, now: s, lines: hit ? [2, 3] : [2, 4, 5, 6] }); } if (answer < 0) push(2, ["Hết chỗ loang", "Nowhere left to spread"], ["Không còn trạng thái mới mà chưa chạm nhà.", "No new states, and home was never reached."], { k: last, lines: [7] }); } else push(2, ["Loang theo từng đợt", "Spread wave by wave"], ["Mỗi trạng thái chỉ xử lý một lần.", "Each state is handled once."], { k: 0, lines: [2, 3, 4, 5, 6] });
    end(answer < 0 ? ["Không về được: <b>−1</b>.", "No way home: <b>−1</b>."] : [`Về nhà sau <b>${num(answer)}</b> bước.`, `Home in <b>${numE(answer)}</b> jump${es(answer)}.`], ["Hai trạng thái cho mỗi ô tới trần: <b>O(trần)</b>.", "Two states per spot up to the limit: <b>O(limit)</b>."], ["Luật phụ thuộc <b>bước vừa rồi</b>? Đưa nó vào trạng thái khi loang.", "A rule depends on <b>the previous move</b>? Make it part of the state."], { k: last, pt: answer >= 0, lines: [answer < 0 ? 7 : 3] });
    return { answer, steps, F: sm ? F : [], S0: sm ? S0 : [], S1: sm ? S1 : [], path, x, hi: sm ? hi : 0, sm, av: String(answer).replace("-", "−"), answer };
  },

  draw(st, g, { F, S0, S1, path, x, hi, sm, av, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(trục số quá dài để vẽ)", "(line too long to draw)"]); else { const sw = 34, u = Math.min(34, (W - sw - 8) / (hi + 1)), x0 = (W - sw - u * (hi + 1)) / 2 + sw, X = (p) => x0 + (p + 0.5) * u, y0 = y + 66, fs = Math.min(15, u * 0.72); for (let p = 0; p <= hi; p++) { const fb = F.includes(p), hm = p === x; g.box("p" + p, X(p), y0, u - 2, 26, { t: String(p), size: Math.max(11, Math.min(14, u * 0.68)), bold: hm || fb, r: 4, c: fb ? "red" : hm ? "g2" : "line", fill: fb || hm ? "tint" : "pane", on: hm }); if (fb) g.text("x" + p, X(p), y0 - 21, "✗", { size: 13, bold: true, c: "red" }); } g.text("hm", X(x), y0 - 22, "★", { size: 16, bold: true, c: "g2" }); if (st.pt) path.slice(1).forEach((p, i) => { const q = path[i]; g.line("j" + i, X(q), y0 - 14, X(p), y0 - 14, { c: p > q ? "g0" : "g1", w: 2.2, arrow: true, bend: (p > q ? 1 : -1) * Math.min(42, 12 + Math.abs(X(p) - X(q)) * 0.3) }); }); y = y0 + 20; if (st.k >= 0) { [[S0, ["tới", "fwd"], "g0"], [S1, ["lùi", "back"], "g1"]].forEach(([S, nm, c], r) => { const yy = y + 18 + r * 32; g.text("rl" + r, 17, yy, nm, { size: 13, bold: true, c }); for (let p = 0; p <= hi; p++) { const e = S.find((z) => z[0] === p), sh = e && e[1] <= st.k; g.box(`s${r}_${p}`, X(p), yy, u - 2, 27, { t: sh ? String(e[1]) : "", size: Math.max(11, fs), bold: true, r: 4, c: sh ? c : "line", fill: sh ? "tint" : "pane", on: sh && st.now === e[1] }); } }); y += 74; } }
    if (st.done) ans(answer < 0 ? av : [`${av} bước`, `${av} jump` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
