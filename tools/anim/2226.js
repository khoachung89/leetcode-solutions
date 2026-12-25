const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2226, Maximum Candies Allocated to K Children. Guess a share size and just count how many shares the piles give. Bigger shares never give more of them, so binary search the largest size that still serves everyone. Viewers play, pause, step or scrub, switch language, change speed and try random a few piles and children.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 11, 6, 9], 6] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 8, 6], 3] },
    ex1: { name: ["Không đủ cho mọi em", "Not enough for everyone"], input: [[2, 5], 11] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 5), () => r(1, 14)), r(1, 12)];
  },
  code: [
    ["đủ(x):   tổng của (đống / x, làm tròn xuống) ≥ k", "enough(x):   sum of (pile / x, rounded down) ≥ k"],
    ["trái = 0,     phải = đống lớn nhất", "lo = 0,     hi = largest pile"],
    ["khi trái < phải:     giữa = (trái + phải + 1) / 2", "while lo < hi:     mid = (lo + hi + 1) / 2"],
    ["    đủ(giữa):   trái = giữa", "    enough(mid):   lo = mid"],
    ["    không đủ:   phải = giữa − 1", "    not enough:   hi = mid − 1"],
    ["trả về trái", "return lo"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const mx = Math.max(...A), sm = A.length <= 6 && mx <= 16, cnt = (x) => A.reduce((a, c) => a + Math.floor(c / x), 0), sum = A.reduce((a, b) => a + b, 0), av = Math.min(mx, Math.floor(sum / k)), T = []; let lo = 0, hi = mx; while (lo < hi) { const md = Math.floor((lo + hi + 1) / 2), c = cnt(md), ok = c >= k, a = lo, b = hi; if (ok) lo = md; else hi = md - 1; T.push({ md, c, ok, a, b, lo, hi }); } const answer = lo;
    push(0, [`Chia kẹo đều cho ${num(k)} em`, `Equal shares for ${numE(k)} ${k === 1 ? "child" : "children"}`], ["Mỗi em một phần, các phần <b>bằng nhau</b>. Được chia nhỏ một đống, <b>không được gộp</b>. Phần lớn nhất là bao nhiêu?", "One share each, all <b>equal</b>. Piles may be split but <b>not merged</b>. How large can a share be?"], {});
    push(0, [`Mỗi em ${num(answer)} viên`, `${numE(answer)} cand${answer === 1 ? "y" : "ies"} each`], answer ? [`Các đống cho <b>${num(cnt(answer))}</b> phần như vậy.`, `The piles give <b>${numE(cnt(answer))}</b> such shares.`] : ["Kẹo ít hơn số em.", "There are fewer candies than children."], { x: answer || null, ok: true });
    push(1, ["Lấy tổng chia đều?", "Total divided by children?"], av > answer && av ? [`${num(sum)} / ${num(k)} → ${num(av)}. Nhưng cắt phần ${num(av)} chỉ được <b>${num(cnt(av))}</b> phần, vì mẩu thừa không gộp được.`, `${numE(sum)} / ${numE(k)} → ${numE(av)}. But shares of ${numE(av)} give only <b>${numE(cnt(av))}</b>, since leftovers cannot be merged.`] : ["Lần này trùng, nhưng <b>mẩu thừa không gộp được</b> nên thường không đúng.", "It agrees here, but <b>leftovers cannot be merged</b>, so it usually fails."], { x: av || null, ok: av <= answer });
    push(2, ["Đoán cỡ phần rồi kiểm tra", "Guess a size and test it"], ["Cỡ x: mỗi đống cho đống / x phần. x càng lớn, số phần <b>càng ít</b>. Vậy tìm nhị phân được.", "With size x a pile gives pile / x shares. A larger x never gives <b>more</b>. So binary search works."], { lo: 0, hi: mx, lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, [`Thử ${t.md}: ${t.c} phần`, `Try ${t.md}: ${t.c} share${es(t.c)}`], t.ok ? [`Đủ ${num(k)} em. Thử cỡ lớn hơn: từ ${t.lo} tới ${t.hi}.`, `Enough for ${numE(k)}. Try larger: ${t.lo} to ${t.hi}.`] : [`Thiếu, cần ${num(k)}. Cỡ phải nhỏ hơn: từ ${t.lo} tới ${t.hi}.`, `Too few, we need ${numE(k)}. Go smaller: ${t.lo} to ${t.hi}.`], { x: t.md, ok: t.ok, lo: t.lo, hi: t.hi, md: t.md, lines: [2, t.ok ? 3 : 4] })); else push(2, [`${num(T.length)} lần thử`, `${numE(T.length)} tries`], ["Mỗi lần thử bỏ đi một nửa số cỡ có thể.", "Each try drops half of the possible sizes."], { lines: [2, 3, 4] });
    end([`Mỗi em <b>${num(answer)}</b> viên.`, `<b>${numE(answer)}</b> each.`], ["Mỗi lần thử đếm n đống: <b>O(n·log max)</b>.", "Each try counts n piles: <b>O(n·log max)</b>."], ["“Lớn nhất mà vẫn đủ”? <b>Tìm nhị phân trên đáp án</b>.", "“Largest that still works”? <b>Binary search the answer</b>."], { x: answer || null, ok: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], mx, sm, k0: num(k), k1: numE(k), out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { A, mx, sm, k0, k1, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(đống quá lớn để vẽ)", "(piles too large to draw)"]); else { const rw = 34, s = Math.min(24, (W - rw - 20) / mx), x0 = W / 2 - (s * mx + rw) / 2, rh = 36, y0 = y + 18, x = st.x; let tot = 0; A.forEach((c, i) => { const Y = y0 + i * rh, q = x ? Math.floor(c / x) : 0; tot += q; for (let z = 0; z < c; z++) { const inb = x && z < q * x; g.box(`d${i}_${z}`, x0 + (z + 0.5) * s, Y, s * 0.58, s * 0.58, { t: "", r: s * 0.29, c: !x ? "g0" : inb ? (st.ok ? "g2" : "g1") : "soft", fill: !x || inb ? "solid" : "pane" }); } for (let z = 0; z < q; z++) g.box(`p${i}_${z}`, x0 + (z * x + x / 2) * s, Y, x * s - 3, 28, { t: "", r: 8, c: st.ok ? "g2" : "g1", fill: "none", layer: 0 }); g.text("c" + i, x0 + s * mx + rw / 2 + 2, Y, x ? String(q) : String(c), { size: 15, bold: true, c: x ? (st.ok ? "g2" : "g1") : "g0" }); }); y = y0 + (A.length - 1) * rh + 24; if (x) chips("t", [[`${tot} phần, cần ${k0}`, `${tot} share${tot === 1 ? "" : "s"}, need ${k1}`]], () => (st.ok ? "g2" : "red") + "!", { size: 14, h: 27 }); if (st.lo != null) { const n = mx + 1, cw = Math.min(26, (W - 14) / n), Y = y + 26; g.text("cl", W / 2, y + 5, ["cỡ phần còn có thể", "sizes still possible"], { size: 12.5, c: "soft" }); for (let v = 0; v <= mx; v++) { const on = v >= st.lo && v <= st.hi; g.box("s" + v, W / 2 + (v - mx / 2) * cw, Y, cw - 3, 24, { t: String(v), size: Math.min(13, cw * 0.6) < 11 ? 11 : 13, bold: on, r: 4, c: v === st.md ? (st.ok ? "g2" : "red") : on ? "g3" : "line", ink: on || v === st.md ? undefined : "soft", fill: on || v === st.md ? "tint" : "pane", on: v === st.md }); } y = Y + 22; } }
    if (st.done) ans([`${out} viên`, `${outE} each`]);
    g.text("floor", 0, y, "");
  },
};
