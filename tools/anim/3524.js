const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3524, Find X Value of Array I. Real products are huge, but only the remainder matters and there are at most five of them. Group the subarrays ending here by remainder, and one new number moves whole groups at once. Viewers play, pause, step or scrub, switch language, change speed and try random short arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 1, 5, 2, 4], 4] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], 3] },
    ex1: { name: ["Toàn số giống nhau", "All equal"], input: [[6, 6, 6, 6], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 7), () => r(1, 9)), r(2, 5)];
  },
  code: [
    ["kết quả = [0 …],   cũ = [0 …]     (cũ[d]: số đoạn kết thúc ở phần tử trước, tích dư d)", "result = [0 …],   old = [0 …]     (old[d]: subarrays ending at the previous element, product leaves d)"],
    ["với mỗi số x:", "for each number x:"],
    ["    mới = [0 …],   mới[x mod k] = 1     (đoạn chỉ gồm x)", "    new = [0 …],   new[x mod k] = 1     (just x alone)"],
    ["    với mỗi số dư d:   mới[d · x mod k] += cũ[d]", "    for each remainder d:   new[d · x mod k] += old[d]"],
    ["    cũ = mới,   cộng mới vào kết quả", "    old = new,   add new to result"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    let e = Array(k).fill(0); const answer = Array(k).fill(0), T = []; A.forEach((x, i) => { const m = x % k, q = Array(k).fill(0); q[m] = 1; e.forEach((c, d) => { if (c) q[d * m % k] += c; }); const old = e; e = q; q.forEach((c, d) => (answer[d] += c)); if (i < 9) T.push({ m, old, q, R: [...answer] }); }); const n = A.length, tot = n * (n + 1) / 2, sm = n <= 9;
    push(0, [`Đếm đoạn con theo số dư của tích cho ${k}`, `Count subarrays by product modulo ${k}`], ["Bỏ một phần đầu và một phần cuối, còn lại là <b>một đoạn liên tiếp</b>.", "Remove a prefix and a suffix, and <b>one contiguous subarray</b> stays."], {});
    push(0, [`Tất cả có ${num(tot)} đoạn con`, `There ${tot === 1 ? "is" : "are"} ${numE(tot)} subarray${es(tot)}`], [`Chia theo số dư 0${k > 1 ? ` tới ${k - 1}` : ""}: <b>${answer.map((v) => num(v)).join("; ")}</b>.`, `Split by remainder 0${k > 1 ? ` to ${k - 1}` : ""}: <b>${answer.map((v) => numE(v)).join("; ")}</b>.`], { R: answer });
    push(1, ["Tính tích của từng đoạn?", "Compute every product?"], ["Với n = 100.000 có khoảng <b>5 tỉ</b> đoạn con.", "For n = 100,000 there are about <b>5 billion</b> subarrays."], {});
    push(1, ["Chia cho tích phần đầu như tổng tiền tố?", "Divide prefix products, like prefix sums?"], ["Không được: gặp số dư 0 thì <b>không chia được</b>.", "No: once the remainder is 0 you <b>cannot divide</b>."], {});
    push(2, ["Gom các đoạn kết thúc ở cùng một chỗ", "Group the subarrays ending at one place"], ["Nối thêm x thì mọi đoạn có số dư d <b>cùng chuyển sang</b> số dư d · x mod k.", "Appending x moves every subarray with remainder d <b>together</b> to d · x mod k."], { lines: [0] });
    if (sm) T.forEach((t, i) => push(2, [`x = ${num(A[i])}, dư ${t.m}`, `x = ${numE(A[i])}, remainder ${t.m}`], i ? [`Mỗi nhóm cũ trượt sang ô d · ${t.m} mod ${k}. Thêm đoạn chỉ gồm x: <b>+1 ở ô ${t.m}</b>.`, `Each old group slides to d · ${t.m} mod ${k}. Then x alone: <b>+1 at ${t.m}</b>.`] : [`Mới có một đoạn, chỉ gồm x: <b>+1 ở ô ${t.m}</b>.`, `Only one subarray so far, x alone: <b>+1 at ${t.m}</b>.`], { i, m: t.m, old: t.old, q: t.q, R: t.R, lines: [2, 3, 4] }));
    end([`[${answer.map((v) => num(v)).join("; ")}]`, `[${answer.map((v) => numE(v)).join("; ")}]`], ["Mỗi số cập nhật k ô: <b>O(n · k)</b>.", "Each number updates k slots: <b>O(n · k)</b>."], ["Chỉ cần <b>số dư nhỏ</b>? Đếm theo nhóm số dư thay vì nhớ từng đoạn.", "Only a <b>small remainder</b> matters? Count by remainder instead of keeping each subarray."], { i: sm ? n - 1 : null, R: answer, lines: [4] });
    return { answer, steps, A, k, sm };
  },

  draw(st, g, { A, k, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { cells("a", A, (v, i) => (i === st.i && !st.done ? "g1#" : st.i != null && i < st.i ? "g0" : ""), { idx: false, max: 40, h: 34 });
    const L = 86, c = Math.min(50, (W - L - 6) / k), x0 = W / 2 - (k * c + L) / 2 + L, X = (d) => x0 + (d + .5) * c, bw = c - 6; let v = y + 12; g.text("hd", x0 - 10, v, ["số dư", "remainder"], { size: 13, a: "end" }); for (let d = 0; d < k; d++) g.text("h" + d, X(d), v, d, { size: 14, bold: st.m === d }); v += 28; const row = (key, w, list, lk) => { g.text(key, x0 - 10, v, w, { size: 13, a: "end" }); for (let d = 0; d < k; d++) g.box(key + d, X(d), v, bw, 30, { t: list ? list[d] : "", size: 16, bold: true, r: 6, ...look(list ? lk(d) : "") }); }; const v1 = v; row("o", ["cũ", "old"], st.old, (d) => (st.old[d] ? "g0" : "-")); v += 78; if (st.old) { st.old.forEach((q, d) => { if (q) g.line("l" + d, X(d), v1 + 16, X(d * st.m % k), v - 17, { c: "g0", w: 3, arrow: true, layer: 2 }); }); } row("q", ["mới", "new"], st.q, (d) => (d === st.m ? "g1!" : st.q[d] ? "g1" : "-")); v += 44; row("r", ["kết quả", "result"], st.R, () => "g2"); y = v + 24; note("n", st.q ? [`viền đậm: đã gồm +1 của đoạn chỉ có x`, "thick edge: includes +1 for x alone"] : ["mỗi cột là một số dư", "each column is one remainder"], { size: 13 }); }
    if (st.done) ans([`[${answer.join(", ")}]`, `[${answer.join(", ")}]`]);
    g.text("floor", 0, y, "");
  },
};
