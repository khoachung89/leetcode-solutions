const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 875, Koko Eating Bananas. A faster speed never needs more hours, so the speeds read no, no, …, no, yes, yes, …. Halve the range each time to find the first yes. Viewers play, pause, step or scrub, switch language, change speed and try random a few piles and a number of hours.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 11, 6], 8] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 6, 7, 11], 8] },
    ex1: { name: ["Mỗi đống đúng một giờ", "One hour per pile"], input: [[5, 8, 2], 3] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const a = arr(r(1, 5), () => r(1, 12)); return [a, a.length + r(0, 8)];
  },
  code: [
    ["thấp = 1,     cao = đống lớn nhất", "lo = 1,     hi = largest pile"],
    ["chừng nào thấp < cao:", "while lo < hi:"],
    ["    giữa = (thấp + cao) // 2", "    mid = (lo + hi) // 2"],
    ["    giờ = tổng của ⌈đống / giữa⌉", "    hours = sum of ⌈pile / mid⌉"],
    ["    giờ ≤ h:     cao = giữa", "    hours ≤ h:     hi = mid"],
    ["    ngược lại:     thấp = giữa + 1", "    otherwise:     lo = mid + 1"],
    ["trả về thấp", "return lo"],
  ],

  record([A, H]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, M = A.reduce((a, b) => Math.max(a, b), 0), hr = (k) => A.reduce((a, p) => a + Math.ceil(p / k), 0), sum = A.reduce((a, b) => a + b, 0), av = Math.max(1, Math.ceil(sum / H)), S = []; let lo = 1, hi = M; while (lo < hi) { const m = Math.floor((lo + hi) / 2), t = hr(m), ok = t <= H; S.push({ lo, hi, m, t, ok }); if (ok) hi = m; else lo = m + 1; } const answer = lo, sm = n <= 6 && M <= 30, ta = hr(av), ho = (v) => `${numE(v)} hour${es(v)}`, mk = {}, fx = (x) => ({ ...x, mk: { ...mk } });
    push(0, ["Tốc độ ăn chậm nhất mà vẫn kịp", "The slowest speed that is in time"], [`${num(n)} đống chuối, có <b>${num(H)}</b> giờ. Mỗi giờ chọn một đống và ăn tối đa <b>k</b> quả, đống ít hơn k thì ăn hết rồi <b>nghỉ tới giờ sau</b>. Tìm k nhỏ nhất.`, `${numE(n)} pile${es(n)} of bananas and <b>${ho(H)}</b>. Each hour pick one pile and eat up to <b>k</b> from it; if fewer are left, finish it and <b>wait for the next hour</b>. Find the smallest k.`], fx({ k: 0, lo: 1, hi: M }));
    push(0, [`k = ${num(answer)}`, `k = ${numE(answer)}`], [`Mỗi khối là một giờ ăn: tổng cộng <b>${num(hr(answer))}</b> giờ, không quá ${num(H)}.`, `Each block is one hour: <b>${numE(hr(answer))}</b> in total, not over ${numE(H)}.`], fx({ k: answer, lo: 1, hi: M }));
    push(1, ["Chia trung bình?", "Take the average?"], ta > H ? [`${num(sum)} quả trong ${num(H)} giờ, vậy k = <b>${num(av)}</b>? Thật ra cần tới <b>${num(ta)}</b> giờ, vì giờ cuối của mỗi đống thường <b>không dùng hết</b>.`, `${numE(sum)} bananas in ${ho(H)}, so k = <b>${numE(av)}</b>? It really takes <b>${ho(ta)}</b>, since the last hour of a pile is often <b>not full</b>.`] : [`${num(sum)} quả trong ${num(H)} giờ cho k = ${num(av)}. Ở đây kịp, nhưng thường thì không, vì giờ cuối của mỗi đống hay <b>bị bỏ phí</b>. Thử từng k thì có thể tới <b>một tỉ</b> lần.`, `${numE(sum)} bananas in ${ho(H)} gives k = ${numE(av)}. It works here but often not, since the last hour of a pile is <b>partly wasted</b>. Trying every k can take <b>a billion</b> tries.`], fx({ k: av, lo: 1, hi: M, bad: ta > H }));
    push(2, ["Nhanh hơn thì không bao giờ tốn thêm giờ", "Faster never takes more hours"], ["Vậy các tốc độ xếp thành <b>không kịp, …, không kịp, kịp, …, kịp</b>. Ta chỉ cần tìm chỗ đổi, bằng cách <b>chia đôi</b> khoảng còn lại.", "So the speeds read <b>too slow, …, too slow, in time, …, in time</b>. We only need the change point, by <b>halving</b> what is left."], fx({ k: 0, lo: 1, hi: M, lines: [0] }));
    const show = S.length > 9 ? S.slice(0, 4) : S; show.forEach((t) => { mk[t.m] = t.ok ? 1 : -1; push(2, [`Thử k = ${num(t.m)}: ${num(t.t)} giờ, ${t.ok ? "kịp" : "không kịp"}`, `Try k = ${numE(t.m)}: ${ho(t.t)}, ${t.ok ? "in time" : "too slow"}`], t.ok ? [`Có thể chậm hơn nữa, nên <b>cao = ${num(t.m)}</b>.`, `Maybe slower still works, so <b>hi = ${numE(t.m)}</b>.`] : [`Mọi tốc độ từ ${num(t.m)} trở xuống đều hỏng: <b>thấp = ${num(t.m + 1)}</b>.`, `Every speed up to ${numE(t.m)} fails: <b>lo = ${numE(t.m + 1)}</b>.`], fx({ k: t.m, lo: t.ok ? t.lo : t.m + 1, hi: t.ok ? t.m : t.hi, bad: !t.ok, cur: t.m, lines: [1, 2, 3, t.ok ? 4 : 5] })); }); if (show.length < S.length) push(2, [`Thêm ${num(S.length - 4)} lần thử nữa`, `${numE(S.length - 4)} more tries`], ["Cứ chia đôi như vậy.", "Keep halving."], fx({ k: answer, lo: answer, hi: answer, lines: [1, 2, 3, 4, 5] })); if (!S.length) push(2, ["Chỉ có một tốc độ để chọn", "Only one speed to pick"], ["Đống lớn nhất có 1 quả, nên k = 1.", "The largest pile has 1, so k = 1."], fx({ k: 1, lo: 1, hi: 1, lines: [0, 1] }));
    end([`Tốc độ nhỏ nhất là <b>${num(answer)}</b>.`, `The smallest speed is <b>${numE(answer)}</b>.`], [`Thử ${num(S.length)} tốc độ thay vì tới ${num(M)}: <b>O(n log M)</b>, M là đống lớn nhất.`, `${numE(S.length)} speed${es(S.length)} tried instead of up to ${numE(M)}: <b>O(n log M)</b>, M is the largest pile.`], ["Đáp án có dạng <b>không … không, có … có</b> thì tìm nhị phân trên <b>chính đáp án</b>.", "When answers read <b>no … no, yes … yes</b>, binary search on <b>the answer itself</b>."], fx({ k: answer, lo: answer, hi: answer }));
    return { answer, steps, A: sm ? A : [], X: [av, answer, ...S.map((t) => t.m)].reduce((a, k) => Math.max(a, Math.ceil(M / k) * k, ...(sm ? A.map((p) => Math.ceil(p / k) * k) : [])), M), M, H, sm, answer };
  },

  draw(st, g, { A, X, M, H, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) { note("bb", ["(số quá lớn để vẽ)", "(numbers too large to draw)"]); note("bk", [`thấp = ${st.lo}, cao = ${st.hi}`, `lo = ${st.lo}, hi = ${st.hi}`], { size: 14 }); } else { const sw = 34, sr = 52, u = Math.min(22, (W - sw - sr - 8) / X), x0 = sw + (W - sw - sr - X * u) / 2, y0 = y + 16, c = st.bad ? "g1" : "g2"; let tot = 0; A.forEach((p, i) => { const cy = y0 + i * 31, q = st.k ? Math.ceil(p / st.k) : 0; tot += q; g.text("s" + i, x0 - 8, cy, String(p), { size: 14, bold: true, a: "end" }); if (!q) for (let j = 0; j < p; j++) g.box("u" + i + "_" + j, x0 + (j + 0.5) * u, cy, Math.max(4, u - 3), 20, { r: 4, c: "g0", fill: "tint" }); else { for (let j = 0; j < q; j++) { const v = Math.min(st.k, p - j * st.k), a = x0 + j * st.k * u, w = v * u; if (v < st.k) g.box("w" + i, a + (st.k * u) / 2, cy, st.k * u - 3, 22, { r: 4, c: "soft", fill: "none", dash: true, layer: 0 }); g.box("h" + i + "_" + j, a + w / 2, cy, w - 3, 22, { t: w > 18 ? String(v) : "", size: 13, bold: true, r: 4, c, fill: "tint" }); } g.text("q" + i, W - 8, cy, g.t([`${q} giờ`, `${q} h`]), { size: 13, a: "end", c: "soft" }); } }); y = y0 + A.length * 31; note("tt", st.k ? [`k = ${st.k}: tổng ${tot} giờ ${tot > H ? ">" : "≤"} ${H}`, `k = ${st.k}: ${tot} hour${tot === 1 ? "" : "s"} ${tot > H ? ">" : "≤"} ${H}`] : [`có ${H} giờ`, `${H} hour${H === 1 ? "" : "s"} available`], { size: 14, bold: true, c: st.k ? (tot > H ? "red" : "g2") : "ink" }); y += 4; const v = Math.min(26, (W - 14) / M), z0 = W / 2 - (M * v) / 2, cy = y + 26; g.text("kl", W / 2, y + 4, ["các tốc độ k", "the speeds k"], { size: 12.5, c: "soft" }); for (let k = 1; k <= M; k++) { const inn = k >= st.lo && k <= st.hi, m = st.mk[k]; g.box("k" + k, z0 + (k - 0.5) * v, cy, v - 2.5, 24, { t: v >= 18 ? String(k) : "", size: k > 9 ? 12 : 13, bold: inn, r: 5, c: m === 1 ? "g2" : m === -1 ? "red" : inn ? "g0" : "line", ink: inn ? undefined : "soft", fill: inn || m ? "tint" : "pane", on: st.cur === k || (st.done && k === answer) }); } y = cy + 22; note("lh", [`còn từ ${st.lo} tới ${st.hi}`, `left: ${st.lo} to ${st.hi}`], { size: 13, c: "soft" }); }
    if (st.done) ans(`k = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
