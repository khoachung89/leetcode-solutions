const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2761, Prime Pairs With Target Sum. The number line is folded so that x stands above n − x. The sieve crosses out multiples in both rows; every column that is still clean in both is a pair of primes. Viewers play, pause, step or scrub, switch language, change speed and try random n from 6 to 26.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [22] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [10] },
    ex1: { name: ["n lẻ: chỉ có thể dùng số 2", "Odd n: only 2 can help"], input: [9] },
    ex2: { name: ["Không có cặp nào", "There is no pair"], input: [11] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    return [r(3, 13) * (r(0, 3) ? 2 : 1)];
  },
  code: [
    ["sàng:   đánh dấu mọi số từ 2 đến n là nguyên tố", "sieve:   mark every number from 2 to n as prime"],
    ["với i = 2, 3, …     khi i × i ≤ n   và   i còn là nguyên tố:", "for i = 2, 3, …     while i × i ≤ n   and   i is still prime:"],
    ["    gạch i × i,   i × i + i,   i × i + 2i, …", "    cross out i × i,   i × i + i,   i × i + 2i, …"],
    ["với x từ 2 đến n / 2:     x và n − x đều nguyên tố thì ghi cặp [x, n − x]", "for x from 2 to n / 2:     x and n − x both prime: record [x, n − x]"],
    ["trả về danh sách cặp", "return the list of pairs"],
  ],

  record([n]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const sm = n >= 4 && n <= 26, P = new Uint8Array(n + 1).fill(1), T = []; P[0] = 0; if (n >= 1) P[1] = 0; const snap = () => [...P]; for (let i = 2; i * i <= n; i++) if (P[i]) { const nw = []; for (let j = i * i; j <= n; j += i) { if (sm && P[j]) nw.push(j); P[j] = 0; } if (sm) T.push({ i, nw, P: snap() }); } const answer = []; for (let x = 2; x <= n / 2; x++) if (P[x] && P[n - x]) answer.push([x, n - x]); const F = sm ? snap() : null, li = answer.slice(0, 5).map((e) => e.join(" + ")).join(", ") + (answer.length > 5 ? ", …" : "");
    push(0, [`Hai số nguyên tố cộng ra ${num(n)}`, `Two primes adding to ${numE(n)}`], ["Liệt kê mọi cặp [x, y] nguyên tố với <b>x ≤ y</b>.", "List every pair [x, y] of primes with <b>x ≤ y</b>."], {});
    push(0, answer.length ? [`Có ${num(answer.length)} cặp`, `There ${answer.length === 1 ? "is 1 pair" : `are ${numE(answer.length)} pairs`}`] : ["Không có cặp nào", "There is no pair"], answer.length ? [`<b>${li}</b>.`, `<b>${li}</b>.`] : ["Trả về danh sách <b>rỗng</b>.", "Return an <b>empty</b> list."], { A: answer });
    push(1, ["Thử chia từng số để kiểm tra?", "Test each number by division?"], ["Tốn khoảng <b>n√n</b>, quá chậm với n = 1.000.000.", "About <b>n√n</b> steps, too slow for n = 1,000,000."], {});
    push(2, ["Chọn x là biết ngay n − x", "Choosing x fixes n − x"], ["Gấp dãy số lại: <b>mỗi cột cộng ra n</b>. Chỉ cần biết số nào là nguyên tố.", "Fold the line of numbers: <b>every column adds to n</b>. We only need to know the primes."], { P: sm ? F.map((_, i) => (i > 1 ? 1 : 0)) : null, lines: [0, 3] });
    T.forEach((t) => push(2, [`Gạch bội của ${t.i}`, `Cross out multiples of ${t.i}`], [`Bắt đầu từ ${t.i} × ${t.i} = <b>${t.i * t.i}</b>, vì các bội nhỏ hơn đã bị gạch rồi.`, `Start at ${t.i} × ${t.i} = <b>${t.i * t.i}</b>: smaller multiples are already gone.`], { P: t.P, nw: t.nw, i: t.i, lines: [1, 2] })); if (sm) { let q = 0; for (let x = 2; x <= n / 2 && q < 7; x++) if (F[x]) { q++; const ok = F[n - x]; push(2, [`x = ${x}: ${n - x} ${ok ? "cũng nguyên tố" : "không nguyên tố"}`, `x = ${x}: ${n - x} is ${ok ? "prime too" : "not prime"}`], ok ? [`Ghi cặp <b>[${x}, ${n - x}]</b>.`, `Record <b>[${x}, ${n - x}]</b>.`] : ["Bỏ qua cột này.", "Skip this column."], { P: F, x, ok: !!ok, A: answer.filter((e) => e[0] <= x), lines: [3] }); } } else push(2, n < 4 ? ["Số quá nhỏ", "Too small"] : ["Sàng rồi quét một lượt", "Sieve, then scan once"], n < 4 ? ["Tổng nhỏ nhất của hai số nguyên tố là 2 + 2 = 4.", "The smallest sum of two primes is 2 + 2 = 4."] : ["Mỗi lần tra chỉ tốn O(1).", "Each lookup costs O(1)."], { lines: [0, 1, 2, 3] });
    end([`Có <b>${num(answer.length)}</b> cặp.`, `<b>${numE(answer.length)}</b> pair${es(answer.length)}.`], ["Sàng tốn <b>O(n log log n)</b>, quét O(n).", "The sieve takes <b>O(n log log n)</b>, the scan O(n)."], ["Hỏi \"có nguyên tố không\" <b>rất nhiều lần</b>? Lập sàng trước.", "Asking \"is it prime\" <b>very often</b>? Build a sieve first."], { P: F, A: answer, lines: [4] });
    return { answer, steps, n, sm, cnt: num(answer.length), cntE: numE(answer.length) };
  },

  draw(st, g, { n, sm, cnt, cntE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", n < 4 ? [`n = ${n}`, `n = ${n}`] : ["(n quá lớn để vẽ)", "(n too large to draw)"]); else { const h = Math.floor(n / 2), c = Math.min(42, (W - 10) / h), X = (x) => W / 2 + (x - 0.5 - h / 2) * c, y0 = y, A = st.A || [], cell = (v, row, x) => { const p = st.P ? st.P[v] : null, pr = A.some((e) => e[0] === x), lk = st.x === x ? (st.ok ? "g2!" : v === x ? "g1!" : "red!") : pr ? "g2!" : p == null ? "" : st.nw && st.nw.includes(v) ? "red!" : v === st.i ? "g1!" : p ? (st.x != null || st.done ? "g0-" : "g0") : "-"; g.box(`c${row}_${x}`, X(x), y0 + 16 + row * 36, c - 4, 31, { t: String(v), size: c < 28 ? 12 : 15, bold: true, ...look(lk) }); }; for (let x = 1; x <= h; x++) { cell(x, 0, x); cell(n - x, 1, x); } y = y0 + 76; note("nn", [`mỗi cột cộng ra ${n}`, `every column adds to ${n}`], { size: 12.5 }); if (A.length && !st.done) chips("z", A.slice(0, 4).map((e) => e.join(" + ")), () => "g2", { size: 13, h: 26 }); }
    if (st.done) ans([`${cnt} cặp`, `${cntE} pair${cntE === "1" ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
