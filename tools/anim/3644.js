const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3644, Maximum K to Sort a Permutation. Every misplaced value has to be swapped, so k can only use bits they all share. That common value K sits in the array itself and can swap with every one of them, like an empty slot. Viewers play, pause, step or scrub, switch language, change speed and try random permutations.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 6, 2, 4, 5, 7, 3]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[0, 3, 2, 1]] },
    ex1: { name: ["Đã sắp sẵn", "Already sorted"], input: [[0, 1, 2, 3]] },
    ex2: { name: ["Không có bit chung", "No shared bit"], input: [[3, 2, 1, 0]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(6, 8), k = [0, 1, 2, 4, 1, 2][r(0, 5)], a = Array.from({ length: n }, (_, i) => i), p = a.filter((i) => (i & k) === k); for (let i = p.length - 1; i > 0; i--) { const j = r(0, i), t = a[p[i]]; a[p[i]] = a[p[j]]; a[p[j]] = t; } return [a];
  },
  code: [
    ["k = tất cả các bit đều 1", "k = all bits set"],
    ["với mỗi vị trí i:", "for each position i:"],
    ["    nếu nums[i] ≠ i:      (đứng sai chỗ)", "    if nums[i] ≠ i:      (misplaced)"],
    ["        k = k AND nums[i]", "        k = k AND nums[i]"],
    ["return k      (0 nếu không ai sai chỗ)", "return k      (0 if nothing is misplaced)"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, bad = A.filter((v, i) => v !== i), B = Math.max(1, (n - 1).toString(2).length), all = (1 << B) - 1; let k = all; const T = []; bad.forEach((v, q) => { const o = k; k &= v; T.push({ v, q, o, k }); }); const answer = bad.length ? k : 0, SW = []; if (n <= 10 && bad.length) { const a = [...A]; for (let z = 0; z < 30 && a.some((v, i) => v !== i); z++) { const p = a.indexOf(k); let q = p !== k ? a.indexOf(p) : a.findIndex((v, i) => v !== i); [a[p], a[q]] = [a[q], a[p]]; SW.push({ p, q, x: a[p], a: [...a] }); } }
    push(0, ["Đổi chỗ hai số khi AND của chúng bằng k", "Swap two values when their AND equals k"], ["Đổi bao nhiêu lần cũng được để đưa mảng về <b>0, 1, 2, …</b> Tìm k lớn nhất làm được.", "Swap as often as needed to reach <b>0, 1, 2, …</b> Find the largest k that works."], { a: A });
    push(0, bad.length ? [`${bad.length} số đang đứng sai chỗ`, `${bad.length} values are misplaced`] : ["Mảng đã đúng thứ tự", "The array is already sorted"], bad.length ? [`Đáp án: <b>${num(answer)}</b>.`, `The answer: <b>${numE(answer)}</b>.`] : ["Theo đề, trả về <b>0</b>.", "By the statement, return <b>0</b>."], { a: A, bad: true });
    push(1, ["Thử từng k một?", "Try every k?"], ["Với mỗi k lại phải kiểm tra <b>có sắp được không</b>. Quá tốn.", "Each k needs its own <b>can it be sorted</b> check. Too costly."], { a: A });
    push(1, ["Tính AND của cả mảng?", "AND the whole array?"], ["Mảng luôn có số 0 nên kết quả <b>luôn là 0</b>. Số đã đúng chỗ thì không cần động tới.", "The array always contains 0, so that is <b>always 0</b>. Values already in place need no swap."], { a: A, bad: true });
    push(2, ["Ai sai chỗ thì phải đổi", "Misplaced values must be swapped"], ["AND của nó với số khác bằng k, nên nó phải <b>chứa mọi bit của k</b>.", "Its AND with a partner equals k, so it must <b>contain every bit of k</b>."], { a: A, bad: true, lines: [0, 1, 2] });
    T.slice(0, 10).forEach((t) => push(2, [`Gộp số ${num(t.v)}`, `Include ${numE(t.v)}`], [`Chỉ giữ các bit mà mọi số sai chỗ đều có: <b>${num(t.k)}</b>.`, `Keep only bits shared by every misplaced value: <b>${numE(t.k)}</b>.`], { a: A, bad: true, tb: t.q + 1, k: t.k, lines: [2, 3] }));
    if (SW.length) { push(2, [`k = ${num(answer)} có làm được thật không?`, `Does k = ${numE(answer)} really work?`], [`Có. Số <b>${num(answer)}</b> nằm trong mảng, và AND của nó với mọi số sai chỗ đúng bằng ${num(answer)}. Nó đổi được với tất cả.`, `Yes. <b>${numE(answer)}</b> is in the array, and its AND with any misplaced value is ${numE(answer)}. It can swap with them all.`], { a: A, bad: true, h: answer, lines: [3] }); SW.slice(0, 12).forEach((s) => push(2, [`Đổi ${answer} với ${s.x}`, `Swap ${answer} and ${s.x}`], s.x === s.p ? [`Số <b>${s.x}</b> về đúng chỗ.`, `<b>${s.x}</b> is now in place.`] : [`${answer} đang ở nhà, đi ra để <b>mở chu trình mới</b>.`, `${answer} was home, so it leaves to <b>open the next cycle</b>.`], { a: s.a, bad: true, h: answer, sw: [s.p, s.q], lines: [3] })); }
    end([`k = <b>${num(answer)}</b>.`, `k = <b>${numE(answer)}</b>.`], ["Một lượt duyệt: <b>O(n)</b>.", "One pass: <b>O(n)</b>."], ["Tìm <b>chặn trên</b> từ điều kiện cần, rồi chỉ ra chính nó làm được.", "Get an <b>upper bound</b> from a necessary condition, then show it is reachable."], { a: SW.length ? SW.at(-1).a : A, h: SW.length ? answer : null, lines: [4] });
    return { answer, steps, A, n, B, M: bad };
  },

  draw(st, g, { A, n, B, M, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const table = (k, rows, f = () => "", o = {}) => { const m = Math.max(1, ...rows.map((r) => r.length)), sw = o.side ? o.sw || 34 : 0, h = o.h || 34, c = Math.min(o.max || 46, ((o.w || W - 8) - sw) / m), x0 = (o.x || W / 2) - (m * c + sw) / 2 + sw, X = (j) => x0 + (j + .5) * c, y0 = y + (o.top ? 19 : 2) + h / 2, Y = (i) => y0 + i * h, size = sizeOf(rows.flat().map((v) => v ?? ""), c - 6, o.size || 17); (o.top || []).forEach((v, j) => g.text(k + "t" + j, X(j), y + 8, v, { size: Math.min(13, Math.max(11, c * .5)) })); (o.side || []).slice(0, rows.length).forEach((v, i) => g.text(k + "s" + i, x0 - 6, Y(i), v, { size: 13, a: "end" })); rows.forEach((r, i) => r.forEach((v, j) => { if (v !== null) g.box(k + i + "_" + j, X(j), Y(i), c - 3, h - 3, { t: v, size, bold: true, r: 5, ...look(f(v, i, j)) }); })); y = y0 + (rows.length - .5) * h + 6; return { X, Y, c, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (st.sw) y += 28; const c0 = Math.min(50, (W - 8) / n), yc = y + 22; const q = cells("a", st.a, (v, i) => (v === st.h ? "g3!" : st.sw && st.sw.includes(i) ? "g2!" : st.bad ? (v === i ? "g2" : "g1") : ""), { max: 50, h: 42, size: 18 });
    if (st.sw) { const [l, r1] = [...st.sw].sort((x, z) => x - z); g.line("s", q.X(l), yc - 22, q.X(r1), yc - 22, { c: "g3", w: 3, arrow: true, bend: 20, layer: 2 }); }
    if (st.bad) note("bn", ["xanh: đúng chỗ; cam: sai chỗ", "green: in place; orange: misplaced"], { size: 13 });
    if (st.h != null) note("hn", [`tím: số ${st.h}, đổi được với mọi số sai chỗ`, `purple: ${st.h}, it can swap with any misplaced one`], { size: 13 });
    if (st.tb) { const bt = (v) => [...v.toString(2).padStart(B, "0")], L = M.slice(0, st.tb); y += 4; table("t", [...L.map(bt), bt(st.k)], (v, i) => (i === L.length ? (v === "1" ? "g2#" : "g2") : v === "1" ? "g1" : ""), { side: [...L, "AND"], sw: 46, h: 26, size: 15, max: 38 }); chips("z", [`k = ${st.k}`], () => "g2"); }
    if (st.done) ans(`k = ${answer}`);
    g.text("floor", 0, y, "");
  },
};
