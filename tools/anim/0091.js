const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 91, Decode Ways. For each digit the last piece is either that digit alone or a pair from 10 to 26, and two arrows bring the number of ways from one and two places back. Zeros close a gate. Viewers play, pause, step or scrub, switch language, change speed and try random digit strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["22610"] },
    zero: { name: ["Không giải được", "Cannot be decoded"], input: ["1302"] },
    fib: { name: ["Toàn số 1", "All ones"], input: ["111111"] },
  },
  random() { return [Array.from({ length: 3 + Math.floor(Math.random() * 4) }, (_, i) => "1112223456780"[Math.floor(Math.random() * (i ? 13 : 12))]).join("")]; },
  code: [
    "prev2, prev1 = 1, 1 if s[0] != '0' else 0",
    "for i in range(1, len(s)):",
    "    cur = 0",
    ["    if s[i] != '0':        # một chữ số, 1 tới 9", "    if s[i] != '0':        # one digit, 1 to 9"],
    "        cur += prev1",
    "    two = int(s[i-1:i+1])",
    ["    if 10 <= two <= 26:    # hai chữ số", "    if 10 <= two <= 26:    # two digits"],
    "        cur += prev2",
    "    prev2, prev1 = prev1, cur",
    "return prev1",
  ],

  record([s]) {
    const n = s.length, steps = [], letter = (p) => String.fromCharCode(64 + Number(p)), big = (x, k) => x.toLocaleString(k ? "en" : "vi"), pl = (x, w) => `${big(x, 1)} ${w}${x === 1 ? "" : "s"}`, ok1 = (i) => s[i] !== "0", ok2 = (i) => { const v = Number(s.slice(i - 1, i + 1)); return v >= 10 && v <= 26; };
    // Up to five real splits; rest[i] says whether s[i:] can be split at all, so that no dead end is followed.
    const rest = Array(n + 1).fill(false), splits = [];
    rest[n] = true;
    for (let i = n - 1; i >= 0; i--) rest[i] = ok1(i) && rest[i + 1] || i + 1 < n && ok2(i + 1) && rest[i + 2];
    const cut = (i, got) => { if (splits.length > 5 || !rest[i]) return; if (i === n) { splits.push(got); return; } if (ok1(i)) cut(i + 1, [...got, s[i]]); if (i + 1 < n && ok2(i + 1)) cut(i + 2, [...got, s.slice(i, i + 2)]); };
    cut(0, []);
    // The real run; ways[j] counts the splits of the first j digits.
    const ways = [1, ok1(0) ? 1 : 0];
    for (let i = 1; i < n; i++) ways.push((ok1(i) ? ways[i] : 0) + (ok2(i) ? ways[i - 1] : 0));
    const answer = ways[n], show = splits.slice(0, splits.length > 5 ? 4 : 5);
    if (splits.length <= 5 && splits.length !== answer) throw new Error("the count differs from the list of splits");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, known: 0, ...extra });

    push(0, ["Cắt dãy số thành các chữ cái", "Cut the digits into letters"], ["A tới Z được viết là 1 tới 26 rồi <b>dán liền nhau</b>. Hãy đếm xem có bao nhiêu cách cắt dãy này trở lại thành các chữ.", "A to Z were written as 1 to 26 and <b>glued together</b>. Count the ways to cut this string back into letters."]);
    push(0, answer ? [`Ở đây có ${big(answer, 0)} cách`, `Here there ${answer === 1 ? "is" : "are"} ${pl(answer, "way")}`] : ["Ở đây không có cách nào", "Here there is no way"], answer ? [`Mỗi hàng là một cách cắt.${splits.length > 5 ? " Hình chỉ vẽ 4 cách đầu." : ""} Mỗi mảnh phải là một số từ <b>1 tới 26</b>, không có số 0 đứng đầu.`, `Each row is one way to cut.${splits.length > 5 ? " Only the first 4 are drawn." : ""} Every piece must be a number from <b>1 to 26</b>, with no leading zero.`] : ["Mảnh nào cũng phải là số từ <b>1 tới 26</b>, không có số 0 đứng đầu. Dãy này không cắt được như vậy, nên trả về <b>0</b>.", "Every piece must be a number from <b>1 to 26</b>, with no leading zero. This string cannot be cut like that, so return <b>0</b>."], { splits: show, more: answer - show.length });
    const cuts = 2 ** (n - 1);
    push(1, ["Thử mọi cách cắt?", "Try every way to cut?"], n > 1 ? [`Giữa hai chữ số có thể cắt hoặc không: ${n - 1} chỗ, vậy <b>${big(cuts, 0)} cách</b>, chỉ ${big(answer, 0)} cách hợp lệ. Thêm mỗi chữ số là <b>gấp đôi</b>; đề cho tới 100 chữ số.`, `Between two digits we may cut or not: ${pl(n - 1, "spot")}, so <b>${pl(cuts, "way")}</b>, of which ${big(answer, 1)} ${answer === 1 ? "is" : "are"} valid. Each extra digit <b>doubles</b> that, and there may be 100 digits.`] : ["Một chữ số thì không có gì để cắt. Nhưng mỗi chữ số thêm vào làm số cách cắt <b>gấp đôi</b>, mà đề cho tới 100 chữ số.", "A single digit leaves nothing to cut. But each extra digit <b>doubles</b> the ways to cut, and there may be 100 digits."], { gaps: true });
    push(1, ["Số 0 rất dễ làm sai", "Zeros are easy to get wrong"], ["<b>0</b> không phải chữ cái, và <b>06</b> cũng không phải là 6. Số 0 chỉ dùng được khi ngay trước nó là 1 hoặc 2, tức là 10 hoặc 20.", "<b>0</b> is not a letter, and <b>06</b> is not a 6. A zero is only usable right after a 1 or a 2, as 10 or 20."], { zeros: true });

    push(2, ["Hỏi về mảnh cuối cùng", "Ask about the last piece"], ["Mảnh cuối chỉ có thể là <b>một chữ số</b> hoặc <b>hai chữ số</b>. Phần đứng trước nó là bài toán y hệt nhưng ngắn hơn, và ta đã đếm rồi.", "The last piece is either <b>one digit</b> or <b>two digits</b>. What stands before it is the same problem, only shorter, and we have counted it already."], { idea: true, lines: [3, 4, 6, 7] });
    push(2, ["Hai ô đầu tiên", "The first two cells"], [`Chưa có chữ số nào: <b>1 cách</b>, là không cắt gì. Chữ số đầu là ${s[0]}: ${ok1(0) ? `thành chữ ${letter(s[0])}, <b>1 cách</b>` : "không phải chữ nào, <b>0 cách</b>"}.`, `No digits at all: <b>1 way</b>, cut nothing. The first digit is ${s[0]}: ${ok1(0) ? `the letter ${letter(s[0])}, <b>1 way</b>` : "not a letter, <b>0 ways</b>"}.`], { known: 2, j: 1, first: true, lines: [0] });
    for (let i = 1; i < n; i++) {
      const j = i + 1, a = ok1(i), b = ok2(i), two = s.slice(i - 1, i + 1), p1 = ways[i], p2 = ways[i - 1], cur = ways[j], view = { j, i, a, b, two, one: s[i], p1, p2, cur };
      const t1 = a ? [`${s[i]} đứng một mình là <b>${letter(s[i])}</b>, nên cộng số cách của ${i} chữ số trước: <b>+${big(p1, 0)}</b>.`, `${s[i]} alone is <b>${letter(s[i])}</b>, so add the ways for the ${i} digit${i === 1 ? "" : "s"} before: <b>+${big(p1, 1)}</b>.`] : ["<b>0 không đứng một mình được</b>, nên không cộng gì.", "<b>0 cannot stand alone</b>, so nothing is added."];
      const why = Number(two) > 26 ? ["lớn hơn 26", "above 26"] : ["có số 0 đứng đầu", "starting with a zero"];
      const t2 = b ? [`${two} là <b>${letter(two)}</b>, nên cộng số cách của ${i > 1 ? `${i - 1} chữ số trước` : "phần trống phía trước"}: <b>+${big(p2, 0)}</b>.`, `${two} is <b>${letter(two)}</b>, so add the ways for ${i > 1 ? `the ${i - 1} digit${i === 2 ? "" : "s"} before` : "the empty start"}: <b>+${big(p2, 1)}</b>.`] : [`${two} ${why[0]}, <b>không phải chữ nào</b>, nên không cộng gì.`, `${two} is ${why[1]}, <b>not a letter</b>, so nothing is added.`];
      if (i < 4) {
        push(2, [`Chữ số ${s[i]}: đứng một mình?`, `Digit ${s[i]}: on its own?`], t1, { ...view, known: j, show: 1, lines: a ? [1, 2, 3, 4] : [1, 2, 3] });
        push(2, [`Cặp ${two}: ghép hai chữ số?`, `Pair ${two}: two digits together?`], [`${t2[0]} Tổng cho ${j} chữ số đầu: <b>${big(cur, 0)}</b>.`, `${t2[1]} The total for the first ${j} digits: <b>${big(cur, 1)}</b>.`], { ...view, known: j + 1, show: 2, lines: b ? [5, 6, 7, 8] : [5, 6, 8] });
      } else push(2, [`${s[i]} một mình, hoặc cặp ${two}`, `${s[i]} alone, or the pair ${two}`], [`${t1[0]} ${t2[0]}`, `${t1[1]} ${t2[1]}`], { ...view, known: j + 1, show: 2, lines: [1, 2, 3, ...(a ? [4] : []), 5, 6, ...(b ? [7] : []), 8] });
    }
    const end = { known: n + 1, end: true };
    push(3, [`Đáp án: ${big(answer, 0)}`, `Answer: ${big(answer, 1)}`], answer ? [`Ô cuối cùng đếm các cách cắt cả dãy: <b>${big(answer, 0)}</b>.`, `The last cell counts the ways to cut the whole string: <b>${big(answer, 1)}</b>.`] : ["Ô cuối cùng bằng 0: có chỗ mà cả mảnh một chữ số lẫn mảnh hai chữ số đều <b>không dùng được</b>.", "The last cell is 0: somewhere neither a one-digit nor a two-digit piece <b>could be used</b>."], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi chữ số xét hai khả năng: thời gian <b>O(n)</b>. Chỉ cần nhớ hai ô gần nhất, nên bộ nhớ là <b>O(1)</b>, không cần cả hàng.", "Two checks per digit: <b>O(n)</b> time. Only the last two cells are ever needed, so memory is <b>O(1)</b>, not the whole row."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đếm theo <b>mảnh cuối cùng</b>. Công thức giống dãy Fibonacci, nhưng mỗi mũi tên có <b>cổng kiểm tra</b> riêng.", "Count by <b>the last piece</b>. The formula is like Fibonacci, but each arrow has its own <b>gate</b> to pass."], end);
    return { s, n, ways, answer, steps };
  },

  draw(st, g, { s, n, ways }) {
    const { W } = g, side = W >= 640, cols = n + 1, pitch = Math.min(side ? 96 : 62, (W - 2) / Math.max(cols, 4)), c = Math.min(side ? 54 : 44, pitch - 7), letter = (p) => String.fromCharCode(64 + Number(p)), table = st.known > 0, shift = table || st.idea ? 0 : -.5, X = (k) => W / 2 + (k + shift - (cols - 1) / 2) * pitch, y1 = 34 + c / 2, y2 = y1 + c + (side ? 84 : 70), size = Math.min(23, c * .5);
    // Digit i stands in column i + 1; column 0 is the empty start.
    if (!st.idea) for (let i = 0; i < n; i++) {
      const now = st.i === i, pair = st.show === 2 && st.i - 1 === i, z = st.zeros && s[i] === "0", fine = z && i && "12".includes(s[i - 1]);
      g.box("d" + i, X(i + 1), y1, c, c, { t: s[i], size, bold: true, c: z ? fine ? "g2" : "red" : now ? "g0" : pair ? "g1" : st.first && !i ? "g0" : "line", fill: now || pair || z || st.first && !i ? "tint" : "pane", on: now || pair || z || st.first && !i });
      if (z) g.text("z" + i, X(i + 1), y1 + c / 2 + 16, fine ? [`${s[i - 1]}0 = ${letter(s[i - 1] + "0")}`, `${s[i - 1]}0 = ${letter(s[i - 1] + "0")}`] : ["kẹt", "stuck"], { size: 14, bold: true, c: fine ? "g2" : "red" });
      if (st.gaps && i) { const x = (X(i) + X(i + 1)) / 2; g.line("gap" + i, x, y1 - c / 2 - 8, x, y1 + c / 2 + 8, { c: "red", dash: true, w: 3, layer: 2 }); }
    }
    if (st.gaps && n > 1) g.text("gt", W / 2, y1 + c / 2 + 36, [`${n - 1} chỗ có thể cắt: ${(2 ** (n - 1)).toLocaleString("vi")} cách`, `${n - 1} possible cut${n === 2 ? "" : "s"}: ${(2 ** (n - 1)).toLocaleString("en")} ways`], { size: 17, bold: true, c: "red" });
    if (st.zeros) [["10", "J"], ["20", "T"], ["0", "✗"], ["06", "✗"], ["30", "✗"]].forEach(([p, v], q) => { const bad = v === "✗", w = side ? 92 : 62; g.box("zz" + q, W / 2 + (q - 2) * (w + 6), y1 + c / 2 + 72, w, 38, { t: `${p} ${v}`, size: 18, c: bad ? "red" : "g2", fill: "tint", on: true, dash: bad }); });
    if (st.splits) {
      const unit = pitch, rh = side ? 40 : 38, y0 = y1 + c / 2 + 32;
      st.splits.forEach((row, r) => {
        let x = X(1) - unit / 2;
        row.forEach((p, q) => { const w = unit * p.length; g.box(`p${r}_${q}`, x + w / 2, y0 + r * rh, w - 4, 31, { t: `${p} ${letter(p)}`, size: Math.min(17, unit * .42), c: p.length > 1 ? "g1" : "g0", fill: "tint" }); x += w; });
      });
      if (st.more > 0) g.text("more", W / 2, y0 + st.splits.length * rh - 2, [`… và ${st.more.toLocaleString("vi")} cách nữa`, `… and ${st.more.toLocaleString("en")} more`], { size: 15 });
      if (!st.splits.length) g.box("none", W / 2, y0 + 30, 170, 42, { t: ["0 cách", "0 ways"], size: 20, c: "red", fill: "tint", on: true });
    }
    if (st.idea) {
      // The two shapes of the last piece.
      const u = side ? 56 : 42, L = W / 2 - 3 * u;
      [[1, "g0", ["một chữ số: 1 tới 9", "one digit: 1 to 9"]], [2, "g1", ["hai chữ số: 10 tới 26", "two digits: 10 to 26"]]].forEach(([k, col, words], r) => {
        const y = 48 + r * (side ? 122 : 112), w0 = u * (6 - k);
        g.box("ib" + r, L + w0 / 2, y, w0 - 6, 44, { t: ["đã đếm rồi", "already counted"], size: 16, c: "g2", fill: "tint" });
        g.box("ip" + r, L + w0 + u * k / 2, y, u * k - 6, 44, { t: k > 1 ? "? ?" : "?", size: 20, c: col, fill: "tint", on: true });
        g.text("iw" + r, L + 6 * u, y + 38, words, { a: "end", size: 15, bold: true, c: col });
      });
    }
    if (table) {
      g.text("wt", X(0), y1, side ? ["(chưa có gì)", "(nothing yet)"] : ["trống", "empty"], { size: 14 });
      for (let j = 0; j <= n; j++) {
        const got = j < st.known, now = j === st.j, open = now && !got;
        g.box("w" + j, X(j), y2, c, c, { t: got ? ways[j].toLocaleString("en") : open ? "?" : "", size: Math.min(size, c * 1.5 / String(ways[j]).length), bold: got, c: now || st.end && j === n ? "red" : got ? "g2" : "line", fill: got ? "tint" : "none", on: now || st.end && j === n, dash: !got });
        if (j) g.line("v" + j, X(j), y1 + c / 2 + 3, X(j), y2 - c / 2 - 3, { c: "line", w: 1, dash: true, dim: true });
      }
      g.text("wl", W / 2, y2 + c / 2 + (st.i === undefined ? 24 : 46), ["mỗi ô: số cách cắt phần tính tới đó", "each cell: ways to cut the string up to there"], { size: 14 });
      if (st.i !== undefined) {
        const j = st.j, gate = (key, from, bend, good, col, label, dx) => {
          const mx = (X(from) + X(j)) / 2, my = y2 - c / 2 - 4 - bend;
          g.line(key, X(from), y2 - c / 2 - 3, X(j) + dx, y2 - c / 2 - 4, { bend, arrow: true, c: good ? col : "red", w: good ? 4 : 2, dash: !good, layer: 2 });
          g.box(key + "b", mx, my, 34, 24, { t: good ? label : "✗", size: 15, r: 12, c: good ? col : "red", fill: "solid", layer: 2 });
        };
        gate("one", j - 1, 13, st.a, "g0", letter(st.one), 0);
        if (st.show === 2) gate("two", j - 2, side ? 48 : 42, st.b, "g1", letter(st.two), 6);
        g.text("t1", X(j - 1), y2 + c / 2 + 17, "prev1", { size: 14, bold: true, c: "g0" });
        g.text("t2", X(j - 2), y2 + c / 2 + 17, "prev2", { size: 14, bold: true, c: "g1" });
      }
      const yf = y2 + c / 2 + 84;
      if (st.i !== undefined) {
        const f = (x) => x.toLocaleString("en"), bw = Math.min(150, (W - 40) / 2.6), half = bw / 2 + 12;
        g.box("f1", W / 2 - half - 24, yf, bw, 36, { t: `${st.one}: ${st.a ? "+" + f(st.p1) : "✗ +0"}`, size: 17, c: st.a ? "g0" : "red", fill: "tint" });
        g.box("f2", W / 2 + half - 24, yf, bw, 36, { t: st.show === 2 ? `${st.two}: ${st.b ? "+" + f(st.p2) : "✗ +0"}` : `${st.two}: ?`, size: 17, c: st.show < 2 ? "line" : st.b ? "g1" : "red", fill: st.show === 2 ? "tint" : "pane", dash: st.show < 2 });
        g.text("fs", W / 2 + half + bw / 2 - 14, yf, `= ${st.show === 2 ? f(st.cur) : "?"}`, { a: "start", size: 19, bold: true, c: "red" });
      }
      g.text("ff", 0, yf + 14, "");
    }
  },
};
