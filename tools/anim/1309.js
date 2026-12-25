const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1309, Decrypt String from Alphabet to Integer Mapping. Peek two places ahead: a hash sign means a two-digit code. Viewers play, pause, step or scrub, switch language, change speed and try random strings. It reads like a parsing with lookahead visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["10#11#12"] },
    mixed: { name: ["Trộn lẫn", "Mixed"], input: ["1326#"] },
    twice: { name: ["Số 1 dễ nhầm", "Confusing ones"], input: ["1110#"] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 3 + f(3) }, () => { const c = 1 + f(26); return c < 10 ? String(c) : c + "#"; }).join("")]; },
  code: [
    "i = 0",
    "while i < len(s):",
    "    if i + 2 < len(s) and s[i + 2] == '#':",
    "        code = int(s[i:i + 2]);  i += 3",
    "    else:",
    "        code = int(s[i]);  i += 1",
    "    out.append(letter number code)",
    "return ''.join(out)",
  ],

  record([s]) {
    const n = s.length, steps = [], out = [], L = (c) => String.fromCharCode(96 + c);
    // Reference answer: read from the right, where a # announces two digits.
    let plain = "";
    for (let i = n - 1; i >= 0;) if (s[i] === "#") { plain = L(+s.slice(i - 2, i)) + plain; i -= 3; } else { plain = L(+s[i]) + plain; i--; }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, out: out.map((o) => ({ ...o })), ...extra }), all = [];
    for (let i = 0; i < n;) { const w = s[i + 2] === "#" ? 3 : 1; all.push({ i, w, ch: L(+s.slice(i, i + (w === 3 ? 2 : 1))) }); i += w; }

    push(0, ["Giải mã chuỗi số", "Decode a string of numbers"], ["<b>1 đến 9</b> là a đến i. <b>10# đến 26#</b> là j đến z. Dấu # cho biết mã có hai chữ số.", "<b>1 to 9</b> stand for a to i. <b>10# to 26#</b> stand for j to z. A # marks a two-digit code."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`${s} là <b>“${plain}”</b>.`, `${s} is <b>“${plain}”</b>.`], { out: all });
    push(1, ["Đọc số 1 thì là a?", "Does a 1 mean the letter a?"], ["Chưa chắc: <b>1</b> có thể là đầu của <b>10#</b>. Nhìn mỗi chữ số đó thì không biết được.", "Not always: the <b>1</b> may open a <b>10#</b>. That digit alone cannot tell."]);
    push(1, ["Nhìn trước hai ô", "Look two places ahead"], ["Nếu ô thứ ba là <b>#</b> thì lấy <b>hai chữ số</b> và nhảy 3 ô. Không thì lấy <b>một chữ số</b> và nhảy 1 ô.", "If the third cell is <b>#</b>, take <b>two digits</b> and jump 3. Otherwise take <b>one digit</b> and jump 1."]);

    push(2, ["Bắt đầu ở ô 0", "Start at cell 0"], ["Kết quả còn trống.", "The result is empty."], { i: 0, w: 0, lines: [0] });
    all.forEach((o) => { out.push(o); const two = o.w === 3, code = s.slice(o.i, o.i + (two ? 2 : 1)), peek = s[o.i + 2]; push(2, [`Mã ${code}${two ? "#" : ""} là “${o.ch}”`, `Code ${code}${two ? "#" : ""} is “${o.ch}”`], two ? ["Hai ô sau là dấu #: lấy hai chữ số.", "Two places on is a #: take two digits."] : peek === undefined ? ["Phía sau không còn đủ hai ô: lấy một chữ số.", "There are not two more cells: take one digit."] : [`Hai ô sau là ${peek}, không phải #: lấy một chữ số.`, `Two places on is ${peek}, not a #: take one digit.`], { i: o.i, w: o.w, peek: peek === undefined ? undefined : o.i + 2, lines: two ? [1, 2, 3, 6] : [1, 2, 4, 5, 6] }); });
    const answer = out.map((o) => o.ch).join("");
    if (answer !== plain) throw new Error("recorded run differs from reading backwards");

    push(3, ["Xong", "Done"], [`Trả về <b>“${answer}”</b>.`, `Return <b>“${answer}”</b>.`], { lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi ô đọc một lần: thời gian và bộ nhớ đều <b>O(n)</b>.", "Each cell is read once: time and memory are both <b>O(n)</b>."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dấu hiệu nằm <b>phía sau</b> thì nhìn trước, hoặc <b>đọc từ phải sang</b>: gặp # là biết ngay lấy hai chữ số.", "When the mark comes <b>after</b>, look ahead, or <b>read from the right</b>: a # then tells you at once to take two digits."]);
    return { s, all, answer, steps };
  },

  draw(st, g, { s, all }) {
    const { W } = g, n = s.length, p = Math.min(54, (W - 12) / Math.max(n, 5)), c = p - Math.min(8, p * .16), y = 40 + c / 2, y2 = y + c + 58, X = (i) => W / 2 + (i - (n - 1) / 2) * p, C = ["g0", "g1", "g3", "g4"], owner = (i) => st.out.findIndex((o) => i >= o.i && i < o.i + o.w);
    [...s].forEach((ch, i) => { const k = owner(i), now = st.w && i >= st.i && i < st.i + st.w; g.box("c" + i, X(i), y, c, c, { t: ch, size: c * .54, c: k >= 0 ? C[k % 4] : "soft", fill: k >= 0 ? "tint" : "pane", on: now }); });
    if (st.peek !== undefined) { const hit = s[st.peek] === "#", k = hit ? "g2" : "red"; g.line("pk", X(st.i), y - c / 2 - 7, X(st.peek), y - c / 2 - 7, { bend: 18, arrow: true, c: k, w: 3 }); }
    st.out.forEach((o, k) => { const x = X(o.i + (o.w - 1) / 2), now = st.i === o.i && st.w; g.line("d" + k, x, y + c / 2 + 6, x, y2 - c / 2 - 7, { arrow: true, c: C[k % 4], w: now ? 4 : 2, dim: !now && .5 }); g.box("o" + k, x, y2, c, c, { t: o.ch, size: c * .58, bold: true, c: C[k % 4], fill: "tint", on: now, from: [x, y] }); });
    g.text("floor", 0, y2 + c / 2 + 10, "");
  },
};
