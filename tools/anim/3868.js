const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3868, Minimum Cost to Equalize Arrays Using Swaps. Free swaps inside an array make order irrelevant; only counts matter. Each value must split in half, and one paid swap fixes exactly one surplus copy on each side. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 4, 7, 4, 9, 9], [7, 2, 7, 4, 2, 7]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 10], [20, 20]] },
    ex1: { name: ["Không thể chia đôi", "Cannot be halved"], input: [[10, 20], [30, 40]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 7), h = arr(n, () => r(1, 5)), p = [...h, ...h]; for (let i = p.length - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } if (!r(0, 5)) p[0] = r(1, 6); return [p.slice(0, n), p.slice(n)];
  },
  code: [
    ["đếm tổng số lần của mỗi giá trị trong cả hai mảng", "count each value over both arrays"],
    ["đổi = 0", "swaps = 0"],
    ["với mỗi giá trị v,  tổng c:", "for each value v,  total c:"],
    ["    c lẻ:   return −1", "    c odd:   return −1"],
    ["    đổi += max(0, số lần trong nums1 − c / 2)", "    swaps += max(0, times in nums1 − c / 2)"],
    ["return đổi", "return swaps"],
  ],

  record([A, B]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, V = [...new Set([...A, ...B])].sort((a, b) => a - b), f = (L, v) => L.filter((x) => x === v).length, small = n < 20, C = small ? V.map((v) => [f(A, v), f(B, v)]) : (() => { const a = new Map(), b = new Map(); A.forEach((x) => a.set(x, (a.get(x) || 0) + 1)); B.forEach((x) => b.set(x, (b.get(x) || 0) + 1)); return V.map((v) => [a.get(v) || 0, b.get(v) || 0]); })(), T = C.map(([a, b]) => a + b), od = T.findIndex((t) => t % 2), S = C.map(([a], i) => (T[i] % 2 ? null : a - T[i] / 2)), answer = od >= 0 ? -1 : S.reduce((s, x) => s + Math.max(0, x), 0);
    const pr = []; let a = [...A], b = [...B]; if (od < 0 && small) { const X = [], Y = []; V.forEach((v, i) => { let q = S[i]; for (let j = 0; j < n && q > 0; j++) if (A[j] === v) { X.push(j); q--; } q = -S[i]; for (let j = 0; j < n && q > 0; j++) if (B[j] === v) { Y.push(j); q--; } }); X.forEach((x, i) => { [a[x], b[Y[i]]] = [b[Y[i]], a[x]]; pr.push({ x, y: Y[i], a: [...a], b: [...b] }); }); }
    push(0, ["Hai loại đổi chỗ", "Two kinds of swap"], ["Đổi chỗ trong cùng một mảng: <b>miễn phí</b>. Đổi chéo hai số cùng vị trí giữa hai mảng: tốn <b>1</b>.", "Swapping inside one array: <b>free</b>. Swapping the two numbers at one place across arrays: costs <b>1</b>."], { a: A, b: B });
    push(0, ["Làm hai mảng giống hệt nhau", "Make both arrays identical"], answer < 0 ? ["Ở đây không thể: <b>−1</b>.", "Impossible here: <b>−1</b>."] : [`Tốn ít nhất <b>${answer}</b>.`, `It costs at least <b>${answer}</b>.`], { a: A, b: B });
    push(1, ["Lo sắp thứ tự?", "Worry about the order?"], ["Không cần. Đổi trong mảng miễn phí nên <b>chỉ số lần xuất hiện</b> là quan trọng.", "No need. Swaps inside are free, so <b>only the counts</b> matter."], { a: A, b: B });
    push(1, ["Mỗi số khác nhau tốn 1?", "Does every difference cost 1?"], ["Một lần đổi chéo sửa <b>cả hai mảng cùng lúc</b>: gửi đi một số thừa, nhận về một số thiếu.", "One paid swap fixes <b>both arrays at once</b>: send away a surplus, receive a missing one."], { a: A, b: B });
    push(2, ["Đếm từng giá trị", "Count each value"], ["Cuối cùng mỗi mảng phải có <b>đúng một nửa</b> số bản của mỗi giá trị.", "In the end each array must hold <b>exactly half</b> the copies of every value."], { a: A, b: B, k: 0, lines: [0, 1] });
    const upto = od >= 0 ? od + 1 : V.length; let s = 0; V.slice(0, Math.min(upto, 7)).forEach((v, i) => { s += Math.max(0, S[i] || 0); push(2, [`Giá trị ${v}: ${C[i][0]} và ${C[i][1]}`, `Value ${v}: ${C[i][0]} and ${C[i][1]}`], S[i] === null ? [`Tổng ${T[i]} là số lẻ, <b>không chia đôi được</b>: trả về −1.`, `The total ${T[i]} is odd and <b>cannot be halved</b>: return −1.`] : S[i] > 0 ? [`Mỗi bên cần ${T[i] / 2}. nums1 <b>thừa ${S[i]}</b>. Đổi = ${s}.`, `Each side needs ${T[i] / 2}. nums1 has <b>${S[i]} too many</b>. Swaps = ${s}.`] : S[i] < 0 ? [`Mỗi bên cần ${T[i] / 2}. nums1 thiếu ${-S[i]}, <b>không cộng gì</b>.`, `Each side needs ${T[i] / 2}. nums1 lacks ${-S[i]}: <b>add nothing</b>.`] : ["Đã đều hai bên, <b>không cần đổi</b>.", "Already balanced, <b>no swap</b>."], { a: A, b: B, k: i + 1, v, s: S[i] === null ? null : s, lines: S[i] === null ? [2, 3] : [2, 4] }); });
    if (pr.length) pr.slice(0, 3).forEach((p, i) => { const pa = i ? pr[i - 1].a : A, pb = i ? pr[i - 1].b : B; push(2, [`Đổi chéo ${pa[p.x]} lấy ${pb[p.y]}`, `Trade ${pa[p.x]} for ${pb[p.y]}`], [`Đưa chúng về cùng vị trí (miễn phí) rồi đổi chéo, tốn <b>1</b>.`, `Bring them to the same place for free, then swap across for <b>1</b>.`], { a: pa, b: pb, x: p.x, y: p.y, k: V.length, s: answer, lines: [4] }); });
    const L = pr.at(-1) || { a: A, b: B };
    end(answer < 0 ? ["Có giá trị xuất hiện số lần lẻ: <b>−1</b>.", "Some value appears an odd number of times: <b>−1</b>."] : [`Tốn <b>${answer}</b>. Hai mảng giờ có cùng các số.`, `The cost is <b>${answer}</b>. Both arrays now hold the same numbers.`], ["Đếm <b>một lượt</b> qua hai mảng.", "Count in <b>one pass</b> over both arrays."], ["Đổi chỗ miễn phí nghĩa là <b>quên thứ tự, chỉ giữ số đếm</b>.", "Free reordering means <b>forget the order, keep the counts</b>."], { a: L.a, b: L.b, k: upto, s: answer < 0 ? null : answer, lines: [answer < 0 ? 3 : 5] });
    return { answer, steps, V, C, T, S };
  },

  draw(st, g, { V, C, T, S, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const pal = ["g0", "g1", "g2", "g3", "g4"], K = (v) => pal[V.indexOf(v) % 5]; note("an", ["nums1", "nums1"], { size: 13 }); const p = cells("a", st.a, (v, i) => K(v) + (st.x === i || st.v === v ? "!" : st.v != null || st.x != null ? "-" : ""), { max: 50, h: 34, idx: false }); y += 6;
    note("bn", ["nums2", "nums2"], { size: 13 }); const q = cells("b", st.b, (v, i) => K(v) + (st.y === i || st.v === v ? "!" : st.v != null || st.x != null ? "-" : ""), { max: 50, h: 34, idx: false }); if (st.x != null) g.line("sw", p.X(st.x), p.y + 19, q.X(st.y), q.y - 19, { c: "red", w: 3, arrow: true, layer: 2 });
    if (st.k != null) table("t", [V, C.map((c) => c[0]), C.map((c) => c[1]), S.map((s, i) => (i < st.k ? (s === null ? "?" : Math.max(0, s)) : "·"))], (v, i, j) => (i === 0 ? K(V[j]) + (V[j] === st.v ? "!" : "") : i === 3 && j < st.k ? (v === "?" ? "red!" : v ? "g2" + (V[j] === st.v ? "!" : "") : "") : V[j] === st.v ? K(V[j]) : ""), { side: [["giá trị", "value"], ["nums1", "nums1"], ["nums2", "nums2"], ["thừa", "extra"]], sw: 50, max: 48, h: 28 });
    if (st.s != null) chips("s", [[`đổi = ${st.s}`, `swaps = ${st.s}`]], () => "g2"); if (st.done) { const z = String(answer).replace("-", "−"); ans([`đáp án ${z}`, `answer ${z}`]); }
    g.text("floor", 0, y, "");
  },
};
