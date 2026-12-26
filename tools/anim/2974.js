const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2974, Minimum Number Game. Every round removes the two smallest numbers left, so sort once and swap the two members of each pair. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 4, 6 or 8 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 1, 4, 8, 2, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[5, 4, 2, 3]] },
    ex1: { name: ["Có số trùng nhau", "With equal numbers"], input: [[7, 3, 7, 3]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(2 * r(2, 4), () => r(1, 20))];
  },
  code: [
    "arr = sorted(nums)",
    "for i in range(0, len(arr), 2):",
    "    arr[i], arr[i + 1] = arr[i + 1], arr[i]",
    "return arr",
  ],

  record([A]) {
    const steps = [],
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, O = A.map((_, i) => i).sort((a, b) => A[a] - A[b] || a - b), S = O.map((i) => A[i]), plain = []; { const P = [...A], pop = () => P.splice(P.indexOf(Math.min(...P)), 1)[0]; while (P.length) { const a = pop(), b = pop(); plain.push(b, a); } }
    const sh = (L) => L.slice(0, 10).join(", ") + (L.length > 10 ? "…" : "");
    push(0, ["Trò chơi lấy số nhỏ nhất", "A game of taking the smallest"], ["Mỗi vòng: Alice lấy số nhỏ nhất, rồi Bob lấy số nhỏ nhất còn lại. Khi ghi ra thì <b>Bob ghi trước</b>, Alice ghi sau.", "Each round Alice takes the smallest number, then Bob takes the smallest left. When writing them down, <b>Bob goes first</b>, then Alice."], { k: 0 });
    push(0, [`Kết quả: ${sh(plain)}`, `The result: ${sh(plain)}`], [`Vòng đầu Alice lấy ${S[0]}, Bob lấy ${S[1]}, nên ghi <b>${S[1]}, ${S[0]}</b>.`, `In round one Alice takes ${S[0]} and Bob takes ${S[1]}, so they write <b>${S[1]}, ${S[0]}</b>.`], { k: 0 });
    push(1, ["Chỉ cần sắp xếp là xong?", "Is sorting all there is to it?"], String(S) !== String(plain) ? [`Sẽ ra ${sh(S)}: <b>sai thứ tự</b>, vì trong mỗi vòng Bob ghi trước.`, `That gives ${sh(S)}: <b>the wrong order</b>, since Bob writes first in every round.`] : ["Ở đây trùng kết quả vì các cặp bằng nhau. Bình thường thì <b>sai thứ tự</b>.", "It matches here because the pairs are equal. Normally <b>the order is wrong</b>."], { k: 0 });
    push(1, ["Mỗi vòng là hai số cạnh nhau", "Each round is two neighbours"], [`Tìm số nhỏ nhất ${n} lần thì mất O(n²). Sắp xếp một lần, <b>mỗi vòng lấy hai số kế tiếp</b>, rồi đổi chỗ chúng.`, `Searching for the smallest ${n} times is O(n²). Sort once: <b>each round takes the next two</b>, and we swap them.`], { k: 0 });
    push(2, ["Sắp xếp tăng dần", "Sort in increasing order"], ["Từ đây các số bị lấy theo đúng thứ tự trái sang phải.", "From here the numbers are taken from left to right."], { k: 0, sorted: true, lines: [0] });
    const answer = [...S];
    for (let i = 0; i < n; i += 2) { const a = S[i], b = S[i + 1]; push(2, [`Vòng ${i / 2 + 1}: Alice ${a}, Bob ${b}`, `Round ${i / 2 + 1}: Alice ${a}, Bob ${b}`], ["Hai số nhỏ nhất còn lại.", "The two smallest numbers left."], { k: i, take: i, sorted: true, lines: [1] }); answer[i] = b; answer[i + 1] = a; push(2, [`Ghi ${b} trước, ${a} sau`, `Write ${b} first, then ${a}`], ["Bob ghi trước, nên cặp này <b>đổi chỗ</b>.", "Bob writes first, so the pair is <b>swapped</b>."], { k: i + 2, wrote: i, sorted: true, lines: [2] }); }
    if (String(answer) !== String(plain)) throw new Error("wrong order");
    end([`Kết quả: <b>${sh(answer)}</b>.`, `The result: <b>${sh(answer)}</b>.`], ["Sắp xếp mất <b>O(n log n)</b>, đổi chỗ chỉ thêm O(n).", "Sorting takes <b>O(n log n)</b>; the swaps add only O(n)."], ["Trước khi mô phỏng, hỏi: <b>thứ tự lấy ra có cố định không?</b> Có thì sắp xếp một lần, khỏi cần heap.", "Before simulating, ask: <b>is the order of removal fixed?</b> If so, sort once and skip the heap."], { k: n, sorted: true, lines: [3] });
    return { answer, steps, A, n, O };
  },

  draw(st, g, { A, n, O, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    const c = Math.min(54, (W - 12) / n), s = c - 6, h = 38, X = (i) => W / 2 + (i - (n - 1) / 2) * c;
    note("l1", st.sorted ? ["đã sắp xếp", "sorted"] : "nums", { size: 13.5 });
    const y1 = y + h / 2 + 2, y2 = y1 + h + 58;
    A.forEach((v, i) => { const q = O.indexOf(i), done = q < st.k, x = done ? q ^ 1 : st.sorted ? q : i, al = q % 2 === 0, act = st.take !== undefined ? q >= st.take && q < st.take + 2 : st.wrote !== undefined && q >= st.wrote && q < st.wrote + 2;
    if (st.sorted && done) g.box("g" + i, X(q), y1, s, h, { t: "", c: "line", fill: "none", dash: true, r: 7, layer: 0 });
    g.box("a" + i, X(x), done ? y2 : y1, s, h, { t: v, size: Math.min(20, s * .5), bold: true, r: 7, c: done || act ? (al ? "g1" : "g3") : "g0", fill: act ? "solid" : "tint", ink: act ? undefined : "ink" }); });
    if (st.sorted) { for (const [k, p] of [[0, st.take], [1, st.take]]) if (p !== undefined) g.text("nm" + k, X(p + k), y1 + h / 2 + 12, k ? "Bob" : "Alice", { size: 13.5, bold: true, c: k ? "g3" : "g1" });
    g.text("l2", W / 2, y2 - h / 2 - 11, g.t(["kết quả", "result"]), { size: 13.5 });
    for (let i = 0; i < n; i++) if (i >= st.k) g.box("e" + i, X(i), y2, s, h, { t: "", c: "line", fill: "none", r: 7, layer: 0 });
    y = y2 + h / 2 + 8; note("k", ["cam: của Alice, tím: của Bob", "orange: Alice's, purple: Bob's"], { size: 13.5 }); } else y = y1 + h / 2 + 8;
    if (st.done) ans(`[${answer.join(", ")}]`);
    g.text("floor", 0, y, "");
  },
};
