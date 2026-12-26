const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 384, Shuffle an Array. Fill the places from the end, each by a fair draw among the numbers not placed yet, itself included. That makes exactly as many equally likely outcomes as there are orders. Viewers play, pause, step or scrub, switch language, change speed and try random three to seven numbers and random draws.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4, 5], [1, 3, 0, 0]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3], [0, 1]] },
    ex1: { name: ["Rút trúng chính nó suốt", "Every draw picks itself"], input: [[7, 8, 9], [2, 1]] },
  },
  input: ([ops, args]) => [args[0][0], args[0][0].slice(1).map((_, i) => (i * 7 + 3) % 11)],
  expected: (c) => undefined,
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const S = new Set(), n = r(3, 7); while (S.size < n) S.add(r(1, 20)); return [[...S], arr(n - 1, () => r(0, 59))];
  },
  code: [
    ["khởi tạo:     cất một bản gốc, không bao giờ sửa", "set up:     keep an original copy that is never changed"],
    ["xáo():     a = bản sao của bản gốc", "shuffle():     a = a copy of the original"],
    ["    với i từ vị trí cuối xuống 1:", "    for i from the last position down to 1:"],
    ["        j = số ngẫu nhiên từ 0 tới i          (tính cả i)", "        j = random number from 0 to i          (i included)"],
    ["        đổi chỗ a[i] và a[j]", "        swap a[i] and a[j]"],
    ["đặt_lại():     trả về bản sao của bản gốc", "reset():     return a copy of the original"],
  ],

  record([A, K]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = A.length, a = A.map((_, i) => i), S = [], sm = n <= 9; for (let i = n - 1, q = 0; i > 0; i--, q++) { const j = K[q] % (i + 1); [a[i], a[j]] = [a[j], a[i]]; S.push({ i, j, a: [...a] }); } const answer = a.map((i) => A[i]); if (n <= 5) { const C = new Map(); let tt = 0; (function go(i, p) { if (i < 1) { tt++; const k = p.join(); C.set(k, (C.get(k) || 0) + 1); return; } for (let j = 0; j <= i; j++) { const q = [...p]; [q[i], q[j]] = [q[j], q[i]]; go(i - 1, q); } })(n - 1, A.map((_, i) => i)); if (C.size !== tt || [...C.values()].some((x) => x !== 1)) throw new Error("uneven"); } let fc = 1; for (let i = 2; i <= Math.min(n, 12); i++) fc *= i; const id = A.map((_, i) => i), sh = (f) => answer.slice(0, 12).map(f).join(", ") + (n > 12 ? ", …" : "");
    push(0, ["Xáo bài cho thật công bằng", "Shuffle a deck fairly"], [`<b>xáo()</b> phải cho mọi thứ tự <b>cơ hội như nhau</b>, còn <b>đặt_lại()</b> trả về thứ tự ban đầu.`, "<b>shuffle()</b> must give every order <b>the same chance</b>, and <b>reset()</b> returns the original order."], { a: id });
    push(0, n <= 12 ? [`${num(n)} số có ${num(fc)} thứ tự`, `${numE(n)} numbers have ${numE(fc)} order${es(fc)}`] : [`${num(n)} số có ${num(n)}! thứ tự`, `${numE(n)} numbers have ${numE(n)}! orders`], [`Mỗi thứ tự phải có cơ hội đúng <b>1/${n <= 12 ? num(fc) : num(n) + "!"}</b>. Ví dụ một lần xáo: ${sh(num)}.`, `Each must have the chance <b>1/${n <= 12 ? numE(fc) : numE(n) + "!"}</b>. One shuffle, for example: ${sh(numE)}.`], { a: S.length ? S.at(-1).a : id, k: n });
    push(1, ["Với mỗi ô, đổi với một ô bất kỳ?", "Swap each place with any place at all?"], ["Nghe có vẻ ổn mà lệch: với 3 số có 3 × 3 × 3 = <b>27</b> kết quả chia cho <b>6</b> thứ tự, không thể đều. Có thứ tự được 5 lần, có thứ tự chỉ 4.", "It sounds fine but is biased: 3 numbers give 3 × 3 × 3 = <b>27</b> outcomes for <b>6</b> orders, which cannot be even. Some orders get 5, others only 4."], { a: id });
    push(2, ["Rút dần từ một cái túi", "Draw from a bag"], ["Phần đầu mảng là <b>túi</b> các số chưa xếp. Rút ngẫu nhiên một số, đổi nó xuống <b>cuối túi</b>, túi co lại một ô. Cả số đang ở cuối cũng được rút.", "The front of the array is <b>the bag</b> of numbers not placed yet. Draw one, swap it to <b>the end of the bag</b>, and the bag shrinks by one. The number already there may be drawn too."], { a: id, k: 0, or: 1, lines: [0, 1] });
    if (sm) S.forEach((t, k) => { const v = A[t.a[t.i]], w = A[t.a[t.j]]; push(2, t.i === t.j ? [`i = ${t.i}, rút được j = ${t.j}: ${num(v)} đứng yên`, `i = ${t.i}, draw j = ${t.j}: ${numE(v)} stays`] : [`i = ${t.i}, rút được j = ${t.j}: đổi ${num(v)} và ${num(w)}`, `i = ${t.i}, draw j = ${t.j}: swap ${numE(v)} and ${numE(w)}`], [`Rút đều từ 0 tới ${t.i}, mỗi số cơ hội <b>1/${t.i + 1}</b>. ${num(v)} đã xếp xong ở ô ${t.i}.`, `A fair draw from 0 to ${t.i}, each with chance <b>1/${t.i + 1}</b>. ${numE(v)} is settled in place ${t.i}.`], { a: t.a, k: k + 1, i: t.i, j: t.j, or: 1, lines: [2, 3, 4] }); }); else push(2, ["Đổi chỗ từ cuối lên đầu", "Swap from the end to the front"], [`${num(n - 1)} lần rút.`, `${numE(n - 1)} draws.`], { a: id, k: 0, lines: [2, 3, 4] });
    push(2, ["Vì sao đều?", "Why is it fair?"], [`Có ${n} × ${n > 1 ? `${n - 1} × … ` : ""}${n > 2 ? "× 1 " : ""}= ${n <= 12 ? num(fc) : num(n) + "!"} dãy lần rút, cơ hội bằng nhau, và mỗi dãy cho <b>một thứ tự khác nhau</b>.`.replace("… ×", "… ×"), `There are ${n <= 12 ? numE(fc) : numE(n) + "!"} equally likely series of draws, and each gives <b>a different order</b>.`], { a: S.length ? S.at(-1).a : id, k: n, or: 1, lines: [2, 3, 4] });
    push(2, ["Đặt lại: chép từ bản gốc", "Reset: copy the original"], ["Việc xáo chỉ làm trên <b>bản sao</b>, nên bản gốc luôn còn nguyên.", "Shuffling only touches <b>a copy</b>, so the original is always intact."], { a: id, k: 0, or: 1, lines: [5] });
    end(["Mọi thứ tự có cơ hội như nhau.", "All orders are equally likely."], ["Mỗi lần xáo đi một lượt: <b>O(n)</b>.", "Each shuffle is one pass: <b>O(n)</b>."], ["Đây là <b>Fisher–Yates</b>. Nhớ rút từ 0 tới i, <b>kể cả i</b>, đừng rút trong cả mảng.", "This is <b>Fisher–Yates</b>. Draw from 0 to i, <b>i included</b>, never from the whole array."], { a: S.length ? S.at(-1).a : id, k: n, or: 1 });
    return { answer, steps, A: sm ? A : [], n, sm, answer };
  },

  draw(st, g, { A, n, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const mi = (v) => String(v).replace("-", "−"); if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const cw = Math.min(52, (W - 10) / n), x0 = (W - n * cw) / 2, X = (i) => x0 + (i + 0.5) * cw; g.text("ol", W / 2, y + 8, st.or ? g.t(["bản gốc", "the original"]) : " ", { size: 13, c: "soft" }); if (st.or) A.forEach((v, i) => g.box("o" + i, X(i), y + 34, cw - 9, 30, { t: mi(v), size: Math.max(11, Math.min(15, cw * 0.36)), r: 6, c: "soft", fill: "pane" })); const ya = y + 116; const dn = st.k == null ? n : st.k >= n ? 0 : n - st.k; g.text("al", W / 2, y + 64, st.or ? g.t(["bản đang xáo", "the copy being shuffled"]) : " ", { size: 13, c: "soft" }); if (st.i != null && st.i !== st.j) g.line("sw", X(st.j), ya - 20, X(st.i), ya - 20, { c: "g1", w: 2.2, arrow: true, bend: 20 }); st.a.forEach((v, i) => { const fx = st.k != null && i >= dn, me = st.i === i, ot = st.j === i && st.i !== i; g.box("a" + v, X(i), ya, cw - 7, 38, { t: mi(A[v]), size: Math.max(12, Math.min(18, cw * 0.42)), bold: true, r: 6, c: me ? "g2" : fx ? "g2" : ot ? "g1" : "g0", fill: me ? "solid" : "tint", on: ot }); }); for (let i = 0; i < n; i++) g.text("i" + i, X(i), ya + 30, String(i), { size: 11.5, c: "soft" }); if (st.k != null) { const bg = st.k >= n ? 0 : dn; if (bg > 1 || (bg === 1 && n === 1)) g.line("bg", X(0) - cw / 2 + 5, ya + 43, X(bg - 1) + cw / 2 - 5, ya + 43, { c: "g0", w: 4 }); g.text("bt", W / 2, ya + 58, bg > 1 ? g.t([`túi còn ${bg} số`, `${bg} left in the bag`]) : g.t(["đã xếp xong", "all placed"]), { size: 13.5, bold: true, c: bg > 1 ? "g0" : "g2" }); } y = ya + 68; }
    g.text("floor", 0, y, "");
  },
};
