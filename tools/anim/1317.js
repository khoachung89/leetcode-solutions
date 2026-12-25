const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1317, Convert Integer to the Sum of Two No-Zero Integers. Try a = 1, 2, 3 and check both halves for a zero digit. Viewers play, pause, step or scrub, switch language, change speed and try random n. It reads like a digit checking and brute force visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [1010] },
    eleven: { name: ["n = 11", "n = 11"], input: [11] },
    quick: { name: ["Trúng ngay", "First try"], input: [2] },
  },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  random() { const f = (n) => Math.floor(Math.random() * n); return [f(2) ? 100 * (1 + f(20)) + f(10) : 2 + f(1500)]; },
  code: [
    "for a in range(1, n):",
    "    b = n - a",
    "    if '0' not in str(a) and '0' not in str(b):",
    "        return [a, b]",
  ],

  record([n]) {
    const steps = [], ok = (x) => { while (x > 0) { if (x % 10 === 0) return false; x = Math.floor(x / 10); } return true; };
    // Reference: how many splits work at all, found by reading the text.
    let good = 0, first = 0;
    for (let a = 1; a < n; a++) if (!`${a}${n - a}`.includes("0")) { good++; first ||= a; }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), win = { a: first, b: n - first, good: true }, tries = [];
    for (let a = 1; a <= first; a++) tries.push(a);

    push(0, [`Tách ${n} thành hai số không có chữ số 0`, `Split ${n} into two numbers without a 0`], ["Tìm a và b dương, <b>a + b = n</b>, trong cách viết của cả hai <b>không có số 0 nào</b>. Đáp án nào đúng cũng được.", "Find positive a and b with <b>a + b = n</b> and <b>no digit 0</b> in either. Any correct answer will do."]);
    push(0, [`Một đáp án: ${first} và ${n - first}`, `One answer: ${first} and ${n - first}`], [`${first} + ${n - first} = ${n}.`, `${first} + ${n - first} = ${n}.`], win);
    push(1, ["Chia đôi n?", "Split n in half?"], [`Không chắc được: nửa của ${n} hay nửa của số khác vẫn có thể chứa số 0.`, `No guarantee: half of ${n}, or of another number, may still contain a 0.`]);
    push(1, ["Cứ thử từ 1 trở lên", "Just try from 1 upward"], [`Ở đây có tới <b>${good} cách tách</b> hợp lệ, nên gặp được một cách rất sớm.`, `Here as many as <b>${good} split${good === 1 ? "" : "s"}</b> work, so one turns up early.`]);

    let answer;
    for (const a of tries) { const b = n - a, x = ok(a), y = ok(b); if (x && y) answer = [a, b]; if (tries.length > 14 && a > 6 && a < first - 2) { if (a === 7) push(2, ["Thử tiếp…", "Keep trying…"], [`a từ 7 tới ${first - 3} đều bị vướng số 0.`, `a from 7 to ${first - 3} all run into a 0.`], { lines: [0, 1, 2] }); continue; } push(2, [`a = ${a}, b = ${b}`, `a = ${a}, b = ${b}`], x && y ? ["Cả hai không có số 0: <b>nhận</b>.", "Neither has a 0: <b>accept</b>."] : [x ? `${b} có chữ số 0.` : y ? `${a} có chữ số 0.` : "Cả hai đều có chữ số 0.", x ? `${b} contains a 0.` : y ? `${a} contains a 0.` : "Both contain a 0."], { a, b, good: x && y, lines: x && y ? [0, 1, 2, 3] : [0, 1, 2] }); }
    if (!answer || answer[0] !== first) throw new Error("recorded run differs from reading the text");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { ...win, lines: [3] });
    push(3, ["Chi phí", "Cost"], [`Mỗi lần thử xem hết các chữ số: O(log n). Ở đây thử <b>${tries.length} lần</b>.`, `Each try reads all digits: O(log n). Here it took <b>${tries.length} tr${tries.length === 1 ? "y" : "ies"}</b>.`], win);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi <b>đáp án có rất nhiều</b> và kiểm tra thì rẻ, cứ thử lần lượt. Đừng tìm cách khéo hơn khi không cần.", "When <b>valid answers are plentiful</b> and checking is cheap, simply try in order. No cleverness needed."], win);
    return { n, answer, steps };
  },

  draw(st, g, { n }) {
    const { W } = g, L = Math.max(4, String(n).length), p = Math.min(54, (W - 60) / L), s = p - 7, y1 = 14 + s / 2, h = s + 14, R = W / 2 + (L - 1) / 2 * p + 12;
    const row = (id, v, y, zero) => [...String(v)].reverse().forEach((ch, k) => { const bad = zero && ch === "0"; g.box(`${id}${k}`, R - k * p, y, s, s, { t: ch, size: s * .54, c: bad ? "red" : zero ? "g2" : "g0", fill: zero ? "tint" : "pane", on: bad }); });
    const q = st.a === undefined;
    if (q) ["a", "b"].forEach((k, i) => g.box("q" + k, R - (L - 1) / 2 * p, y1 + i * h, L * p - 7, s, { t: k, size: s * .5, c: "line", dash: true, fill: "none" }));
    else { row("a", st.a, y1, true); row("b", st.b, y1 + h, true); }
    g.text("pl", R - L * p + p / 2 - 20, y1 + h, "+", { size: 24, bold: true, c: "soft" });
    const y3 = y1 + 2 * h + 14;
    g.line("eq", R - L * p + p / 2 - 32, y1 + h + s / 2 + 10, R + p / 2, y1 + h + s / 2 + 10, { c: "soft", w: 3 });
    row("n", n, y3, false);
    if (!q) g.text("v", W / 2, y3 + s / 2 + 24, st.good ? ["không có số 0", "no zeros"] : ["vướng số 0", "has a zero"], { size: 17, bold: true, c: st.good ? "g2" : "red" });
    g.text("floor", 0, y3 + s / 2 + 42, "");
  },
};
