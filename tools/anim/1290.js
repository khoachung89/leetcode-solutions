const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1290, Convert Binary Number in a Linked List to Integer. Every new node doubles the value and adds its bit. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a linked list and binary number visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1]] },
    long: { name: ["Sáu nút", "Six nodes"], input: [[1, 1, 0, 1, 0, 1]] },
    zeros: { name: ["Số 0 đứng đầu", "Leading zeros"], input: [[0, 0, 0, 1, 1]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 3 + f(5) }, () => f(2))]; },
  code: [
    "value = 0",
    "while head:",
    "    value = value * 2 + head.val",
    "    head = head.next",
    "return value",
  ],

  record([B]) {
    const n = B.length, steps = [], plain = parseInt(B.join(""), 2);
    let v = 0;
    const calc = () => [{ c: "g2", t: [`giá trị <strong>${v}</strong>`, `value <strong>${v}</strong>`] }], pow = B.map((b, i) => b ? 2 ** (n - 1 - i) : 0).filter(Boolean);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, ["Danh sách liên kết là một số nhị phân", "The linked list is a binary number"], ["Mỗi nút là một bit, <b>bit lớn nhất đứng đầu</b>. Đổi sang hệ mười.", "Each node is a bit, <b>the most significant one first</b>. Convert it to decimal."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], [`${B.join("")} = ${pow.length ? pow.join(" + ") : 0}${pow.length > 1 ? ` = <b>${plain}</b>` : ""}.`, `${B.join("")} = ${pow.length ? pow.join(" + ") : 0}${pow.length > 1 ? ` = <b>${plain}</b>` : ""}.`], { i: n });
    push(1, ["Mỗi bit nhân với lũy thừa của 2?", "Multiply each bit by its power of 2?"], ["Phải biết <b>độ dài trước</b>, mà danh sách liên kết thì phải đi hết một lượt mới biết.", "That needs <b>the length first</b>, and a linked list must be walked once to know it."]);
    push(1, ["Thêm một bit là nhân đôi", "One more bit means doubling"], ["Viết thêm bit vào cuối thì số cũ <b>dịch trái</b>: gấp đôi, rồi cộng bit mới. Không cần biết độ dài.", "Appending a bit <b>shifts</b> the old number left: double it, then add the new bit. The length is not needed."]);

    push(2, ["Giá trị = 0", "Value = 0"], ["Đứng ở nút đầu.", "Stand at the head."], { i: -1, at: 0, calc: calc(), lines: [0] });
    B.forEach((b, i) => { const old = v; v = v * 2 + b; push(2, [`${old} × 2 + ${b} = ${v}`, `${old} × 2 + ${b} = ${v}`], [`Đã đọc <b>${B.slice(0, i + 1).join("")}</b>.`, `Read so far: <b>${B.slice(0, i + 1).join("")}</b>.`], { i, at: i, calc: calc(), lines: [1, 2, 3] }); });
    if (v !== plain) throw new Error("recorded run differs from parsing the text");

    push(3, ["Xong", "Done"], [`Trả về <b>${v}</b>.`, `Return <b>${v}</b>.`], { i: n, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Đi một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One walk: <b>O(n)</b> time, <b>O(1)</b> memory."], { i: n });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đọc số từ trái sang, hệ cơ số b nào cũng vậy: <b>v = v · b + chữ số</b> (cách Horner). Bài 1022 làm vậy trên cây.", "Reading a number left to right in any base b: <b>v = v · b + digit</b> (Horner's rule). 1022 does it on a tree."], { i: n });
    return { B, n, answer: v, steps };
  },

  draw(st, g, { B, n }) {
    const { W } = g, p = Math.min(92, (W - 12) / n), s = Math.min(52, p * .66), y = 14 + s / 2, y2 = y + s / 2 + 78, q = Math.min(48, (W - 12) / n), X = (i) => W / 2 + (i - (n - 1) / 2) * p, seen = st.i ?? -1;
    B.forEach((b, i) => { const now = st.at === i, done = i <= seen; if (i) g.line("e" + i, X(i - 1) + s / 2 + 2, y, X(i) - s / 2 - 3, y, { arrow: true, c: "line", w: 2 }); g.box("n" + i, X(i), y, s, s, { t: String(b), size: s * .5, r: s / 2, c: now ? "g1" : b ? "g2" : "g0", fill: done ? "tint" : "pane", on: now, dim: st.part === 2 && i < seen && .5 }); });
    if (st.at !== undefined) g.tag("h", X(st.at), y + s / 2 + 7, y + s / 2 + 27, "head", "g1");
    if (seen >= 0 && (st.part > 1 || seen === n)) { const m = Math.min(seen + 1, n), Q = (i) => W / 2 + (i - (m - 1) / 2) * q; for (let i = 0; i < m; i++) { const w = 2 ** (m - 1 - i); g.box("b" + i, Q(i), y2, q - 6, q - 6, { t: String(B[i]), size: q * .46, c: B[i] ? "g2" : "soft", fill: B[i] ? "tint" : "pane", on: i === st.at, from: [X(i), y] }); g.text("w" + i, Q(i), y2 + q / 2 + 12, String(w), { size: Math.min(15, (q - 2) / String(w).length * 1.7), c: B[i] ? "g2" : "soft" }); } }
    g.text("floor", 0, y2 + q / 2 + 28, "");
  },
};
