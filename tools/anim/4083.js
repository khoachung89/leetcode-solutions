const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4083, Minimum Deletions to Make Array Sharp. XOR is zero only for equal numbers, so every run of equal neighbours keeps one element and deletes the rest. Viewers play, pause, step or scrub, switch language, change speed and try random arrays of 2 to 9 numbers.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 4, 9, 9, 9, 4]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 1, 2, 2, 2, 3]] },
    ex1: { name: ["Không cần xóa", "Nothing to delete"], input: [[1, 2, 1, 2]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 9), () => r(1, 3))];
  },
  code: [
    "deletions = 0",
    "for i in range(1, n):",
    "    # x ^ y == 0 only when x == y",
    "    if nums[i] == nums[i-1]:",
    "        deletions += 1",
    "return deletions",
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, sm = n <= 10, del = A.map((v, i) => i > 0 && (v ^ A[i - 1]) === 0), answer = del.filter(Boolean).length, u = n - new Set(A).size, runs = n - answer;
    { const L = A.map(() => 1); for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (A[i] !== A[j]) L[i] = Math.max(L[i], L[j] + 1); if (n - Math.max(...L) !== answer) throw new Error("recorded run differs from the longest valid subsequence"); }
    const seen = new Set(), dup = A.map((v) => (seen.has(v) ? true : (seen.add(v), false)));
    push(0, ["Không để hai số kề nhau có XOR bằng 0", "No two neighbours may XOR to 0"], ["Xóa <b>ít số nhất</b> để mọi cặp kề nhau còn lại đều có XOR <b>khác 0</b>. Thứ tự giữ nguyên.", "Delete <b>as few numbers as possible</b> so that every remaining pair of neighbours has a <b>nonzero</b> XOR. The order stays."], { f: 0 });
    push(0, answer ? [`Xóa ít nhất ${num(answer)} số`, `At least ${numE(answer)} deletion${es(answer)}`] : ["Không cần xóa số nào", "No deletions are needed"], answer ? ["Ô đỏ nét đứt bị xóa, ô xanh còn lại.", "Dashed red squares are deleted, green ones stay."] : ["Không có hai số kề nhau nào bằng nhau.", "No two neighbours are equal."], { f: n });
    push(1, u !== answer ? [`Bỏ hết số trùng thì xóa tới ${num(u)}, thừa`, `Removing every repeat deletes ${numE(u)}, too many`] : ["Chỉ xét số trùng nằm cạnh nhau", "Only repeats side by side matter"], ["Hai số giống nhau mà có <b>số khác đứng giữa</b> thì không kề nhau, cứ giữ cả hai.", "Two equal numbers with a <b>different one between them</b> are not neighbours, so both may stay."], u !== answer ? { f: n, dup: 1 } : { f: 0 });
    push(1, ["XOR bằng 0 nghĩa là bằng nhau", "XOR is 0 exactly when they are equal"], ["Vậy mỗi <b>khúc số giống nhau liền nhau</b> chỉ giữ được một số. Giữ hai thì sớm muộn chúng cũng kề nhau.", "So each <b>run of equal neighbours</b> can keep just one number. Keep two and they end up side by side."], { f: 0, runs: 1 });
    push(2, [`Số đầu tiên ${A[0]}: giữ`, `The first number, ${A[0]}, stays`], ["Chưa có số nào đứng trước nó.", "Nothing comes before it."], { f: 1, i: 0, c: 0, lines: [0] });
    let c = 0; for (let i = 1; i < n && (sm || i < 8); i++) { c += del[i]; push(2, del[i] ? [`${A[i]} bằng số bên trái: xóa`, `${A[i]} equals the one before it: delete`] : [`${A[i]} khác ${A[i - 1]}: giữ`, `${A[i]} differs from ${A[i - 1]}: keep`], del[i] ? [`${A[i]} XOR ${A[i - 1]} = 0. Đã xóa <b>${c}</b>.`, `${A[i]} XOR ${A[i - 1]} = 0. Deleted so far: <b>${c}</b>.`] : [`${A[i]} XOR ${A[i - 1]} = ${A[i] ^ A[i - 1]}, khác 0. Bắt đầu một khúc mới.`, `${A[i]} XOR ${A[i - 1]} = ${A[i] ^ A[i - 1]}, not 0. A new run begins.`], { f: i + 1, i, c, lines: del[i] ? [1, 2, 3, 4] : [1, 2, 3] }); }
    end([`${num(n)} số, ${num(runs)} khúc: xóa <b>${num(answer)}</b>.`, `${numE(n)} numbers, ${numE(runs)} run${es(runs)}: delete <b>${numE(answer)}</b>.`], ["So mỗi số với số ngay trước: <b>O(n)</b>, không cần quy hoạch động.", "Compare each number with the one before it: <b>O(n)</b>, no dynamic programming needed."], ["Thấy <b>XOR = 0</b>, đọc là <b>“bằng nhau”</b>. Rồi đếm khúc: số xóa = n − số khúc.", "Read <b>XOR = 0</b> as <b>“equal”</b>. Then count runs: deletions = n − number of runs."], { f: n, lines: [5] });
    return { answer, steps, A, n, sm, del, dup };
  },

  draw(st, g, { A, n, sm, del, dup, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng dài, không vẽ)", "(array too long to draw)"]); else {
    y += 8; const D = st.dup ? dup : del, R = cells("a", A.map(String), (v, i) => (i >= st.f ? "g0" : D[i] ? (i === st.i ? "red#" : "red~") : i === st.i ? "g2#" : "g2"), { max: 56, h: 42 });
    if (st.runs) for (let a = 0; a < n; ) { let b = a; while (b + 1 < n && del[b + 1]) b++; g.box("rn" + a, (R.X(a) + R.X(b)) / 2, R.y, (b - a + 1) * R.c - 1, 50, { t: "", r: 9, c: "g1", fill: "none", on: true, layer: 0 }); a = b + 1; }
    y += 8; note("kl", st.runs ? ["mỗi khung là một khúc", "each frame is one run"] : st.f ? ["những số còn lại", "the numbers that stay"] : [" ", " "], { size: 13.5 }); const keep = A.map((_, i) => i).filter((i) => i < st.f && !D[i]), yy = y + 22; keep.forEach((i, k) => g.box("k" + i, W / 2 + (k - (keep.length - 1) / 2) * R.c, yy, R.c - 5, 38, { t: String(A[i]), size: 18, bold: true, r: 7, c: st.done ? "g2" : "g0", fill: st.done ? "solid" : "tint", from: [R.X(i), R.y] })); y += 50; }
    if (st.done) ans([`xóa ${answer}`, `delete ${answer}`]);
    g.text("floor", 0, y, "");
  },
};
