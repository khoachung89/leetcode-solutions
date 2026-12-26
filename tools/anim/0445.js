const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 445, Add Two Numbers II. Adding starts at the last digit, but a linked list only runs forwards. Two stacks hand the digits back in reverse, and putting each new digit in front of the result leaves it in the right order. Viewers play, pause, step or scrub, switch language, change speed and try random numbers of one to five digits.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[8, 7, 6, 9], [4, 5, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[7, 2, 4, 3], [5, 6, 4]] },
    ex1: { name: ["Nhớ tới tận cùng", "Carrying to the very front"], input: [[9, 9, 9], [1]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const f = () => { const q = arr(r(1, 5), () => r(0, 9)); if (q.length > 1 && !q[0]) q[0] = r(1, 9); return q; }; return [f(), f()];
  },
  code: [
    ["đẩy các chữ số của l1 vào chồng A, của l2 vào chồng B", "push the digits of l1 on stack A, of l2 on stack B"],
    ["nhớ = 0,     kết quả = rỗng", "carry = 0,     result = empty"],
    ["khi A, B còn chữ số, hoặc nhớ > 0:", "while A or B has digits, or carry > 0:"],
    ["    t = nhớ + đỉnh A + đỉnh B          (hết thì tính là 0)", "    t = carry + top of A + top of B          (0 if empty)"],
    ["    chèn nút t mod 10 vào ĐẦU kết quả;     nhớ = t / 10", "    put a node t mod 10 at the FRONT of the result;     carry = t / 10"],
    ["trả về kết quả", "return result"],
  ],

  record([A, B]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const a = A.length, b = B.length, S = [], answer = []; let c = 0, i = a - 1, j = b - 1; while (i >= 0 || j >= 0 || c) { const x = i >= 0 ? A[i] : null, z = j >= 0 ? B[j] : null, t = c + (x ?? 0) + (z ?? 0), o = c; c = Math.floor(t / 10); answer.unshift(t % 10); S.push({ x, z, o, t, d: t % 10, c }); i--; j--; } const m = answer.length, sm = Math.max(a, b, m) <= 8, sa = A.join(""), sb = B.join(""), wide = Math.max(a, b, m);
    push(0, ["Cộng hai số viết bằng danh sách liên kết", "Add two numbers written as linked lists"], ["Mỗi nút một chữ số, <b>hàng cao nhất đứng đầu</b>. Trả về tổng cùng dạng, <b>không đảo ngược</b> hai danh sách đã cho.", "One digit per node, <b>the highest place first</b>. Return the sum in the same form, <b>without reversing</b> the given lists."], { p: 0 });
    push(0, sm ? [`${sa} + ${sb} = ${answer.join("")}`, `${sa} + ${sb} = ${answer.join("")}`] : ["Tổng của hai số", "The sum of the numbers"], [sm ? `Danh sách ${answer.join(" → ")}.` : `Tổng có ${num(m)} chữ số.`, sm ? `The list ${answer.join(" → ")}.` : `The sum has ${numE(m)} digits.`], { p: 0, all: 1 });
    push(1, ["Đổi ra số rồi cộng, hay cộng từ đầu?", "Convert to numbers, or add from the front?"], ["Danh sách có thể dài <b>100 chữ số</b>, số nguyên 64 bit không chứa nổi. Còn cộng từ đầu thì <b>chưa biết phần nhớ</b> từ các hàng sau.", "A list may have <b>100 digits</b>, too many for a 64-bit integer. And adding from the front you <b>do not know the carry</b> from the places behind."], { p: 0 });
    push(2, ["Cần đọc ngược: dùng hai ngăn xếp", "Read backwards: use two stacks"], ["Đẩy hết chữ số vào, lấy ra sẽ là <b>từ hàng đơn vị trở lên</b>. Hình vẽ hai chồng nằm ngang, <b>đỉnh ở bên phải</b>.", "Push all digits; they come out <b>from the last place up</b>. The stacks are drawn lying down, with <b>the top on the right</b>."], { p: 1, k: 0, lines: [0, 1] });
    if (sm) S.forEach((t, k) => { const pr = [...(t.x !== null ? [t.x] : []), ...(t.z !== null ? [t.z] : []), ...(t.o ? [t.o] : [])]; push(2, [`${pr.length > 1 ? pr.join(" + ") + " = " + t.t : pr[0]}: viết ${t.d}${t.c ? ", nhớ 1" : ""}`, `${pr.length > 1 ? pr.join(" + ") + " = " + t.t : pr[0]}: write ${t.d}${t.c ? ", carry 1" : ""}`], t.x === null && t.z === null ? ["Hai chồng đã hết nhưng <b>còn nhớ 1</b>: thêm một nút nữa.", "Both stacks are empty but <b>a carry of 1 remains</b>: one more node."] : [k === 0 ? "Nút mới luôn chèn vào <b>đầu</b> kết quả, nên cuối cùng thứ tự tự đúng." : t.x === null || t.z === null ? `Chồng ${t.x === null ? "A" : "B"} đã hết, coi như 0.` : t.o ? "Có cộng thêm phần nhớ." : "Không có phần nhớ.", k === 0 ? "Each new node goes to the <b>front</b> of the result, so the order comes out right." : t.x === null || t.z === null ? `Stack ${t.x === null ? "A" : "B"} is empty, count it as 0.` : t.o ? "The carry is added in." : "There is no carry."], { p: 1, k: k + 1, c: t.c, o: t.o, lines: [2, 3, 4] }); }); else push(2, ["Cộng dần từ hàng đơn vị", "Add from the last place up"], [`${num(m)} chữ số.`, `${numE(m)} digits.`], { p: 1, k: 0, lines: [2, 3, 4] });
    end([sm ? `<b>${answer.join(" → ")}</b>` : "Danh sách tổng đã xong.", sm ? `<b>${answer.join(" → ")}</b>` : "The list of the sum is ready."], ["Mỗi nút đẩy vào và lấy ra một lần: <b>O(m + n)</b>.", "Each node is pushed and popped once: <b>O(m + n)</b>."], ["Cần thứ tự ngược mà chỉ đi xuôi được: nghĩ tới <b>ngăn xếp</b>. Chèn vào đầu cũng là một cách đảo.", "Need reverse order but can only go forwards? Think of <b>a stack</b>. Inserting at the front reverses too."], { p: 1, k: S.length, all: 1 });
    return { answer, steps, A: sm ? A : [], B: sm ? B : [], R: sm ? answer : [], w: wide, sm, answer };
  },

  draw(st, g, { A, B, R, w, sm }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    if (!sm) note("b", ["(danh sách quá dài để vẽ)", "(lists too long to draw)"]); else { const cw = Math.min(52, (W - 52) / w), nr = Math.min(17, cw / 2 - 4), x0 = 40 + (W - 40 - w * cw) / 2, X = (c) => x0 + (c + 0.5) * cw, row = (key, L, yy, off, lb, f) => { g.text(key + "l", x0 - 22, yy, lb, { size: 14, bold: true, c: "soft" }); L.forEach((v, i) => { const [c, dim, on] = f(i); if (i && !dim) g.line(key + "a" + i, X(off + i - 1) + nr + 1, yy, X(off + i) - nr - 2, yy, { c: "soft", w: 1.6, arrow: true }); g.box(key + i, X(off + i), yy, 2 * nr, 2 * nr, { t: String(v), size: 16, bold: true, r: st.p ? 6 : nr, c, fill: "tint", dim, on }); }); }; const k = st.k || 0, off = (L) => (st.p ? w - L.length : 0), f = (L, c) => (i) => { const p = L.length - i; return st.p && !st.done ? [p === k ? "g1" : c, p < k, p === k] : [c, false, false]; }; let y0 = y + 50; if (st.p && !st.done && k > 0 && st.o) g.box("cr", X(w - k), y0 - 33, 20, 20, { t: "1", size: 13, bold: true, r: 5, c: "red", fill: "solid" }); if (st.p && !st.done && k > 0 && st.c && w - k - 1 >= 0) g.box("cn", X(w - k - 1), y0 - 33, 20, 20, { t: "1", size: 13, bold: true, r: 5, c: "red", fill: "tint" }); row("a", A, y0, off(A), "A", f(A, "g0")); row("b", B, y0 + 44, off(B), "B", f(B, "g3")); const yr = y0 + 98; g.line("ln", x0 - 6, yr - 27, x0 + w * cw + 6, yr - 27, { c: "ink", w: 1.8 }); if (st.all || k) { const shown = st.all ? R.length : k, L = R.slice(R.length - shown), o = st.p ? w - shown : 0; L.forEach((v, i) => { const id = R.length - shown + i, nw = !st.all && i === 0; if (i) g.line("ra" + id, X(o + i - 1) + nr + 1, yr, X(o + i) - nr - 2, yr, { c: "g2", w: 1.6, arrow: true }); g.box("r" + id, X(o + i), yr, 2 * nr, 2 * nr, { t: String(v), size: 16, bold: true, r: nr, c: "g2", fill: nw ? "solid" : "tint" }); }); } y = yr + 28; note("lg", st.p && !st.done ? ["đỏ: phần nhớ", "red: the carry"] : [" ", " "], { size: 13, c: "red" }); }
    g.text("floor", 0, y, "");
  },
};
