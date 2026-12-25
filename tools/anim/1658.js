const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1658, Minimum Operations to Reduce X to Zero. Taking from both ends leaves one stretch in the middle. So instead of guessing what to take, look for the longest middle stretch whose sum is total − x, with a sliding window. Viewers play, pause, step or scrub, switch language, change speed and try random arrays and x.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 2, 5, 7, 4], 12] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 4, 2, 3], 5] },
    ex1: { name: ["Không cách nào vừa", "No way fits"], input: [[5, 6, 7, 8, 9], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(1, 9), () => r(1, 6)), l = r(0, A.length), q = r(0, A.length - l); return [A, r(0, 4) ? Math.max(1, A.slice(0, l).concat(A.slice(A.length - q)).reduce((x, z) => x + z, 0)) : r(1, 30)];
  },
  code: [
    ["cần = tổng mảng − x,     nếu cần &lt; 0: trả về −1", "target = sum of the array − x,     if target &lt; 0: return −1"],
    ["dài nhất = −1,     trái = 0,     cửa sổ = 0", "longest = −1,     left = 0,     window = 0"],
    ["với phải = 0, 1, …:     cửa sổ + số[phải]", "for right = 0, 1, …:     window + nums[right]"],
    ["    trong khi cửa sổ > cần:     bỏ số[trái],     trái + 1", "    while window > target:     drop nums[left],     left + 1"],
    ["    nếu cửa sổ = cần:     dài nhất = max(dài nhất, độ dài cửa sổ)", "    if window = target:     longest = max(longest, window length)"],
    ["trả về n − dài nhất     (hoặc −1)", "return n − longest     (or −1)"],
  ],

  record([A, x]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sum = A.reduce((a, b) => a + b, 0), tg = sum - x, T = []; let bl = 0, br = -1, best = -1, l = 0, w = 0; if (tg >= 0) for (let q = 0; q < n; q++) { w += A[q]; const l0 = l; while (w > tg) { w -= A[l]; l++; } const hit = w === tg; if (hit && q - l + 1 > best) { best = q - l + 1; bl = l; br = q; } if (n <= 10) T.push({ q, l, l0, w, hit, best }); } const answer = best < 0 ? -1 : n - best, sm = n <= 10 && Math.max(...A) <= 99, av = String(answer).replace("-", "−"); let gl = 0, gr = n - 1, gx = x; while (gl <= gr && gx > 0) { const a = A[gl], b = A[gr]; if (Math.max(a, b) <= gx) { if (a >= b) { gx -= a; gl++; } else { gx -= b; gr--; } } else if (Math.min(a, b) <= gx) { if (a <= b) { gx -= a; gl++; } else { gx -= b; gr--; } } else break; } const gs = gx === 0 ? n - (gr - gl + 1) : -1, gbad = gs !== answer;
    push(0, [`Lấy ở hai đầu cho đủ ${num(x)}`, `Take from the ends to reach ${numE(x)}`], [`Mỗi bước lấy số ở <b>đầu trái hoặc đầu phải</b>. Ít nhất mấy bước để tổng lấy ra <b>đúng bằng ${num(x)}</b>?`, `Each move takes the <b>leftmost or rightmost</b> number. How few moves until the total taken is <b>exactly ${numE(x)}</b>?`], {});
    push(0, answer < 0 ? ["Không thể: trả về −1", "Impossible: return −1"] : [`Ít nhất ${num(answer)} bước`, `At least ${numE(answer)} move${es(answer)}`], answer < 0 ? ["Không cách lấy nào ra đúng số này.", "No way of taking gives exactly this."] : [`Phần màu cam được lấy, cộng lại bằng ${num(x)}.`, `The orange numbers are taken and add up to ${numE(x)}.`], answer < 0 ? {} : { a: bl, b: br, tk: true });
    push(1, ["Cứ lấy đầu nào lớn hơn?", "Always take the larger end?"], sm && gbad ? [gs < 0 ? `Lấy tới đây thì còn thiếu ${gx} mà không số nào ở hai đầu vừa. <b>Mắc kẹt</b>.` : `Ra đúng tổng nhưng tốn <b>${gs}</b> bước, nhiều hơn mức cần.`, gs < 0 ? `Now ${gx} is still missing and neither end fits. <b>Stuck</b>.` : `The total is right, but it took <b>${gs}</b> moves, more than needed.`] : ["Có khi mắc kẹt. Thử mọi cách lấy trái hay phải thì tới <b>2^n</b> nhánh.", "It can get stuck. Trying every left or right choice gives up to <b>2^n</b> branches."], sm && gbad ? { a: gl, b: gr, tk: true, bad: true } : {});
    push(2, ["Nhìn vào phần còn lại", "Look at what stays"], tg < 0 ? [`Cả mảng chỉ có tổng ${num(sum)}, nhỏ hơn ${num(x)}. <b>Không thể</b>.`, `The whole array sums to ${numE(sum)}, less than ${numE(x)}. <b>Impossible</b>.`] : [`Phần còn lại luôn là <b>một đoạn liền ở giữa</b>, tổng ${num(sum)} − ${num(x)} = <b>${num(tg)}</b>. Lấy ít nhất nghĩa là giữ <b>đoạn dài nhất</b>.`, `What stays is always <b>one stretch in the middle</b>, with sum ${numE(sum)} − ${numE(x)} = <b>${numE(tg)}</b>. Fewest taken means the <b>longest stretch</b> kept.`], { lines: [0, 1] });
    if (sm) T.forEach((t) => push(2, t.hit ? [`Đoạn có tổng đúng ${t.w}!`, `A stretch with sum exactly ${t.w}!`] : [`Thêm ${A[t.q]}: tổng ${t.w}`, `Add ${A[t.q]}: sum ${t.w}`], [`${t.l > t.l0 ? `Vượt ${tg} nên bỏ ${A.slice(t.l0, t.l).join(", ")} ở bên trái. ` : ""}${t.hit ? `Dài ${t.q - t.l + 1}, dài nhất tới giờ <b>${t.best}</b>.` : t.w < tg ? `Còn thiếu, đi tiếp.` : ""}`, `${t.l > t.l0 ? `Over ${tg}, so drop ${A.slice(t.l0, t.l).join(", ")} on the left. ` : ""}${t.hit ? `Length ${t.q - t.l + 1}, longest so far <b>${t.best}</b>.` : t.w < tg ? `Still short, go on.` : ""}`], { a: t.l, b: t.q, hit: t.hit, sm: t.w, tg, lines: [2, ...(t.l > t.l0 ? [3] : []), ...(t.hit ? [4] : [])] })); else if (tg >= 0) push(2, ["Cửa sổ trượt", "A sliding window"], ["Các số đều dương: thêm thì tăng, bỏ thì giảm.", "All numbers are positive: adding raises the sum, dropping lowers it."], { lines: [2, 3, 4] });
    end(answer < 0 ? ["Không có cách nào: <b>−1</b>.", "No way at all: <b>−1</b>."] : [`${num(n)} − ${num(best)} = <b>${num(answer)}</b> bước.`, `${numE(n)} − ${numE(best)} = <b>${numE(answer)}</b> move${es(answer)}.`], ["Mỗi số vào ra cửa sổ một lần: <b>O(n)</b>.", "Each number enters and leaves once: <b>O(n)</b>."], ["Thao tác ở <b>hai đầu</b>? Thử nhìn vào <b>phần giữa còn lại</b>.", "Working at <b>both ends</b>? Try looking at the <b>middle that remains</b>."], answer < 0 ? { lines: [5] } : { a: bl, b: br, tk: true, lines: [5] });
    return { answer, steps, A: sm ? A : [], n, sm, av, answer };
  },

  draw(st, g, { A, n, sm, av, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá lớn để vẽ)", "(array too large to draw)"]); else { const has = st.a != null, inn = (i) => has && i >= st.a && i <= st.b; const c = cells("a", A, (v, i) => (!has ? "" : inn(i) ? (st.hit ? "g2!" : st.tk ? (st.bad ? "" : "g2") : "g0!") : st.tk ? (st.bad ? "red" : "g1") : "-"), { max: 46, h: 42, size: 19 }); if (st.sm != null) chips("w", [[`tổng ${st.sm}`, `sum ${st.sm}`], [`cần ${st.tg}`, `need ${st.tg}`]], (v, i) => (i ? "g3" : st.hit ? "g2!" : "g0"), { size: 15, h: 28 }); }
    if (st.done) ans(answer < 0 ? av : [`${av} bước`, `${av} move` + (answer === 1 ? "" : "s")]);
    g.text("floor", 0, y, "");
  },
};
