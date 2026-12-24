const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1354, Construct Target Array With Multiple Sums. The largest number was written last, so the moves are undone one after another, many at once with a remainder. Viewers play, pause, step or scrub, switch language, change speed and try random targets. It reads like a number table and Euclid's algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 9, 17]] },
    no: { name: ["Không tạo được", "Impossible"], input: [[4, 9, 14]] },
    big: { name: ["Số rất lớn", "A huge number"], input: [[2, 900000001]] },
  },
  random() { const n = 3, a = Array(n).fill(1), k = 2 + Math.floor(Math.random() * 3); for (let i = 0; i < k; i++) a[Math.floor(Math.random() * n)] = a.reduce((x, y) => x + y, 0); if (Math.random() < 0.4) a[Math.floor(Math.random() * n)] += 1 + Math.floor(Math.random() * 3); return [a]; },
  code: [
    "if n == 1: return target[0] == 1",
    ["heap = target, số lớn nhất ở đầu;  total = sum(target)", "heap = target, largest first;  total = sum(target)"],
    "while True:",
    "    x = heap.pop();  rest = total - x",
    "    if x == 1 or rest == 1: return True",
    "    if x <= rest: return False",
    "    prev = x % rest",
    "    if prev == 0: return False",
    "    heap.push(prev);  total = rest + prev",
  ],

  record([target]) {
    const n = target.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), S = (a) => a.reduce((x, y) => x + y, 0);
    const vi = (x) => (x < 10000 ? String(x) : String(x).replace(/\B(?=(\d{3})+$)/g, "\u00a0")), en = (x) => (x < 10000 ? String(x) : String(x).replace(/\B(?=(\d{3})+$)/g, ","));
    const rows = [target.slice()], ops = []; let ans, why; for (;;) { const a = rows.at(-1), x = Math.max(...a), i = a.indexOf(x), rest = S(a) - x; if (n === 1) { ans = x === 1; why = "one"; break; } if (x === 1) { ans = true; why = "ones"; break; } if (rest === 1) { ans = true; why = "pair"; ops.push({ i, x, rest }); break; } if (x <= rest) { ans = false; why = "small"; ops.push({ i, x, rest }); break; } const prev = x % rest; ops.push({ i, x, rest, prev, k: Math.floor(x / rest) }); if (!prev) { ans = false; why = "zero"; break; } const b = a.slice(); b[i] = prev; rows.push(b); }
    if (S(target) <= 70 && n <= 5) { const seen = new Set(), go = (a) => { const k = a.join(); if (seen.has(k)) return false; seen.add(k); if (a.every((x, i) => x === target[i])) return true; const s = S(a); return a.some((_, i) => s <= target[i] && go(a.map((y, j) => (j === i ? s : y)))); }; const b = go(Array(n).fill(1)); if (b !== ans) throw new Error(`playing forwards gives ${b}, not ${ans}`); }

    push(0, ["Tạo mảng từ toàn số 1", "Build it from all ones"], ["Bắt đầu với <b>toàn số 1</b>. Mỗi bước, chọn một ô và ghi vào đó <b>tổng của cả mảng</b>. Có ra được mảng này không?", "Start with <b>all ones</b>. Each move picks one cell and writes <b>the sum of the whole array</b> there. Can this array be reached?"], { upto: 0 });
    push(1, ["Thử đi xuôi?", "Play it forwards?"], n === 1 ? ["Chỉ có một ô thì tổng <b>luôn là 1</b>, đi mãi cũng không đổi.", "With a single cell the sum is <b>always 1</b>, so nothing ever changes."] : [`Bước nào cũng có <b>${n > 6 ? "rất nhiều" : n} lựa chọn</b>${n > 6 ? "" : `, nên 20 bước đã có <b>${n}²⁰ nhánh</b>`}. Số cần đạt lại có thể lên tới một tỉ.`, `Every move has <b>${n > 6 ? "many" : n} choices</b>${n > 6 ? "" : `, so 20 moves already make <b>${n}²⁰ branches</b>`}. And the target can be as large as a billion.`], { upto: 0, ones: n <= 6 });
    if (n === 1) push(2, ["Chỉ một ô", "One cell"], ["Nhìn thẳng vào nó: phải <b>bằng 1</b> mới được.", "Just look at it: it must <b>be 1</b>."], { upto: 0, lines: [0] });
    else { push(2, ["Đi ngược chỉ có một đường", "Backwards there is one way"], ["Số vừa ghi bằng tổng cả mảng cũ, nên nó <b>lớn hơn mọi số khác</b>. Vậy <b>số lớn nhất</b> chính là số được ghi sau cùng.", "The number just written is the whole old sum, so it is <b>larger than all the others</b>. So <b>the largest number</b> was written last."], { upto: 0, op: 0, lines: [1, 2, 3] });
      const m = ops.length > 7 ? 5 : ops.length; for (let q = 0; q < m; q++) { const { x, rest, prev, k } = ops[q], V = vi(x), N = en(x); if (prev) push(2, [`${V} trước đó là gì?`, `What was ${N} before?`], k === 1 ? [`Các số còn lại cộng lại được ${vi(rest)}. Số cũ là phần chênh: <b>${vi(prev)}</b>.`, `The other numbers add up to ${en(rest)}. The old number is the difference: <b>${en(prev)}</b>.`] : [`Các số còn lại cộng lại được ${vi(rest)}, trừ được <b>${vi(k)} lần liền</b>. Lấy <b>phần dư</b> là lùi hết ngần ấy bước một lúc.`, `The others add up to ${en(rest)}, which can be taken off <b>${en(k)} times in a row</b>. The <b>remainder</b> undoes all those moves at once.`], { upto: q + 1, op: q, bar: true, calc: [{ t: k === 1 ? [`${V} − ${vi(rest)} = ${vi(prev)}`, `${N} − ${en(rest)} = ${en(prev)}`] : [`${V} mod ${vi(rest)} = ${vi(prev)}`, `${N} mod ${en(rest)} = ${en(prev)}`], c: "g1" }], lines: [3, 6, 8] });
        else if (why === "small") push(2, [`${V} không đủ lớn`, `${N} is not large enough`], [`Các số còn lại cộng được ${vi(rest)}, không nhỏ hơn ${V}. Số cũ sẽ là ${x === rest ? "0" : `−${vi(rest - x)}`}: <b>không thể</b>.`, `The others add up to ${en(rest)}, not less than ${N}. The old number would be ${x === rest ? "0" : `−${en(rest - x)}`}: <b>impossible</b>.`], { upto: q, op: q, bad: true, lines: [3, 5] });
        else if (why === "zero") push(2, ["Chia hết thì kẹt", "No remainder, no way"], [`${V} chia hết cho ${vi(rest)}. Lùi mãi thì số cũ thành <b>0</b>, mà mọi số phải từ 1 trở lên.`, `${N} divides evenly by ${en(rest)}. Going back leaves <b>0</b>, but every number must be at least 1.`], { upto: q, op: q, bad: true, lines: [6, 7] });
        else push(2, ["Số còn lại là 1", "The other number is 1"], [`Còn 1 và ${V}. Trừ dần <b>từng 1 một</b> thì chắc chắn về 1, khỏi cần tính.`, `Only 1 and ${N} are left. Taking off <b>1 at a time</b> surely ends at 1, with no work needed.`], { upto: q, op: q, lines: [3, 4] }); }
      if (m < ops.length) push(2, ["Cứ thế lùi tiếp", "Keep going back"], [`Thêm <b>${ops.length - m} lượt</b> y như vậy là xong.`, `<b>${ops.length - m} more rounds</b> just like that finish it.`], { upto: rows.length - 1, lines: [2, 3, 6, 8] }); }
    const E = { upto: rows.length - 1, ...(ans ? { ok: true } : { bad: true, op: why === "one" ? undefined : ops.length - 1 }) };
    push(3, [ans ? "Kết quả: được" : "Kết quả: không", ans ? "Result: yes" : "Result: no"], ans ? [why === "pair" ? "Về được <b>toàn số 1</b>, nên đi xuôi lại là ra mảng cần tìm." : why === "one" ? "Mảng đã <b>là số 1</b> rồi." : "Đã về <b>toàn số 1</b>. Đọc từ dưới lên là cách tạo ra mảng này.", why === "pair" ? "It goes back to <b>all ones</b>, so playing forwards builds the target." : why === "one" ? "The array <b>is already 1</b>." : "We are back at <b>all ones</b>. Read from the bottom up to build the array."] : ["Đường lùi <b>chỉ có một</b> và nó bị kẹt, nên không có cách nào khác.", "There is <b>only one way back</b> and it is stuck, so nothing else can work."], { ...E, lines: n === 1 ? [0] : ans ? [4] : [why === "zero" ? 7 : 5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần lấy phần dư, số lớn nhất <b>giảm ít nhất một nửa</b>. Một tỉ cũng chỉ cần khoảng 30 lần cho mỗi số.", "Each remainder <b>at least halves</b> the largest number. Even a billion needs only about 30 rounds per number."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đi xuôi rẽ quá nhiều nhánh? Thử <b>đi ngược từ đích</b>. Trừ đi trừ lại một số thì thay bằng <b>phần dư</b>.", "Too many branches going forwards? Try <b>going back from the target</b>. Repeated subtraction becomes a <b>remainder</b>."], E);
    return { answer: ans, steps, rows, ops, n, vi, en, S };
  },

  draw(st, g, { rows, ops, n, vi, en, S }) {
    const { W } = g, side = W > 640, N = Math.min(n, 6), L = Math.max(...rows[0].map((x) => vi(x).length)), w = Math.min(Math.max(side ? 76 : 62, L * 9 + 22), (W - 74) / N), H = 40, first = Math.max(0, st.upto - 3), x0 = W / 2 - (N * w + 74) / 2, X = (k) => x0 + (k + 0.5) * w, F = (x) => [vi(x), en(x)];
    const shown = Math.min(4, rows.length), bar = st.bar && ops[st.op];
    for (let r = first; r <= st.upto; r++) { const y = 20 + (r - first) * H, a = rows[r], one = a.every((x) => x === 1); for (let k = 0; k < N; k++) { const mx = st.op === r && ops[r]?.i === k, nw = r > 0 && ops[r - 1]?.i === k && st.op === r - 1; g.box(`c${r}_${k}`, X(k), y, w - 8, 31, { t: F(a[k]), size: 17, bold: true, c: mx ? (st.bad ? "red" : "g1") : one || nw ? "g2" : r < st.upto ? "soft" : "g0", fill: mx || nw || one || r === st.upto ? "tint" : "pane", on: mx || nw, r: 4 }); }
      if (L < 9) g.text("s" + r, x0 + N * w + 6, y, [`tổng ${vi(S(a))}`, `sum ${en(S(a))}`], { size: 14, a: "start" }); }
    if (st.ones) { for (let k = 0; k < N; k++) g.box("o" + k, X(k), 20 + 2 * H, w - 8, 31, { t: "1", size: 17, bold: true, c: "g3", fill: "tint", r: 4 }); g.line("oa", X((N - 1) / 2), 20 + 2 * H - 20, X((N - 1) / 2), 42, { arrow: true, dash: true, c: "g3", w: 2 }); g.text("oq", X((N - 1) / 2) + 16, 20 + H, "?", { size: 18, bold: true, c: "g3" }); }
    const by = 20 + shown * H + 24; if (bar) { const { x, rest, prev, k } = bar, bw = Math.min(W - 16, 460), bx = (W - bw) / 2, many = k > 6, q = many ? 3 : k, pw = Math.max(26, many ? 34 : (prev / x) * bw), gap = many ? 40 : 0, cw = (bw - pw - gap) / q; for (let i = 0; i < q; i++) { const xx = bx + i * cw + (many && i === 2 ? gap : 0); g.box("b" + i, xx + cw / 2, by, cw - 3, 30, { t: cw > 24 ? F(rest) : "", size: 15, c: "g0", fill: "tint", r: 3 }); } if (many) g.text("dots", bx + 2 * cw + gap / 2, by, "…", { size: 20, bold: true }); g.box("bp", bx + bw - pw / 2, by, pw - 3, 30, { t: F(prev), size: 15, bold: true, c: "g2", fill: "tint", on: true, r: 3 }); g.text("bt", W / 2, by + 29, [`${vi(x)} = ${vi(k)} × ${vi(rest)} + ${vi(prev)}`, `${en(x)} = ${en(k)} × ${en(rest)} + ${en(prev)}`], { size: 15 }); }
    g.text("floor", 0, by + 42, "");
  },
};
