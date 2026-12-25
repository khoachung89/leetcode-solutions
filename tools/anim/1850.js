const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1850, Minimum Adjacent Swaps to Reach the Kth Smallest Number. Two known problems in one. Step to the next permutation k times to find the target, then fill it from the left, always bringing the nearest matching digit. Viewers play, pause, step or scrub, switch language, change speed and try random short digit strings and values of k.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["41322", 5] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["00123", 1] },
    ex1: { name: ["Nhiều số giống nhau", "Many equal digits"], input: ["11112", 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 6); let a = arr(n, () => r(1, 4)); if (new Set(a).size === 1) a[0] = a[0] % 4 + 1; const nx = (b) => { b = b.slice(); let i = n - 2; while (i >= 0 && b[i] >= b[i + 1]) i--; if (i < 0) return null; let j = n - 1; while (b[j] <= b[i]) j--; [b[i], b[j]] = [b[j], b[i]]; return b.slice(0, i + 1).concat(b.slice(i + 1).reverse()); }; if (!nx(a)) a = a.slice().sort((p, q) => p - q); let c = 0, b = a; while (c < 9 && (b = nx(b))) c++; return [a.join(""), r(1, c)];
  },
  code: [
    ["đích = num,     làm k lần:     đích = hoán vị kế tiếp của đích", "target = num,     k times:     target = next permutation of target"],
    ["tổng = 0", "total = 0"],
    ["với i từ trái sang phải:", "for i from left to right:"],
    ["    j = chỗ gần nhất từ i trở đi có chữ số đích[i]", "    j = nearest place from i on holding target[i]"],
    ["    đưa nó về i,     tổng + (j − i)", "    bring it to i,     total + (j − i)"],
    ["trả về tổng", "return total"],
  ],

  record([s, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 10, nx = (b) => { b = b.slice(); let i = n - 2; while (b[i] >= b[i + 1]) i--; let j = n - 1; while (b[j] <= b[i]) j--; [b[i], b[j]] = [b[j], b[i]]; return [b.slice(0, i + 1).concat(b.slice(i + 1).reverse()), i]; }; let t = [...s]; const N = []; for (let q = 1; q <= k; q++) { const [b, p] = nx(t); t = b; if (N.length < 60) N.push({ q, t: b, p }); } const tg = t.join(""), run = (far) => { let cur = [...s].map((c, i) => [c, i]), tot = 0; const T = []; for (let i = 0; i < n; i++) { let j = far ? n - 1 : i; if (far) while (cur[j][0] !== t[i]) j--; else while (cur[j][0] !== t[i]) j++; if (far && cur[i][0] === t[i]) j = i; tot += j - i; const x = cur.splice(j, 1)[0]; cur.splice(i, 0, x); T.push({ i, j, tot, o: cur.map((v) => v[1]) }); } return { tot, T }; }, R = run(false), answer = R.tot, F = sm ? run(true).tot : 0, id = Array.from({ length: n }, (_, i) => i), df = [...s].filter((c, i) => c !== tg[i]).length;
    push(0, [`Hoán vị lớn hơn thứ ${num(k)}`, `The ${numE(k)}${k % 10 === 1 && k % 100 !== 11 ? "st" : k % 10 === 2 && k % 100 !== 12 ? "nd" : k % 10 === 3 && k % 100 !== 13 ? "rd" : "th"} larger permutation`], [`Trong các cách xếp lại chữ số cho số lớn hơn, lấy số nhỏ thứ ${num(k)}. Cần ít nhất mấy lần <b>đổi chỗ hai chữ số kề nhau</b> để thành số đó?`, `Among rearrangements that are larger, take number ${numE(k)} from the smallest. How few <b>swaps of adjacent digits</b> turn the number into it?`], { o: id });
    push(0, [`Ít nhất ${num(answer)} lần đổi`, `At least ${numE(answer)} swap${es(answer)}`], sm ? [`Đích là <b>${tg}</b>.`, `The target is <b>${tg}</b>.`] : ["Đích tìm bằng cách bước k lần.", "The target is found in k steps."], { o: id, t: tg });
    push(1, F > answer ? ["Lấy chữ số nào cũng được?", "Any copy of the digit will do?"] : ["Đếm số chỗ khác nhau?", "Count the places that differ?"], F > answer ? [`Có nhiều chữ số giống nhau. Kéo bản ở xa về thì tốn <b>${F}</b> lần thay vì ${answer}: nó <b>vượt qua bản giống hệt</b>, phí công.`, `Some digits are equal. Dragging the far copy costs <b>${F}</b> instead of ${answer}: it <b>passes an identical one</b> for nothing.`] : [`Có ${num(df)} chỗ khác nhau, nhưng đổi chỗ <b>kề nhau</b> thì tốn theo <b>quãng đường</b>: ${num(answer)}.`, `${numE(df)} place${es(df)} differ, but <b>adjacent</b> swaps cost by <b>distance</b>: ${numE(answer)}.`], { o: id, t: tg });
    push(2, ["Hai bài quen ghép lại", "Two known problems in one"], ["Trước hết tìm đích bằng <b>hoán vị kế tiếp</b>, làm k lần. Sau đó đếm số lần đổi chỗ để tới đích.", "First find the target with <b>next permutation</b>, k times. Then count the swaps to reach it."], { o: id, lines: [0] });
    if (sm) { const sh = N.length <= 5 ? N : [...N.slice(0, 2), ...N.slice(-2)]; sh.forEach((x, q) => { if (N.length > 5 && q === 2) push(2, ["Cứ thế tiếp tục", "And so on"], [`Thêm ${num(k - 4)} lần nữa.`, `${numE(k - 4)} more time${es(k - 4)}.`], { o: id, lines: [0] }); push(2, [`Lần ${x.q}: ${x.t.join("")}`, `Step ${x.q}: ${x.t.join("")}`], [q === 0 ? `Tăng chữ số ở vị trí ${x.p}, phần sau xếp <b>nhỏ nhất có thể</b>.` : `Thay đổi từ vị trí ${x.p}.`, q === 0 ? `Raise the digit at position ${x.p}, then make the rest <b>as small as possible</b>.` : `It changes from position ${x.p} on.`], { o: id, t: x.t.join(""), p: x.p, lines: [0] }); }); R.T.filter((x) => x.j > x.i).forEach((x, q) => push(2, [`Vị trí ${x.i} cần số ${t[x.i]}: đi ${x.j - x.i} ô`, `Position ${x.i} needs ${t[x.i]}: ${x.j - x.i} step${es(x.j - x.i)}`], [q === 0 ? `Lấy bản <b>gần nhất</b>, ở vị trí ${x.j}, đổi dần sang trái.` : `Bản gần nhất ở vị trí ${x.j}.`, q === 0 ? `Take <b>the nearest</b> copy, at position ${x.j}, and swap it leftwards.` : `The nearest copy is at position ${x.j}.`], { o: x.o, t: tg, mv: x.o[x.i], d: x.i, tot: x.tot, lines: [2, 3, 4] })); } else push(2, ["Rồi đếm quãng đường", "Then count the distances"], ["Điền đích từ trái sang phải.", "Fill the target from the left."], { o: id, lines: [2, 3, 4] });
    end([`Cần ít nhất <b>${num(answer)}</b> lần đổi.`, `At least <b>${numE(answer)}</b> swap${es(answer)}.`], ["Bước k lần rồi đếm: <b>O(k · n + n²)</b>.", "k steps, then counting: <b>O(k · n + n²)</b>."], ["Bài lạ? Thử xem nó có phải <b>hai bài quen</b> ghép lại không.", "An unfamiliar problem? See if it is <b>two familiar ones</b> joined."], { o: sm ? R.T[n - 1].o : id, t: tg, lines: [5] });
    return { answer, steps, s: sm ? s : "", n, sm, out: num(answer), outE: numE(answer), answer };
  },

  draw(st, g, { s, n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(số quá dài để vẽ)", "(number too long to draw)"]); else { const u = Math.min(46, (W - 70) / n), x0 = (W - 56 - u * n) / 2 + 56, X = (i) => x0 + (i + 0.5) * u, y1 = y + 34, y2 = y1 + 74; g.text("la", x0 - 28, y1, ["số", "num"], { size: 14, bold: true, c: "g0" }); st.o.forEach((id, pos) => { const c = s[id], fix = st.d != null ? pos <= st.d : st.done, ok = st.t && st.t[pos] === c && fix, now = st.mv === id; g.box("d" + id, X(pos), y1, u - 6, 40, { t: c, size: 19, bold: true, r: 7, c: now ? "g1" : ok ? "g2" : "g0", fill: now || ok ? "tint" : "pane", on: now, layer: now ? 2 : 1 }); }); if (st.t) { g.text("lb", x0 - 28, y2, ["đích", "target"], { size: 14, bold: true, c: "g3" }); [...st.t].forEach((c, i) => { const ch = st.p != null && i >= st.p; g.box("t" + i, X(i), y2, u - 6, 40, { t: c, size: 19, bold: true, r: 7, c: st.p != null ? (i === st.p ? "g1" : ch ? "g3" : "line") : "g3", fill: st.p != null ? (ch ? "tint" : "pane") : "tint", on: st.p === i || st.d === i }); }); } y = y2 + 32; if (st.tot != null) chips("c", [[`tổng: ${st.tot}`, `total: ${st.tot}`]], () => "g2", { size: 14, h: 28 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
