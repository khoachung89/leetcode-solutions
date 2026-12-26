const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3978, Unique Middle Element. Take the value in the middle and count how often it appears in the whole array. It is unique exactly when the count is 1, itself included. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of odd length.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 9, 2, 4, 7, 1, 6]] },
    ex1: { name: ["Số khác bị lặp", "Another number repeats"], input: [[5, 1, 5]] },
    ex2: { name: ["Chỉ một phần tử", "Just one element"], input: [[7]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = 2 * r(2, 4) + 1; return [arr(n, () => r(1, 9))];
  },
  code: [
    "middle = nums[len(nums) // 2]",
    "count = 0",
    "for v in nums:",
    "    if v == middle:",
    "        count += 1",
    "return count == 1",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, m = n >> 1, x = A[m], C = []; let c = 0; A.forEach((v) => { if (v === x) c++; C.push(c); });
    const answer = c === 1; if (answer !== (A.indexOf(x) === m && A.lastIndexOf(x) === m)) throw new Error("recorded run differs from the first and last position");
    const near = [m - 1, m + 1].filter((i) => i >= 0 && i < n), hit = near.some((i) => A[i] === x), far = A.map((v, i) => (v === x && i !== m ? i : -1)).filter((i) => i >= 0), rep = A.some((v, i) => v !== x && A.indexOf(v) !== i);
    push(0, ["Số ở chính giữa có lặp lại không?", "Does the middle number appear again?"], [`Mảng có số phần tử <b>lẻ</b> nên luôn có đúng một ô ở giữa. Ở đây là <b>${x}</b>.`, `The length is <b>odd</b>, so there is exactly one middle cell. Here it holds <b>${x}</b>.`], { k: 0, mid: 1 });
    push(0, answer ? [`Ví dụ này: true`, `This example: true`] : ["Ví dụ này: false", "This example: false"], answer ? [`Số ${x} chỉ xuất hiện <b>một lần</b>.`, `${x} appears just <b>once</b>.`] : [`Số ${x} xuất hiện <b>${c}</b> lần.`, `${x} appears <b>${c}</b> times.`], { k: n, mid: 1 });
    if (!answer && !hit) push(1, ["Chỉ nhìn hai ô bên cạnh?", "Look only at the two neighbours?"], [`Hai bên là ${near.map((i) => A[i]).join(" và ")}, tưởng là duy nhất. Nhưng còn một số ${x} ở <b>vị trí ${far[0]}</b>. Phải xem cả mảng.`, `They are ${near.map((i) => A[i]).join(" and ")}, so it looks unique. But there is another ${x} at <b>index ${far[0]}</b>. The whole array must be checked.`], { k: 0, mid: 1, near: 1, far: far[0] });
    else if (rep) push(1, ["Có số nào lặp thì trả về false?", "Any repeat at all means false?"], answer ? [`Ở đây có số khác bị lặp, nhưng ${x} thì không, nên đáp án vẫn là <b>true</b>. Chỉ số ở giữa mới đáng kể.`, `Another number repeats here, but ${x} does not, so the answer is still <b>true</b>. Only the middle number matters.`] : [`Lần này đúng, nhưng chỉ vì ${x} cũng lặp. Số khác lặp thì <b>không liên quan</b>.`, `Right this time, but only because ${x} repeats as well. Other repeats <b>do not matter</b>.`], { k: 0, mid: 1, rep: 1 });
    else push(1, ["Đếm mọi số trong mảng?", "Count every number in the array?"], ["Lập bảng đếm cho tất cả thì đúng, nhưng tốn thêm bộ nhớ <b>O(n)</b> mà ta chỉ hỏi về một số.", "A table of all counts is right, but takes <b>O(n)</b> extra memory for a question about one number."], { k: 0, mid: 1 });
    push(1, ["Chỉ đếm một số thôi", "Count just one number"], [`Đếm xem ${x} có mấy lần trong cả mảng, <b>tính cả chính nó</b>. Đúng 1 lần thì là duy nhất.`, `Count how often ${x} appears in the whole array, <b>itself included</b>. Exactly 1 means it is unique.`], { k: 0, mid: 1 });
    push(2, [`Vị trí giữa: ${n} // 2 = ${m}`, `Middle index: ${n} // 2 = ${m}`], [`Vị trí đếm từ 0. Số cần đếm là <b>${x}</b>, bộ đếm bằng 0.`, `Indexes start at 0. The number to count is <b>${x}</b>, and the count is 0.`], { k: 0, mid: 1, run: 1, lines: [0, 1] });
    if (n <= 15) A.forEach((v, i) => push(2, v === x ? [`Vị trí ${i} là ${v}: đếm thành ${C[i]}`, `Index ${i} holds ${v}: count is now ${C[i]}`] : [`Vị trí ${i} là ${v}: khác ${x}`, `Index ${i} holds ${v}: not ${x}`], v === x ? [i === m ? "Đây chính là ô ở giữa, cũng được tính." : "Một ô <b>khác</b> cũng mang số này.", i === m ? "This is the middle cell itself; it counts too." : "A <b>different</b> cell holds the same number."] : [`Bộ đếm vẫn là ${C[i]}.`, `The count stays at ${C[i]}.`], { k: i + 1, mid: 1, run: 1, now: 1, lines: v === x ? [2, 3, 4] : [2, 3] })); else push(2, ["Đi hết mảng", "Walk through the array"], [`Đếm được ${c}.`, `The count is ${c}.`], { k: n, mid: 1, run: 1, lines: [2, 3, 4] });
    end(answer ? [`Đếm được 1: <b>true</b>.`, `The count is 1: <b>true</b>.`] : [`Đếm được ${c}, khác 1: <b>false</b>.`, `The count is ${c}, not 1: <b>false</b>.`], ["Đi qua mảng một lần với một bộ đếm: <b>O(n)</b>, bộ nhớ O(1).", "One pass with one counter: <b>O(n)</b>, O(1) memory."], ["Chỉ hỏi về <b>một giá trị</b> thì một biến đếm là đủ, không cần bảng băm. Nhớ là nó tự đếm cả mình, nên so với 1.", "For a question about <b>one value</b>, a single counter will do; no hash table. It counts itself, so compare with 1."], { k: n, mid: 1, lines: [5] });
    return { answer, steps, A, n, m, x, C };
  },

  draw(st, g, { A, n, m, x, C, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const bad = !answer; y = 26;
    const R = cells("a", A, (v, i) => { if (st.near) return i === m ? "g1#" : Math.abs(i - m) === 1 ? "g0" : i === st.far ? "red#" : "line"; if (st.rep) return i === m ? "g1#" : v !== x && A.indexOf(v) !== A.lastIndexOf(v) ? "red" : "g0"; const same = v === x && i < st.k; if (st.now && i === st.k - 1) return same ? "g1#!" : "g0!"; if (same) return st.run || !bad ? "g2#" : "red#"; return i < st.k ? "line" : i === m ? "g1" : "g0"; }, { max: 50, h: 42 });
    g.text("mt", R.X(m), 10, ["ở giữa", "middle"], { size: 13.5, bold: true, c: "g1" });

    y += 6;
    if (st.run || st.done || st.k === n) { const c = st.k ? C[st.k - 1] : 0; note("c", [`số ${x} đã gặp: ${c} lần`, `${x} seen: ${c} time${c === 1 ? "" : "s"}`], { size: 16, bold: true, c: st.k === n && !st.now ? (bad ? "red" : "g2") : "g1" }); }
    if (st.done) ans(answer ? "true" : "false");
    g.text("floor", 0, y, "");
  },
};
