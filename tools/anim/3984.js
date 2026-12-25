const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3984, Divisible Game. Only divisors of the elements are worth choosing as k; for each one, multiples count plus, the rest count minus, and the best stretch runs from one multiple to another. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 5, 9, 2, 15, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 4, 6, 8]] },
    ex1: { name: ["Toàn số 1", "All ones"], input: [[1, 1, 1]] },
  },
  limit: 120,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 7), () => r(1, 12))];
  },
  code: [
    ["vị_trí[k] = các chỉ số có nums chia hết cho k, với mọi ước k > 1", "places[k] = indexes where nums is a multiple of k, for every divisor k > 1"],
    ["tốt = −min(nums),  k_tốt = 2        (khi toàn số 1)", "best = −min(nums),  best_k = 2        (when all are 1)"],
    ["với mỗi k tăng dần:", "for each k in increasing order:"],
    ["    tìm đoạn tốt nhất bắt đầu và kết thúc ở bội của k", "    find the best stretch that starts and ends at multiples of k"],
    ["        (bội: +v,  số khác: −v)", "        (multiples: +v,  others: −v)"],
    ["    nếu lớn hơn hẳn tốt:   cập nhật tốt, k_tốt", "    if strictly above best:   update best, best_k"],
    ["return tốt · k_tốt mod (10⁹ + 7)", "return best · best_k mod (10⁹ + 7)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, pos = {}; A.forEach((v, i) => { const s = new Set(); for (let d = 1; d * d <= v; d++) if (v % d === 0) { s.add(d); s.add(v / d); } s.delete(1); for (const d of s) (pos[d] = pos[d] || []).push(i); });
    let best = -Math.min(...A), bk = 2, ba = A.indexOf(Math.min(...A)), bz = ba; const log = []; for (const k of Object.keys(pos).map(Number).sort((a, b) => a - b)) { const s = A.map((v) => (v % k ? -v : v)); let cur = 0, from = 0, v = -Infinity, a = 0, z = 0; s.forEach((q, i) => { if (cur <= 0) { cur = 0; from = i; } cur += q; if (cur > v) { v = cur; a = from; z = i; } }); const up = v > best; if (up) { best = v; bk = k; ba = a; bz = z; } log.push({ k, v, a, z, up, best, bk, m: pos[k].length }); }
    const answer = Number((BigInt(best) * BigInt(bk) % 1000000007n + 1000000007n) % 1000000007n), S = (z) => `[${A.slice(...z).join(", ")}]`, R = [ba, bz + 1], none = !log.length, sg = (a, z, k) => A.slice(a, z + 1).map((v, i) => (v % k ? `− ${v}` : (i ? "+ " : "") + v)).join(" ").replace(/^− /, "−");
    push(0, ["Alice chọn k và một đoạn", "Alice picks k and a stretch"], ["Trong đoạn, số chia hết cho k cho <b>Alice</b> điểm, số còn lại cho <b>Bob</b>. k phải lớn hơn 1.", "In the stretch, multiples of k score for <b>Alice</b> and the others for <b>Bob</b>. k must be above 1."], {});
    push(0, ["Hiệu điểm lớn nhất, nhân với k", "The best difference, times k"], [`Tốt nhất là k = <b>${num(bk)}</b> với đoạn ${S(R)}: hiệu ${num(best)}. Đáp án ${num(best)} × ${num(bk)}${best < 0 ? " theo modulo" : ""} = <b>${num(answer)}</b>.`, `The best is k = <b>${numE(bk)}</b> with ${S(R)}: difference ${numE(best)}. The answer is ${numE(best)} × ${numE(bk)}${best < 0 ? " modulo 10⁹ + 7" : ""} = <b>${numE(answer)}</b>.`], { k: bk, a: ba, z: bz });
    push(1, ["Thử mọi k?", "Try every k?"], ["k có thể tới một triệu, mỗi k quét 1.000 số: <b>một tỉ</b> bước. Phần lớn k không chia hết số nào cả.", "k can go up to a million, each scanning 1,000 numbers: <b>a billion</b> steps. Most k divide nothing at all."], {});
    push(1, ["Lấy cả mảng?", "Take the whole array?"], (() => { const w = A.reduce((s, v) => s + (v % bk ? -v : v), 0); return w < best ? [`Với k = ${num(bk)}, cả mảng chỉ được ${num(w)}. Bỏ bớt hai đầu thì được <b>${num(best)}</b>.`, `With k = ${numE(bk)}, the whole array gives only ${numE(w)}. Trimming the ends gives <b>${numE(best)}</b>.`] : ["Ở đây tình cờ tốt, nhưng thường thì <b>cắt bớt hai đầu</b> sẽ được nhiều hơn.", "It happens to be best here, but <b>trimming the ends</b> usually helps."]; })(), { k: bk, a: 0, z: n - 1 });
    push(2, ["Chỉ xét ước của các phần tử", "Only divisors of the elements"], none ? ["Không số nào có ước lớn hơn 1, nên mọi k đều <b>chỉ cho điểm Bob</b>.", "No element has a divisor above 1, so every k <b>only scores for Bob</b>."] : [`k không chia hết số nào thì Alice chỉ có âm điểm. Vậy chỉ còn <b>${log.length}</b> giá trị k: ${log.slice(0, 10).map((l) => l.k).join(", ")}${log.length > 10 ? "…" : ""}.`, `If k divides nothing, Alice only loses. That leaves <b>${log.length}</b> value${es(log.length)} of k: ${log.slice(0, 10).map((l) => l.k).join(", ")}${log.length > 10 ? "…" : ""}.`], { ks: 0, lines: [0] });
    if (none) push(2, ["Lỗ ít nhất có thể", "Lose as little as possible"], ["Phải lấy ít nhất một số: chọn số nhỏ nhất, hiệu là <b>−1</b>, và k nhỏ nhất là 2.", "At least one element must be taken: the smallest one, difference <b>−1</b>, with the smallest k, 2."], { k: 2, a: ba, z: ba, ks: 0, lines: [1] });
    else push(2, ["Bội thì cộng, số khác thì trừ", "Multiples add, the rest subtract"], ["Đoạn tốt nhất luôn <b>bắt đầu và kết thúc ở một bội của k</b>: để số âm ở hai đầu chỉ thiệt.", "The best stretch always <b>starts and ends at a multiple of k</b>: a minus at either end only hurts."], { k: log[0].k, ks: 0, lines: [3, 4] });
    log.slice(0, 9).forEach((l, q) => push(2, [`k = ${num(l.k)}: được ${num(l.v)}`, `k = ${numE(l.k)}: scores ${numE(l.v)}`], [`Đoạn ${S([l.a, l.z + 1])}: ${l.z > l.a ? sg(l.a, l.z, l.k) + " = " : ""}<b>${num(l.v)}</b>. ${l.up ? "Tốt nhất tới giờ." : `Không hơn ${num(l.best)}, giữ k = ${num(l.bk)}.`}`, `The stretch ${S([l.a, l.z + 1])}: ${l.z > l.a ? sg(l.a, l.z, l.k) + " = " : ""}<b>${numE(l.v)}</b>. ${l.up ? "Best so far." : `Not above ${numE(l.best)}, keep k = ${numE(l.bk)}.`}`], { k: l.k, a: l.a, z: l.z, ks: q + 1, lines: [2, 3, 4, 5] }));
    end([`${num(best)} × ${num(bk)} → <b>${num(answer)}</b>.`, `${numE(best)} × ${numE(bk)} → <b>${numE(answer)}</b>.`], ["Mỗi số tới một triệu có <b>không quá 240 ước</b>: vài trăm nghìn bước.", "A number up to a million has <b>at most 240 divisors</b>: a few hundred thousand steps."], ["Thay vì lặp theo k, hãy để <b>mỗi phần tử tự báo cho các ước của nó</b>.", "Instead of looping over k, let <b>each element report to its own divisors</b>."], { k: bk, a: ba, z: bz, ks: log.length, lines: [6] });
    return { answer, steps, A, log, best, bk };
  },

  draw(st, g, { A, log, best, bk, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const inR = (i) => st.a !== undefined && i >= st.a && i <= st.z, k = st.k;
    note("n", k ? [`k = ${k}: xanh cộng, đỏ trừ`, `k = ${k}: blue adds, red subtracts`] : ["mảng", "the array"], { size: 14 });
    cells("a", A.map((v) => (k ? (v % k ? "−" : "+") + v : v)), (v, i) => (k ? (A[i] % k ? "red" : "g0") : "") + (inR(i) ? "!" : st.a !== undefined ? "-" : ""), { max: 54 });
    if (st.a !== undefined) chips("v", [[`hiệu ${A.slice(st.a, st.z + 1).reduce((s, v) => s + (v % k ? -v : v), 0)}`.replace("-", "−"), `difference ${A.slice(st.a, st.z + 1).reduce((s, v) => s + (v % k ? -v : v), 0)}`.replace("-", "−")]], () => "g1");
    if (st.ks !== undefined && log.length) { const L = log.slice(0, 9), bi = log.slice(0, st.ks).reduce((b, l, i) => (l.up ? i : b), -1); table("k", [L.map((l) => l.k), L.map((l, i) => (i < st.ks ? String(l.v).replace("-", "−") : ""))], (v, i, j) => (j === bi ? "g2!" : j === st.ks - 1 && !st.done ? "g0!" : ""), { side: [["k", "k"], ["hiệu", "score"]], sw: 40, max: 50, h: 32 }); }
    if (st.done) ans([`đáp án ${answer}`, `answer ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
