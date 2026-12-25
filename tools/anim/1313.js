const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1313, Decompress Run-Length Encoded List. Read the list two at a time: how many, then what. Viewers play, pause, step or scrub, switch language, change speed and try random lists. It reads like a run-length decoding visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 3, 4]] },
    three: { name: ["Ba cặp", "Three pairs"], input: [[2, 5, 1, 5, 2, 1]] },
    one: { name: ["Một cặp", "One pair"], input: [[3, 7]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 2 + f(3) }, () => [1 + f(4), 1 + f(9)]).flat()]; },
  code: [
    "out = []",
    "for k in range(0, len(nums), 2):",
    "    freq, val = nums[k], nums[k + 1]",
    "    out.extend([val] * freq)",
    "return out",
  ],

  record([A]) {
    const n = A.length, steps = [], out = [], plain = [];
    // Reference answer: push the values one by one.
    A.forEach((v, i) => { if (i % 2) for (let t = 0; t < A[i - 1]; t++) plain.push(v); });
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, len: out.length, ...extra }), list = `[${plain.length > 14 ? plain.slice(0, 12).join(", ") + ", …" : plain.join(", ")}]`;

    push(0, ["Giải nén danh sách", "Unpack the list"], ["Cứ hai số là một cặp <b>(số lần, giá trị)</b>. Viết giá trị ra đúng số lần đó.", "Every two numbers form a pair <b>(how many, value)</b>. Write the value that many times."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>${list}</b>`, `<b>${list}</b>`], { len: plain.length });
    push(1, ["Coi chừng đọc nhầm vai", "Do not mix up the roles"], ["Vị trí <b>chẵn</b> là số lần, vị trí <b>lẻ</b> là giá trị. Đi từng số một thì dễ lẫn.", "<b>Even</b> places say how many, <b>odd</b> places say what. Going one by one invites confusion."], { roles: true });
    push(1, ["Bước hai ô một lần", "Take two at a time"], ["k = 0, 2, 4…: đọc <b>nums[k]</b> và <b>nums[k + 1]</b> cùng lúc.", "k = 0, 2, 4…: read <b>nums[k]</b> and <b>nums[k + 1]</b> together."], { roles: true });

    push(2, ["Kết quả còn trống", "The result is empty"], [`Có ${n / 2} cặp.`, `There ${n === 2 ? "is 1 pair" : `are ${n / 2} pairs`}.`], { roles: true, lines: [0] });
    for (let k = 0; k < n; k += 2) { const [f, v] = [A[k], A[k + 1]]; for (let t = 0; t < f; t++) out.push(v); push(2, [`Viết số ${v} ra ${f} lần`, `Write ${v}, ${f} time${f === 1 ? "" : "s"}`], [`Kết quả dài ${out.length}.`, `The result has ${out.length} number${out.length === 1 ? "" : "s"}.`], { k, roles: true, lines: [1, 2, 3] }); }
    if (out.join() !== plain.join()) throw new Error("recorded run differs from pushing one by one");

    push(3, ["Xong", "Done"], [`Trả về <b>${list}</b>.`, `Return <b>${list}</b>.`], { lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Tỉ lệ với <b>độ dài kết quả</b>, không phải độ dài đầu vào.", "Proportional to <b>the length of the result</b>, not of the input."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dữ liệu theo cặp thì cho vòng lặp <b>bước 2</b>. Chiều ngược lại, nén lại, là bài 443.", "For data in pairs let the loop <b>step by 2</b>. The other direction, compressing, is 443."]);
    return { A, out, answer: [...out], steps };
  },

  draw(st, g, { A, out }) {
    const { W } = g, n = A.length, p = Math.min(62, (W - 24) / Math.max(n, 5)), s = p - Math.min(8, p * .16), y = 14 + s / 2, C = ["g0", "g1", "g3", "g4"], X = (i) => W / 2 + (i - (n - 1) / 2) * p + (Math.floor(i / 2) - (n / 2 - 1) / 2) * 6, q = Math.min(48, (W - 12) / Math.min(out.length, 10)), t = q - 6, y2 = y + s / 2 + 76, row = (m) => W / 2 + (m - (Math.min(out.length, 10) - 1) / 2) * q;
    A.forEach((v, i) => { const k = Math.floor(i / 2), now = st.k === i || st.k === i - 1; g.box("a" + i, X(i), y, s, s, { t: String(v) + (st.roles && i % 2 === 0 ? "×" : ""), size: Math.min(24, s * .44), r: i % 2 ? undefined : s / 2, c: C[k % 4], fill: i % 2 ? "tint" : "pane", on: now, dim: st.k !== undefined && !now && .5 }); });
    if (st.roles) { g.text("r0", Math.max(X(0), 30), y + s / 2 + 15, ["số lần", "how many"], { size: Math.min(14, p * .26), c: "soft" }); g.text("r1", X(1), y + s / 2 + 15, ["giá trị", "value"], { size: Math.min(14, p * .26), c: "soft" }); }
    let i = 0;
    A.forEach((f, a) => { if (a % 2) return; for (let j = 0; j < f; j++, i++) if (i < st.len) g.box("o" + i, row(i % 10), y2 + Math.floor(i / 10) * q, t, t, { t: String(A[a + 1]), size: Math.min(21, t * .52), c: C[(a / 2) % 4], fill: "tint", on: st.k === a, from: [X(a + 1), y] }); });
    g.text("floor", 0, y2 + Math.floor((out.length - 1) / 10) * q + t / 2 + 12, "");
  },
};
