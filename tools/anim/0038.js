const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 38, Count and Say. The digits of a term are read group by group, each group is written down as its size and its digit, and the new line moves up to be read in turn. Viewers play, pause, step or scrub, switch language, change speed and try random values of n. It works as a run-length encoding visualizer.",
  samples: {
    main: { name: ["n = 6", "n = 6"], input: [6] },
    more: { name: ["n = 9", "n = 9"], input: [9] },
    one: { name: ["n = 1", "n = 1"], input: [1] },
  },
  random: () => [2 + Math.floor(Math.random() * 9)],
  code: [
    "s = '1'",
    "for _ in range(n - 1):",
    "    parts, i = [], 0",
    "    while i < len(s):",
    "        j = i",
    "        while j < len(s) and s[j] == s[i]:",
    "            j += 1",
    "        parts.append(str(j - i) + s[i])",
    "        i = j",
    "    s = ''.join(parts)",
    "return s",
  ],

  record([n]) {
    const terms = ["1"], steps = [], big = (x, k) => x.toLocaleString(k ? "en" : "vi"), WORD = [["", "một", "hai", "ba"], ["", "one", "two", "three"]];
    const runsOf = (s) => { const out = []; for (let i = 0; i < s.length;) { let j = i; while (j < s.length && s[j] === s[i]) j++; out.push([i, j]); i = j; } return out; };
    for (let k = 1; k < n; k++) terms.push(runsOf(terms.at(-1)).map(([i, j]) => `${j - i}${terms.at(-1)[i]}`).join(""));
    const answer = terms.at(-1);
    let check = "1";
    for (let k = 1; k < n; k++) check = check.replace(/(.)\1*/g, (m) => m.length + m[0]);
    if (check !== answer) throw new Error("differs from the regex version");
    const say = (s, [i, j]) => [`${WORD[0][j - i]} số ${s[i]}`, `${WORD[1][j - i]} ${s[i]}${j - i > 1 ? "s" : ""}`];
    // A view: `top` is the line being read (its number and digits), `read` how many of its runs are done, `bottom` the line being written.
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, list: terms.slice(0, Math.min(3, n)), ...extra });
    const line = (k, read, now, extra = {}) => { const s = k < 6 && !terms[k] ? "" : terms[k], runs = runsOf(s); return { k, top: s, runs, bottom: runs.map(([i, j]) => `${j - i}${s[i]}`).join(""), read, now, ...extra }; };

    push(0, ["Đọc to dòng trước để có dòng sau", "Read a line aloud to get the next"], ["Dòng đầu là <b>1</b>. Mỗi dòng sau có được bằng cách <b>đọc to dòng trước</b>: có mấy số giống nhau đứng liền, và đó là số gì.", "The first line is <b>1</b>. Each next line comes from <b>reading the previous one aloud</b>: how many equal digits stand together, and which digit."], { list: ["1"], k: 0, top: "1", runs: [[0, 1]], bottom: "11", read: 0 });
    push(0, ["Thử đọc 21", "Try reading 21"], ["Trong 21 có <b>một số 2</b>, rồi <b>một số 1</b>. Viết ra: 1 2, 1 1, tức là <b>1211</b>.", "In 21 there is <b>one 2</b>, then <b>one 1</b>. Written down: 1 2, 1 1, which is <b>1211</b>."], { list: ["1", "11", "21"], k: 2, top: "21", runs: [[0, 1], [1, 2]], bottom: "1211", read: 2 });
    push(0, [`Cần dòng thứ ${n}`, `We need line ${n}`], [`Cho n = ${n}, trả về <b>dòng thứ ${n}</b> dưới dạng chuỗi.${n === 1 ? " Đó chính là dòng đầu tiên." : ""}`, `Given n = ${n}, return <b>line ${n}</b> as a string.${n === 1 ? " That is simply the first line." : ""}`], { list: terms.slice(0, Math.min(n, 2)), ask: n });

    push(1, ["Bẫy 1: đếm cả dòng", "Trap 1: counting the whole line"], ["Đọc 1211 thành \"ba số 1, một số 2\" là <b>sai</b>: ra 3112. Số 1 đứng ở <b>hai nhóm khác nhau</b>, không được gộp.", "Reading 1211 as \"three 1s, one 2\" is <b>wrong</b>: it gives 3112. The 1s stand in <b>two separate groups</b> and must not be merged."], { list: ["1", "11", "21", "1211"], k: 3, top: "1211", runs: [[0, 1], [1, 2], [2, 4]], bottom: "3112", read: 9, wrong: true });
    push(1, ["Bẫy 2: nối chuỗi từng chút một", "Trap 2: gluing strings bit by bit"], ["Dòng 30 dài 4.462 chữ số, gồm 2.231 mẩu. Cứ thêm một mẩu lại <b>chép lại cả chuỗi</b> thì phải chép gần 5 triệu ký tự. Hãy gom các mẩu rồi nối một lần.", "Line 30 has 4,462 digits in 2,231 pieces. If each new piece <b>copies the whole string</b>, that is almost 5 million characters. Collect the pieces and join once."], { list: ["1", "11", "21", "1211"], k: 3, top: "1211", runs: [[0, 1], [1, 2], [2, 4]], bottom: "111221", read: 3 });

    push(2, ["Tách thành các nhóm liền nhau", "Split into groups side by side"], ["Đi từ trái sang: chừng nào số tiếp theo <b>còn giống</b> thì còn trong nhóm. Đổi số thì sang nhóm mới. Mỗi nhóm viết thành <b>số lượng, rồi chữ số</b>.", "Go left to right: while the next digit is <b>the same</b>, it belongs to the group. A new digit starts a new group. Write each group as <b>size, then digit</b>."], { list: ["1"], k: 0, top: "1", runs: [[0, 1]], bottom: "11", read: 0, lines: [0] });
    for (let k = 0; k < n - 1; k++) {
      const v = line(k, 0), s = v.top, list = terms.slice(0, k + 1);
      if (s.length > 20) { push(2, ["Tua nhanh", "Fast forward"], [`Vẫn cách đọc đó, lặp lại tới dòng ${n}. Dòng cuối dài <b>${big(answer.length, 0)}</b> chữ số.`, `The same reading goes on until line ${n}. The last line has <b>${big(answer.length, 1)}</b> digits.`], { list: terms, long: true, lines: [1, 3, 5, 7, 9] }); break; }
      if (k >= 5) { push(2, [`Đọc dòng ${k + 1} được dòng ${k + 2}`, `Line ${k + 1} gives line ${k + 2}`], [`${v.runs.length} nhóm, mỗi nhóm thành hai chữ số, nên dòng ${k + 2} dài <b>${v.bottom.length}</b>.`, `${v.runs.length} groups, two digits for each, so line ${k + 2} has <b>${v.bottom.length}</b> digits.`], { ...v, read: v.runs.length, list, lines: [1, 3, 5, 6, 7, 8, 9] }); continue; }
      v.runs.forEach(([i, j], r) => {
        const m = j - i, first = !r && k ? [`Dòng ${k + 1} vừa viết xong giờ là dòng để đọc. `, `Line ${k + 1}, just written, is now the one to read. `] : ["", ""], stop = j === s.length ? ["rồi hết dòng", "then the line ends"] : [`rồi gặp số khác là ${s[j]}`, `then a different digit, ${s[j]}`], w = say(s, [i, j]);
        push(2, [`Dòng ${k + 1}: ${w[0]}`, `Line ${k + 1}: ${w[1]}`], [`${first[0]}Nhóm này có ${m} số ${s[i]}, ${stop[0]}. Viết <b>${m}${s[i]}</b>.`, `${first[1]}This group holds ${m} digit${m > 1 ? "s" : ""} ${s[i]}, ${stop[1]}. Write <b>${m}${s[i]}</b>.`], { ...v, read: r + 1, now: r, list, lines: r ? [3, 4, 5, 6, 7, 8] : [1, 2, 3, 4, 5, 6, 7, 8] });
      });
    }
    push(2, n > 1 ? [`Đã viết xong dòng ${n}`, `Line ${n} is written`] : ["Không cần đọc lần nào", "Nothing to read"], n > 1 ? [`Sau ${n - 1} lần đọc, ta dừng lại. Dòng ${n} có <b>${big(answer.length, 0)}</b> chữ số.`, `After ${n - 1} reading${n === 2 ? "" : "s"} we stop. Line ${n} has <b>${big(answer.length, 1)}</b> digit${answer.length === 1 ? "" : "s"}.`] : ["n = 1 nên vòng lặp chạy 0 lần. Dòng đầu tiên là câu trả lời.", "With n = 1 the loop runs zero times. The first line is the answer."], { list: terms, end: true, lines: [9, 10] });
    const shown = answer.length > 24 ? answer.slice(0, 20) + "…" : answer, total = terms.reduce((a, t) => a + t.length, 0);
    push(3, ["Đáp án", "Answer"], [`Dòng thứ ${n} là <b>${shown}</b>.`, `Line ${n} is <b>${shown}</b>.`], { list: terms, end: true, lines: [10] });
    push(3, ["Chi phí", "Cost"], [`Phải viết ra mọi dòng, không có đường tắt: ở đây tổng cộng ${big(total, 0)} chữ số. Các dòng dài ra khoảng <b>30%</b> mỗi lần, nên dòng cuối chiếm phần lớn.`, `Every line has to be written: ${big(total, 1)} digit${total === 1 ? "" : "s"} in total here. Lines grow by about <b>30%</b> each time, so the last ones make up most of the work.`], { list: terms, end: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đây là <b>nén theo độ dài nhóm</b> (run-length encoding): hai con trỏ, i ở đầu nhóm, j chạy tới hết nhóm, rồi i nhảy tới j.", "This is <b>run-length encoding</b>: two pointers, i at the start of a group, j runs to its end, then i jumps to j."], { list: terms, end: true });
    return { n, answer, steps };
  },

  draw(st, g, { n, answer }) {
    const { W } = g, side = W >= 640, lw = side ? Math.min(380, W * .36) : W, left = side ? lw + 30 : 0, room = W - left, mid = left + room / 2, cap = 20;
    const yA = 46, yB = 196, line = (s, y, key, paint) => {
      const p = Math.min(46, (room - 6) / Math.max(s.length, 1)), x = (i) => mid + (i - (s.length - 1) / 2) * p;
      [...s].forEach((d, i) => { const o = paint(i); if (o) g.box(key + i, x(i), y, p - 4 > 14 ? p - 4 : p - 1, Math.min(42, Math.max(30, p)), { t: d, size: Math.min(22, Math.max(14, p * .55)), bold: true, r: 5, ...o }); });
      return { x, p };
    };
    if (st.top) {
      const s = st.top, A = line(s, yA, `t${st.k}_`, (i) => { const r = st.runs.findIndex(([a, b]) => i >= a && i < b), now = r === st.now, done = r < st.read; return { c: now ? "red" : "g0", fill: now || done ? "tint" : "pane", on: now, edge: 2 }; });
      g.text("ta", mid, 10, [`Đọc dòng ${st.k + 1}`, `Read line ${st.k + 1}`], { c: "ink", bold: true, size: 15 });
      const B = line(st.bottom, yB, `t${st.k + 1}_`, (i) => i >> 1 < st.read ? { c: st.wrong ? "red" : i >> 1 === st.now ? "red" : i % 2 ? "g0" : "g1", ink: st.wrong ? "red" : i % 2 ? "g0" : "g1", fill: "tint", on: i >> 1 === st.now, edge: 2, from: st.wrong ? undefined : [A.x((st.runs[i >> 1][0] + st.runs[i >> 1][1] - 1) / 2), yA] } : null);
      g.text("tb", mid, yB + 38, st.wrong ? ["sai: phải là 111221", "wrong: it should be 111221"] : st.read ? [`Viết dòng ${st.k + 2}: số lượng, chữ số`, `Write line ${st.k + 2}: size, digit`] : ["", ""], { c: st.wrong ? "red" : "ink", bold: true, size: 15 });
      if (!st.wrong) st.runs.forEach(([a, b], r) => {
        if (r >= Math.max(1, st.read)) return;
        const now = r === st.now, c = now ? "red" : "g0", y = yA + 32, x1 = A.x(a) - A.p / 2 + 3, x2 = A.x(b - 1) + A.p / 2 - 3, m = (x1 + x2) / 2;
        g.line("br" + r, x1, y, x2, y, { c, w: now ? 4 : 3 });
        if (r < st.read) g.line("dn" + r, m, y + (now ? 36 : 5), (B.x(2 * r) + B.x(2 * r + 1)) / 2, yB - 26, { c, arrow: true, w: now ? 3 : 1.5, dim: !now && st.now !== undefined });
        if (now) {
          const words = g.t([["", "một", "hai", "ba"][b - a] + " số " + s[a], ["", "one", "two", "three"][b - a] + " " + s[a] + (b - a > 1 ? "s" : "")]), half = words.length * 4.5 + 10;
          g.box("say", Math.max(left + half, Math.min(W - half, m)), y + 22, half * 2, 28, { t: `“${words}”`, size: 16, bold: true, c: "red", r: 14, layer: 2 });
        }
      });
      else [[0, "g1"], [2, "g1"]].forEach(([a, c], q) => { const x = q ? A.x(2.5) : A.x(0), w = q ? A.p * 2 - 6 : A.p - 6; g.line("wr" + q, x - w / 2, yA + 32, x + w / 2, yA + 32, { c, w: 4 }); g.text("wt" + q, x, yA + 48, q ? ["nhóm khác", "another group"] : ["một nhóm", "one group"], { c, bold: true, size: 14 }); });
    } else if (st.end || st.long) {
      const s = answer.length > cap ? answer.slice(0, cap - 1) + "…" : answer;
      g.text("ta", mid, 80, [`Dòng ${n}`, `Line ${n}`], { c: "ink", bold: true, size: 16 });
      line(s, 122, answer.length > cap ? "z" : `t${n - 1}_`, () => ({ c: "g2", fill: "tint", on: true }));
      if (answer.length > cap) g.text("tb", mid, 162, [`và ${(answer.length - cap + 1).toLocaleString("vi")} chữ số nữa`, `and ${(answer.length - cap + 1).toLocaleString("en")} more digits`], { size: 15 });
    } else if (st.ask) g.box("ask", mid, 118, Math.min(260, room - 20), 54, { t: [`dòng ${n} = ?`, `line ${n} = ?`], size: 22, c: "red", dash: true, bold: true });
    // The lines written so far.
    const rows = 6, rh = 27, y0 = side ? 20 : yB + 74, from = Math.max(0, st.list.length - rows);
    g.text("lh", side ? 8 : 4, y0 - 10, ["Các dòng đã có", "Lines so far"], { a: "start", c: "ink", bold: true, size: 14 });
    st.list.slice(from).forEach((s, q) => {
      const k = from + q, y = y0 + 14 + q * rh, now = k === st.k, last = st.end && k === n - 1, c = now ? "g0" : last ? "g2" : "line";
      g.box("lb" + k, lw / 2, y, lw - 4, rh - 3, { c, on: now || last, layer: 0, r: 5 });
      g.text("ln" + k, 14, y, k + 1, { a: "start", size: 14 });
      g.text("ls" + k, 48, y, s.length > 24 ? s.slice(0, 22) + "…" : s, { a: "start", size: 16, c: "ink", bold: now || last });
    });
    g.text("end", 0, side ? yB + 40 : y0 + rows * rh, "");
  },
};
