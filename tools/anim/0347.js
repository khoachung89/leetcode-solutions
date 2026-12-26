const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 347, Top K Frequent Elements. A count can only be a whole number from one up to the length of the list. So give every count its own bucket and read the buckets from the high end, with no sorting at all. Viewers play, pause, step or scrub, switch language, change speed and try random six to eleven numbers with a clear answer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 1, 4, 7, 1, 4, 9, 1, 4], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 1, 2, 2, 3], 2] },
    ex1: { name: ["Lấy hết mọi giá trị", "Take every value"], input: [[4, 3, 2, 1], 4] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    for (;;) { const A = arr(r(6, 11), () => [1, 1, 1, 2, 2, 5, 8, 9][r(0, 7)]), C = {}; A.forEach((x) => { C[x] = (C[x] || 0) + 1; }); const v = Object.values(C).sort((a, b) => b - a), ok = v.map((x, i) => i + 1).filter((k) => k === v.length || v[k - 1] > v[k]); return [A, ok[r(0, ok.length - 1)]]; }
  },
  code: [
    ["đếm số lần của mỗi giá trị", "count how often each value appears"],
    ["xô[f] = các giá trị xuất hiện đúng f lần,     f từ 1 tới n", "bucket[f] = the values that appear exactly f times,     f from 1 to n"],
    ["với f từ n XUỐNG 1:", "for f from n DOWN to 1:"],
    ["    thêm mọi giá trị trong xô[f] vào kết quả,     đủ k thì dừng", "    add all values in bucket[f] to the result,     stop once there are k"],
    ["trả về kết quả", "return the result"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, C = new Map(); A.forEach((x) => C.set(x, (C.get(x) || 0) + 1)); const V = [...C.keys()], F = V.map((x) => C.get(x)), B = Array.from({ length: n + 1 }, () => []); V.forEach((x, i) => B[F[i]].push(i)); const answer = [], S = []; for (let f = n, e = 0; f >= 1 && answer.length < k; f--) { if (!B[f].length) { e++; continue; } const got = []; for (const i of B[f]) { if (answer.length === k) break; answer.push(V[i]); got.push(i); } S.push({ f, got, e, tot: answer.length }); e = 0; } const sm = n <= 12 && V.length <= 8, mf = Math.max(...F), ls = (a, f) => a.slice(0, 10).map(f).join(", ") + (a.length > 10 ? ", …" : "");
    push(0, [`${num(k)} giá trị gặp nhiều nhất`, `The ${numE(k)} most frequent value${es(k)}`], [`Trong ${num(n)} số, giá trị nào xuất hiện nhiều lần nhất? Trả về theo thứ tự nào cũng được.`, `Among ${numE(n)} number${es(n)}, which values appear most often? Any order will do.`], { cn: 0 });
    push(0, [`Đó là ${ls(answer, num)}`, `${answer.length === 1 ? "It is" : "They are"} ${ls(answer, numE)}`], [`Số lần: ${answer.slice(0, 8).map((x) => `${num(x)} × <b>${C.get(x)}</b>`).join(", ")}.`, `The counts: ${answer.slice(0, 8).map((x) => `${numE(x)} × <b>${C.get(x)}</b>`).join(", ")}.`], { cn: 0, ok: 1 });
    push(1, ["Đếm rồi sắp xếp theo số lần?", "Count, then sort by the counts?"], ["Đúng, nhưng sắp xếp tốn <b>O(m log m)</b> với m giá trị khác nhau, mà ta đâu cần thứ tự của những giá trị ít gặp.", "Correct, but sorting costs <b>O(m log m)</b> for m different values, and we do not need the order of the rare ones."], { cn: 0 });
    push(2, ["Số lần chỉ có thể từ 1 tới n", "A count can only be 1 to n"], [`Ít khả năng như vậy thì cho mỗi số lần <b>một cái xô</b>. Giá trị gặp f lần thì bỏ vào xô f. Đọc từ xô cao xuống là đã theo thứ tự.`, `With so few possibilities give each count <b>its own bucket</b>. A value seen f times goes into bucket f. Reading from the high buckets down is already in order.`], { cn: 0, bk: 1, lines: [0, 1] });
    if (sm) V.forEach((x, i) => push(2, [`${num(x)} xuất hiện ${F[i]} lần: vào xô ${F[i]}`, `${numE(x)} appears ${F[i] === 1 ? "once" : F[i] + " times"}: bucket ${F[i]}`], [B[F[i]].length > 1 ? "Một xô có thể chứa nhiều giá trị." : "Không so sánh với giá trị nào khác.", B[F[i]].length > 1 ? "A bucket may hold several values." : "No comparison with any other value."], { cn: i + 1, bk: 1, c: i, lines: [0, 1] })); else push(2, ["Chia hết vào các xô", "Drop all of them into buckets"], [`${num(V.length)} giá trị khác nhau, nhiều nhất ${num(mf)} lần.`, `${numE(V.length)} different values, at most ${numE(mf)} times.`], { cn: 0, lines: [0, 1] });
    if (sm) S.forEach((t) => push(2, [`Xô ${t.f}: lấy ${t.got.map((i) => num(V[i])).join(", ")}`, `Bucket ${t.f}: take ${t.got.map((i) => numE(V[i])).join(", ")}`], [`${t.e ? "Các xô cao hơn đều trống. " : ""}${t.tot === k ? `Đủ <b>${k}</b> giá trị, dừng.` : `Được ${t.tot} trên ${k}.`}`, `${t.e ? "The buckets above are empty. " : ""}${t.tot === k ? `That makes <b>${k}</b>, stop.` : `${t.tot} of ${k} so far.`}`], { cn: V.length, bk: 1, f: t.f, tk: answer.slice(0, t.tot).map((x) => V.indexOf(x)), lines: [2, 3] })); else push(2, ["Đọc các xô từ cao xuống", "Read the buckets from the top"], [`Đủ ${num(k)} giá trị thì dừng.`, `Stop once there are ${numE(k)}.`], { cn: 0, lines: [2, 3] });
    end([`<b>${ls(answer, num)}</b>`, `<b>${ls(answer, numE)}</b>`], ["Đếm, chia xô và đọc xô: <b>O(n)</b>.", "Counting, filling and reading the buckets: <b>O(n)</b>."], ["Khóa sắp xếp là <b>số nguyên nhỏ</b>: dùng xô thay cho sắp xếp so sánh.", "When the sorting key is a <b>small whole number</b>, use buckets instead of comparisons."], { cn: V.length, bk: 1, tk: answer.map((x) => V.indexOf(x)), ok: 1 });
    return { answer, steps, A: sm ? A : [], V: sm ? V : [], F, B, n, sm, top: answer.map((x) => V.indexOf(x)), answer };
  },

  draw(st, g, { A, V, F, B, n, sm, top }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(dãy quá dài để vẽ)", "(list too long to draw)"]); else { y += 2; const cv = st.c != null ? V[st.c] : null, tv = new Set((st.ok ? top : []).map((i) => V[i])); cells("a", A.map(mi), (v, i) => (A[i] === cv ? "g1#" : tv.has(A[i]) ? "g2" : "g0"), { max: 40, h: 34, size: 16, idx: false }); y += 14; const mh = Math.max(...B.map((b) => b.length)), cw = Math.min(42, (W - 6) / n), x0 = (W - n * cw) / 2, X = (f) => x0 + (f - 0.5) * cw, bh = 30, yb = y + 14 + mh * bh; if (st.bk) { g.text("bl", W / 2, y + 2, g.t(["các xô theo số lần", "buckets by count"]), { size: 13, c: "soft" }); for (let f = 1; f <= n; f++) { const on = st.f === f; g.line("l" + f, X(f) - cw / 2 + 3, yb, X(f) + cw / 2 - 3, yb, { c: on ? "g2" : "soft", w: on ? 4 : 2 }); g.text("f" + f, X(f), yb + 14, String(f), { size: 13.5, bold: on, c: on ? "g2" : "soft" }); } B.forEach((b, f) => { let h = 0; b.forEach((i) => { if (i >= st.cn) return; const tk = st.tk && st.tk.includes(i), c = st.c === i; g.box("v" + i, X(f), yb - 16 - h * bh, cw - 7, bh - 4, { t: mi(V[i]), size: 15, bold: true, r: 5, c: tk ? "g2" : c ? "g1" : "g3", fill: (tk && F[i] === st.f) || c ? "solid" : "tint" }); h++; }); }); } y = yb + 28; note("tk", st.tk ? [`đã lấy: ${st.tk.map((i) => mi(V[i])).join(", ")}`, `taken: ${st.tk.map((i) => mi(V[i])).join(", ")}`] : [" ", " "], { size: 14.5, bold: true, c: "g2" }); }
    g.text("floor", 0, y, "");
  },
};
