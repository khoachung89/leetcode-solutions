const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2816, Double a Number Represented as a Linked List. Doubling a digit carries at most 1, and exactly when that digit is 5 or more. So each node only peeks at the next one, and a single pass from left to right is enough. Viewers play, pause, step or scrub, switch language, change speed and try random short lists of digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 2, 6, 4, 9]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 8, 9]] },
    ex1: { name: ["Toàn số 9", "All nines"], input: [[9, 9, 9]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [[r(1, 9), ...arr(r(0, 6), () => r(0, 9))]];
  },
  code: [
    ["chữ số đầu ≥ 5:   thêm nút 0 vào trước", "first digit ≥ 5:   put a node 0 in front"],
    ["với mỗi nút từ trái sang phải:", "for each node from left to right:"],
    ["    nhớ = 1 nếu nút kế tiếp ≥ 5,     không thì 0", "    carry = 1 if the next node is ≥ 5,     else 0"],
    ["    giá trị = (giá trị × 2) mod 10 + nhớ", "    value = (value × 2) mod 10 + carry"],
    ["trả về đầu danh sách", "return the head"],
  ],

  record([A]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const add = A[0] >= 5, L = add ? [0, ...A] : [...A], n = L.length, sm = n <= 9, answer = L.map((v, i) => (v * 2) % 10 + (i + 1 < n && L[i + 1] >= 5 ? 1 : 0)), a = A.join(""), z = answer.join("");
    push(0, ["Nhân đôi số nằm trong danh sách", "Double the number in the list"], ["Mỗi nút giữ một chữ số, <b>hàng cao nhất đứng đầu</b>. Danh sách chỉ đi được sang phải.", "Each node holds one digit, <b>the highest first</b>. The list only goes to the right."], { L: A });
    push(0, sm ? [`${a} × 2 = ${z}`, `${a} × 2 = ${z}`] : [`Kết quả dài ${num(n)} chữ số`, `The result has ${numE(n)} digits`], add ? ["Dài thêm <b>một chữ số</b>.", "It gets <b>one digit longer</b>."] : ["Số chữ số giữ nguyên.", "The number of digits stays."], { L: answer, fin: true });
    push(1, ["Đổi thành số rồi nhân?", "Turn it into a number first?"], ["Tới <b>10.000 chữ số</b>: không kiểu số thường nào chứa nổi. Nhân từ phải sang thì phải <b>đảo danh sách</b> hai lần.", "Up to <b>10,000 digits</b>: no ordinary number type holds it. Working from the right needs the list <b>reversed</b> twice."], { L: A });
    push(2, ["Số nhớ chỉ là 0 hoặc 1", "The carry is only 0 or 1"], ["Gấp đôi một chữ số được nhiều nhất 18. Có nhớ đúng khi chữ số đó <b>từ 5 trở lên</b>. Chỉ cần liếc nút kế tiếp.", "Twice a digit is at most 18. It carries exactly when that digit is <b>5 or more</b>. Just peek at the next node."], { L: A, hi: true, lines: [2] });
    if (add) push(2, [`Chữ số đầu ${A[0]} ≥ 5: thêm nút 0`, `First digit ${A[0]} ≥ 5: add a node 0`], ["Nút mới sẽ nhận số nhớ của nó.", "The new node will receive its carry."], { L, hi: true, nw: true, lines: [0] });
    if (sm) for (let i = 0; i < n; i++) { const c = i + 1 < n && L[i + 1] >= 5; push(2, [`Nút ${L[i]} thành ${answer[i]}`, `Node ${L[i]} becomes ${answer[i]}`], [`${L[i]} × 2 = ${L[i] * 2}${L[i] >= 5 ? `, lấy ${L[i] * 2 % 10}` : ""}. ${i + 1 < n ? `Nút sau là ${L[i + 1]}: ${c ? "<b>nhớ 1</b>" : "không nhớ"}.` : "Không còn nút sau."}`, `${L[i]} × 2 = ${L[i] * 2}${L[i] >= 5 ? `, keep ${L[i] * 2 % 10}` : ""}. ${i + 1 < n ? `The next node is ${L[i + 1]}: ${c ? "<b>carry 1</b>" : "no carry"}.` : "There is no next node."}`], { L: [...answer.slice(0, i + 1), ...L.slice(i + 1)], i, c, w: L[i], lines: [1, 2, 3] }); } else push(2, ["Đi một lượt từ trái sang phải", "One pass from left to right"], ["Mỗi nút tự tính xong ngay.", "Each node is finished on the spot."], { lines: [1, 2, 3] });
    end(sm ? [`Kết quả <b>${z}</b>.`, `The result is <b>${z}</b>.`] : ["Danh sách đã được nhân đôi.", "The list has been doubled."], ["Một lượt, không đảo danh sách: <b>O(n)</b>, bộ nhớ O(1).", "One pass, no reversal: <b>O(n)</b> time, O(1) memory."], ["Số nhớ chỉ phụ thuộc <b>một chữ số bên cạnh</b>? Đi được từ hàng cao xuống.", "The carry depends on <b>just one neighbour</b>? Then you can go from the top digit."], { L: answer, fin: true, lines: [4] });
    return { answer, steps, sm, z: sm ? z : "", N0: n };
  },

  draw(st, g, { sm, z, N0 }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(list too long to draw)"]); else { const L = st.L, off = N0 - L.length, u = Math.min(56, (W - 14) / N0), b = Math.min(38, u - 12), X = (i) => W / 2 + (i + off + 0.5 - N0 / 2) * u; y += 44; const yy = y + b / 2; L.forEach((v, i) => { const k = i + off; g.box("n" + k, X(i), yy, b, b, { t: String(v), size: 17, bold: true, r: 8, ...look(st.fin ? "g2" : st.i != null ? (i === st.i ? "g2!" : i < st.i ? "g2" : i === st.i + 1 ? "g1!" : "") : st.nw && i === 0 ? "g3!" : st.hi && v >= 5 ? "g1!" : "") }); if (i) g.line("e" + k, X(i - 1) + b / 2 + 1, yy, X(i) - b / 2 - 1, yy, { c: "soft", w: 2, arrow: true }); }); if (st.i != null && st.i + 1 < L.length) { g.line("cr", X(st.i + 1), yy - b / 2 - 3, X(st.i), yy - b / 2 - 3, { c: st.c ? "g1" : "soft", w: 2.4, arrow: true, dash: !st.c, bend: -14 }); g.text("ct", (X(st.i) + X(st.i + 1)) / 2, yy - b / 2 - 30, st.c ? ["nhớ 1", "carry 1"] : ["nhớ 0", "carry 0"], { size: 13, bold: true, c: st.c ? "g1" : "soft" }); } y = yy + b / 2 + 12; if (st.hi || st.i != null) note("nn", st.hi ? ["cam: chữ số từ 5 trở lên, sẽ nhớ sang trái", "orange: 5 or more, carries to the left"] : [`chữ số cũ: ${st.w}`, `old digit: ${st.w}`], { size: 13 }); }
    if (st.done) ans(sm ? z : ["xong", "done"]);
    g.text("floor", 0, y, "");
  },
};
