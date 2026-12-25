const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 532, K-diff Pairs in an Array. Name each pair by its smaller value. Then every different value asks just one question, is the value k higher also here, and no pair can be counted twice. Viewers play, pause, step or scrub, switch language, change speed and try random four to nine small numbers and a difference.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 4, 1, 5, 7], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[3, 1, 4, 1, 5], 2] },
    ex1: { name: ["k bằng 0", "k is zero"], input: [[1, 3, 1, 5, 4, 3], 0] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), () => r(-3, 8)), r(0, 3)];
  },
  code: [
    ["đếm = bảng số lần xuất hiện", "count = table of how often each value appears"],
    ["nếu k = 0:     đếm các x có đếm[x] ≥ 2", "if k = 0:     count the x with count[x] ≥ 2"],
    ["không thì: với mỗi giá trị khác nhau x:", "otherwise: for each different value x:"],
    ["    nếu x + k có trong bảng:     cặp += 1", "    if x + k is in the table:     pairs += 1"],
    ["trả về cặp", "return pairs"],
  ],

  record([A, k]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const C = new Map(); A.forEach((v) => C.set(v, (C.get(v) || 0) + 1)); const V = [...C.keys()].sort((a, b) => a - b), ok = (x) => (k ? C.has(x + k) : C.get(x) > 1), hit = V.filter(ok), answer = hit.length, n = A.length, sm = V.length <= 10 && n <= 12; let raw = 0; if (n <= 2000) for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (Math.abs(A[i] - A[j]) === k) raw++; const p = (v) => (v < 0 ? `(${num(v)})` : num(v)), q = (v) => (v < 0 ? `(${numE(v)})` : numE(v));
    push(0, [`Các cặp giá trị chênh nhau ${num(k)}`, `Pairs of values that differ by ${numE(k)}`], ["Hai số ở <b>hai vị trí khác nhau</b>. Đếm theo <b>giá trị</b>: cặp có cùng hai giá trị chỉ tính một lần.", "The two numbers stand at <b>two different places</b>. Count by <b>value</b>: a pair with the same two values counts once."], { u: -1 });
    push(0, [`Có ${num(answer)} cặp`, answer === 1 ? "There is 1 pair" : `There are ${numE(answer)} pairs`], [answer && answer <= 4 ? hit.map((x) => `(${num(x)}, ${num(x + k)})`).join(", ") + "." : answer ? "Mỗi cung nối một cặp." : "Không có hai số nào chênh đúng như vậy.", answer && answer <= 4 ? hit.map((x) => `(${numE(x)}, ${numE(x + k)})`).join(", ") + "." : answer ? "Each arc joins one pair." : "No two numbers differ by exactly that."], { u: V.length, all: 1 });
    push(1, ["So mọi cặp vị trí?", "Compare every two places?"], raw !== answer ? [`Ra <b>${num(raw)}</b>, <b>sai</b>: số lặp lại làm cùng một cặp bị đếm nhiều lần. Phải nhớ thêm cặp nào đã đếm, mà vẫn chậm: O(n²).`, `That gives <b>${numE(raw)}</b>, <b>wrong</b>: repeated numbers count one pair several times. You must also remember the counted pairs, and it is still slow: O(n²).`] : ["Ở đây tình cờ đúng, nhưng hễ có số lặp lại là <b>đếm trùng</b>. Và chậm: O(n²).", "Right here by luck, but repeated numbers would be <b>counted twice</b>. And it is slow: O(n²)."], { u: -1 });
    push(2, ["Chỉ giữ các giá trị khác nhau", "Keep only the different values"], [`Vị trí không quan trọng. Bảng chỉ cần biết <b>giá trị nào có mặt, mấy lần</b>. Ở đây có ${num(V.length)} giá trị.`, `Places do not matter. The table only needs <b>which values are here, and how often</b>. There ${V.length === 1 ? "is" : "are"} ${numE(V.length)} here.`], { u: 0, lines: [0] });
    if (k) push(2, ["Gọi tên cặp bằng số nhỏ hơn", "Name a pair by its smaller value"], [`Số nhỏ là x thì số lớn <b>bắt buộc là x + ${num(k)}</b>. Mỗi x hỏi đúng một câu, nên không cặp nào bị đếm hai lần.`, `If the smaller is x, the larger <b>must be x + ${numE(k)}</b>. Each x asks one question, so no pair is counted twice.`], { u: 0, lines: [2] }); else push(2, ["k = 0: phải xét riêng", "k = 0 is a special case"], ["Lúc này x + k chính là x, <b>lúc nào cũng có</b> trong bảng. Câu hỏi đúng là: x có xuất hiện <b>ít nhất hai lần</b> không?", "Now x + k is x itself, which is <b>always</b> in the table. The right question: does x appear <b>at least twice</b>?"], { u: 0, lines: [1] });
    let c = 0; if (sm) V.forEach((x, i) => { const y1 = ok(x); if (y1) c++; push(2, k ? [`x = ${num(x)}: tìm ${num(x + k)}`, `x = ${numE(x)}: look for ${numE(x + k)}`] : [`x = ${num(x)}: xuất hiện ${C.get(x)} lần`, `x = ${numE(x)}: appears ${C.get(x) === 1 ? "once" : C.get(x) + " times"}`], y1 ? [`Có. Số cặp: <b>${c}</b>.`, `Yes. Pairs: <b>${c}</b>.`] : [`Không có. Vẫn ${c} cặp.`, `No. Still ${c} pair${es(c)}.`], { u: i + 1, cur: i, lines: k ? (y1 ? [2, 3] : [2]) : [1] }); }); else push(2, ["Hỏi lần lượt từng giá trị", "Ask for each value in turn"], [`Được ${num(answer)} cặp.`, `This gives ${numE(answer)} pair${es(answer)}.`], { u: V.length, lines: k ? [2, 3] : [1] });
    end([`Có <b>${num(answer)}</b> cặp.`, `There ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> pair${es(answer)}.`], ["Một lượt dựng bảng, một lượt hỏi: <b>O(n)</b>.", "One pass to build the table, one to ask: <b>O(n)</b>."], ["Đếm cặp giá trị: để <b>số nhỏ hơn đại diện</b>, và coi chừng <b>k = 0</b>.", "Counting value pairs: let <b>the smaller one stand for it</b>, and mind <b>k = 0</b>."], { u: V.length, all: 1 });
    return { answer, steps, A: sm ? A : [], V: sm ? V : [], N: V.map((v) => C.get(v)).slice(0, 12), H: V.slice(0, 12).map((v) => ok(v)), k, sm, as: num(answer), answer };
  },

  draw(st, g, { A, V, N, H, k, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(mảng quá dài để vẽ)", "(array too long to draw)"]); else { const mi = (v) => String(v).replace("-", "−"), R0 = cells("a", A.map(mi), (v, i) => (st.cur != null && (A[i] === V[st.cur] || (k && A[i] === V[st.cur] + k)) ? "g1" : ""), { max: 38, h: 34, idx: false, size: 16 }); y += 4; const Hh = 74; if (st.u >= 0) { const top = y; y += Hh; const R = cells("v", V.map(mi), (v, i) => { const now = i === st.cur, par = st.cur != null && k && V[i] === V[st.cur] + k; return now ? "g1!" : par ? "g2!" : "g0"; }, { max: 40, h: 36, idx: false, size: 16 }); const yb = R.y - 19; V.forEach((x, i) => { if (H[i] && (st.all || i < st.u)) { const j = k ? V.indexOf(x + k) : i; if (k) g.line("ar" + i, R.X(i), yb - 2, R.X(j), yb - 2, { c: i === st.cur ? "g1" : "g2", w: 2.6, bend: 20 + 10 * (j - i) }); else g.text("ar" + i, R.X(i), yb - 12, "✓", { size: 17, bold: true, c: "g2" }); } g.text("n" + i, R.X(i), R.y + 28, "×" + N[i], { size: 12.5, bold: N[i] > 1, c: N[i] > 1 ? "g3" : "soft" }); }); if (st.cur != null && k && !H[st.cur]) { g.text("no", W / 2, top + 10, g.t([`${mi(V[st.cur] + k)}: không có`, `${mi(V[st.cur] + k)}: not here`]), { size: 14, bold: true, c: "red" }); } y += 20; } else y += Hh + 36 + 28; }
    if (st.done) ans([as + " cặp", as.replace(/\./g, ",") + (as === "1" ? " pair" : " pairs")]);
    g.text("floor", 0, y, "");
  },
};
