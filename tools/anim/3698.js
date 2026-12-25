const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3698, Split Array With Minimum Difference. Mark how far the array keeps rising from the left and how far it keeps falling toward the right. A cut is legal where both marks meet; a running sum prices each legal cut. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 7, 9, 6, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 4, 3]] },
    ex1: { name: ["Không cắt được", "No legal cut"], input: [[3, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8), A = [...new Set(arr(n, () => r(1, 12)))], k = r(0, A.length); const B = [...A.slice(0, k).sort((a, b) => a - b), ...A.slice(k).sort((a, b) => b - a)]; if (B.length < 2) B.push(r(1, 12)); if (!r(0, 3)) B.reverse(); return [B];
  },
  code: [
    ["tăng[i] = đúng nếu nums[0..i] tăng chặt         (quét từ trái)", "inc[i] = whether nums[0..i] strictly increases         (scan from the left)"],
    ["giảm[i] = đúng nếu nums[i..n−1] giảm chặt         (quét từ phải)", "dec[i] = whether nums[i..n−1] strictly decreases         (scan from the right)"],
    ["tốt nhất = ∞,   trái = 0", "best = ∞,   left = 0"],
    ["với mỗi nhát cắt ngay sau i:", "for each cut right after i:"],
    ["    trái += nums[i]", "    left += nums[i]"],
    ["    nếu tăng[i] và giảm[i + 1]:   tốt nhất = min(tốt nhất, |trái − (tổng − trái)|)", "    if inc[i] and dec[i + 1]:   best = min(best, |left − (total − left)|)"],
    ["return tốt nhất,  hoặc −1", "return best,  or −1"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, I = [true], D = Array(n).fill(true); for (let i = 1; i < n; i++) I.push(I[i - 1] && A[i - 1] < A[i]); for (let i = n - 2; i >= 0; i--) D[i] = D[i + 1] && A[i] > A[i + 1]; const tot = A.reduce((a, b) => a + b, 0); let l = 0, b = Infinity, at = -1; const L = []; for (let i = 0; i < n - 1; i++) { l += A[i]; const ok = I[i] && D[i + 1], d = Math.abs(2 * l - tot), up = ok && d < b; if (up) { b = d; at = i; } L.length < 14 && L.push({ i, l, ok, d, up, b }); } const answer = at < 0 ? -1 : b, li = I.lastIndexOf(true), fd = D.indexOf(true);
    push(0, ["Trái tăng chặt, phải giảm chặt", "Left strictly rises, right strictly falls"], ["Cắt mảng làm hai phần khác rỗng như vậy, sao cho <b>hai tổng gần nhau nhất</b>.", "Cut the array into two non-empty parts like that with <b>sums as close as possible</b>."], { cut: at < 0 ? null : at });
    push(0, answer < 0 ? ["Không cắt được: −1", "No legal cut: −1"] : [`Chênh lệch nhỏ nhất: ${num(answer)}`, `Smallest difference: ${numE(answer)}`], answer < 0 ? ["Mảng không có dạng <b>lên rồi xuống</b>.", "The array does not <b>go up then down</b>."] : [`Cắt sau vị trí ${at}.`, `Cut after place ${at}.`], { cut: at < 0 ? null : at });
    push(1, ["Cắt đúng ở đỉnh là xong?", "Just cut at the peak?"], ["Chưa. Đỉnh có thể thuộc <b>bên trái hoặc bên phải</b>, phải so cả hai.", "Not quite. The peak may belong to <b>the left or the right</b> part, so compare both."], {});
    push(1, ["Mỗi nhát cắt kiểm tra lại cả hai phần?", "Recheck both parts at every cut?"], ["Tốn O(n²). Nhưng phần trái đã hỏng thì <b>dài hơn cũng hỏng</b>, nên tính dồn được.", "That is O(n²). But once the left part breaks, <b>longer ones break too</b>, so it accumulates."], {});
    push(2, ["Quét từ trái: còn tăng tới đâu?", "From the left: how long does it rise?"], [`Tăng chặt tới vị trí <b>${li}</b>${li < n - 1 ? `, vì ${num(A[li])} ≥ ${num(A[li + 1])}` : ""}.`, `It rises strictly up to place <b>${li}</b>${li < n - 1 ? `, since ${numE(A[li])} ≥ ${numE(A[li + 1])}` : ""}.`], { I: true, lines: [0] });
    push(2, ["Quét từ phải: giảm chặt từ đâu?", "From the right: where does the fall begin?"], [`Giảm chặt từ vị trí <b>${fd}</b>${fd ? `, vì ${num(A[fd - 1])} ≤ ${num(A[fd])}` : ""}.`, `It falls strictly from place <b>${fd}</b>${fd ? `, since ${numE(A[fd - 1])} ≤ ${numE(A[fd])}` : ""}.`], { I: true, D: true, lines: [1] });
    L.slice(0, 10).forEach((q) => push(2, [`Cắt sau vị trí ${q.i}: ${q.ok ? "hợp lệ" : "không được"}`, `Cut after place ${q.i}: ${q.ok ? "legal" : "not legal"}`], q.ok ? [`|${num(q.l)} − ${num(tot - q.l)}| = <b>${num(q.d)}</b>${q.up ? ", tốt nhất tới giờ" : ", không tốt hơn"}.`, `|${numE(q.l)} − ${numE(tot - q.l)}| = <b>${numE(q.d)}</b>${q.up ? ", the best so far" : ", no better"}.`] : !I[q.i] ? ["Phần trái <b>không tăng chặt</b>.", "The left part is <b>not strictly rising</b>."] : ["Phần phải <b>không giảm chặt</b>.", "The right part is <b>not strictly falling</b>."], { I: true, D: true, cut: q.i, ok: q.ok, l: num(q.l), r: num(tot - q.l), b: q.b === Infinity ? "∞" : num(q.b), lines: q.ok ? [3, 4, 5] : [3, 4] }));
    end(answer < 0 ? ["Không cắt được: <b>−1</b>.", "No legal cut: <b>−1</b>."] : [`Chênh lệch nhỏ nhất: <b>${num(answer)}</b>.`, `The smallest difference: <b>${numE(answer)}</b>.`], ["Ba lượt quét: <b>thời gian tuyến tính</b>.", "Three scans: <b>linear time</b>."], ["Điều kiện cho phần trái và phần phải? <b>Quét sẵn từ hai đầu</b>.", "Conditions on both sides of a cut? <b>Scan from both ends</b> first."], { cut: at < 0 ? null : at, lines: [6] });
    return { answer, steps, A, I, D, n };
  },

  draw(st, g, { A, I, D, n, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const ct = st.cut, sw = st.I ? 50 : 0, c = Math.min(46, (W - 58) / n), x0 = 52 + (W - 56 - c * n) / 2, X = (i) => x0 + (i + 0.5) * c, H = 92, mx = Math.max(...A), bs = y + H + 8; A.forEach((v, i) => { const h = 8 + (H - 8) * v / mx; g.box("b" + i, X(i), bs - h / 2, c - 8, h, { r: 4, ...look(ct == null ? "g0" : st.ok === false ? (i <= ct ? (I[ct] ? "g1" : "red") : D[ct + 1] ? "g3" : "red") : i <= ct ? "g1" : "g3") }); g.text("v" + i, X(i), bs + 14, v, { size: 16, bold: true, c: "ink" }); }); y = bs + 26;
    if (ct != null) g.line("ct", X(ct) + c / 2, bs - H - 6, X(ct) + c / 2, bs + 24, { c: st.ok === false ? "red" : "g2", w: 3, layer: 2 });
    [["I", I, ["tăng", "rising"]], ["D", D, ["giảm", "falling"]]].forEach(([k, R, t], r) => { if (!st[k]) return; const yy = y + 14; g.text("h" + k, x0 - 26, yy, t, { size: 13 }); R.forEach((v, i) => g.box(k + i, X(i), yy, c - 8, 24, { t: v ? "✓" : "✗", size: 14, bold: true, r: 5, ...look((v ? "g2" : "red") + (ct != null && i === ct + r ? "!" : "")) })); y += 29; });
    note("n", ct == null ? ["cột cao theo giá trị", "bar height = value"] : ["cam: phần trái; tím: phần phải", "orange: left part; purple: right part"], { size: 13 }); if (st.l) chips("s", [[`trái = ${st.l}`, `left = ${st.l}`], [`phải = ${st.r}`, `right = ${st.r}`], [`tốt nhất = ${st.b}`, `best = ${st.b}`]], (v, i) => ["g1", "g3", "g2"][i], { size: 14 });
    if (st.done) { const z = String(answer).replace("-", "−"); ans([`đáp án ${z}`, `answer ${z}`]); }
    g.text("floor", 0, y, "");
  },
};
