const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 220, Contains Duplicate III. The number line is cut into buckets, the last few values sit in their buckets, and each new value only looks into its own bucket and the two beside it. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a sliding window and bucket visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 13, 8, 0, 5, 10], 3, 2] },
    no: { name: ["Không có cặp nào", "No such pair"], input: [[1, 5, 9, 1, 5, 9], 2, 3] },
    minus: { name: ["Có số âm", "Negative values"], input: [[-4, 3, -8, -1, -2], 2, 3] },
  },
  random() {
    const R = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), t = R(1, 3);
    return [Array.from({ length: R(5, 7) }, () => R(0, (t + 1) * 6 - 1)), R(2, 3), t];
  },
  code: [
    "width = valueDiff + 1",
    "buckets = {}",
    "for i, x in enumerate(nums):",
    "    b = x // width",
    "    if b in buckets: return True",
    "    if b - 1 in buckets and x - buckets[b-1] <= valueDiff:",
    "        return True",
    "    if b + 1 in buckets and buckets[b+1] - x <= valueDiff:",
    "        return True",
    "    buckets[b] = x",
    "    if i >= indexDiff:",
    "        del buckets[nums[i - indexDiff] // width]",
    "return False",
  ],

  record([A, K, T]) {
    const n = A.length, w = T + 1, id = (x) => Math.floor(x / w), steps = [], M = (x) => x < 0 ? "−" + -x : String(x), L = (b) => T ? `${M(b * w)}..${M(b * w + T)}` : M(b * w);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, in: [], ...extra });
    let pair = null, pairs = 0;
    for (let i = 0; i < n; i++) for (let j = Math.max(0, i - K); j < i && !pair; j++) { pairs++; if (Math.abs(A[i] - A[j]) <= T) pair = [j, i]; }
    const near = (() => { let b = null; for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) if (Math.abs(A[i] - A[j]) <= T && !b) b = [j, i]; return b; })();
    const minus = (a, b) => `${M(Math.max(a, b))} − ${Math.min(a, b) < 0 ? `(${M(Math.min(a, b))})` : M(Math.min(a, b))} = ${Math.abs(a - b)}`;
    const Kn = [`${K} vị trí`, `${K} position${K === 1 ? "" : "s"}`];

    push(0, ["Có hai số vừa gần chỗ, vừa gần giá trị?", "Two numbers close in place and in value?"], [`Tìm hai vị trí cách nhau <b>không quá ${Kn[0]}</b>, mà hai giá trị chênh nhau <b>không quá ${T}</b>.`, `Find two positions <b>at most ${Kn[1]}</b> apart whose values differ by <b>at most ${T}</b>.`]);
    push(0, pair ? ["Ở đây có một cặp", "Here there is such a pair"] : ["Ở đây không có cặp nào", "Here there is no such pair"], pair ? [`Vị trí ${pair[0]} và ${pair[1]}: cách nhau ${pair[1] - pair[0]} chỗ, và ${minus(A[pair[0]], A[pair[1]])}. Cả hai điều kiện đều đạt: <b>đúng</b>.`, `Positions ${pair[0]} and ${pair[1]} are ${pair[1] - pair[0]} apart, and ${minus(A[pair[0]], A[pair[1]])}. Both conditions hold: <b>true</b>.`] : near ? [`Vị trí ${near[0]} và ${near[1]} chỉ chênh ${Math.abs(A[near[0]] - A[near[1]])}, nhưng cách nhau tới ${near[1] - near[0]} chỗ: <b>quá xa</b>. Đáp án là <b>sai</b>.`, `Positions ${near[0]} and ${near[1]} differ by only ${Math.abs(A[near[0]] - A[near[1]])}, but they are ${near[1] - near[0]} apart: <b>too far</b>. The answer is <b>false</b>.`] : ["Không có hai giá trị nào đủ gần nhau, nên đáp án là <b>sai</b>.", "No two values are close enough, so the answer is <b>false</b>."], { arcs: pair ? [pair] : near ? [near] : [], good: !!pair });
    const last = n - 1, back = Array.from({ length: Math.min(K, last) }, (_, q) => [last - 1 - q, last]);
    push(1, ["Cách dễ nghĩ: so với từng số phía trước", "The obvious way: compare with each one before"], [`Mỗi số phải so với tối đa ${K} số đứng ngay trước. Ở đây tốn ${pairs} lần so. Với 100.000 số và cửa sổ thật rộng, có thể tới <b>5 tỷ</b> lần.`, `Each number meets up to ${K} number${K === 1 ? "" : "s"} just before it. Here that takes ${pairs} comparison${pairs === 1 ? "" : "s"}. With 100,000 numbers and a very wide window it can reach <b>5 billion</b>.`], { arcs: back });
    push(1, ["Bảng băm thường chưa đủ", "A plain hash set is not enough"], [`Bảng băm chỉ trả lời “có <b>đúng</b> số này không?”. Để tìm số gần x phải hỏi ${2 * T + 1} giá trị, từ x − ${T} tới x + ${T}. Mà valueDiff có thể tới <b>1 tỷ</b>.`, `A hash set only answers “is <b>exactly</b> this number here?”. To find one near x we would ask for ${2 * T + 1} value${T ? "s" : ""}, x − ${T} to x + ${T}. And valueDiff can be <b>a billion</b>.`]);

    push(2, [`Cắt trục số thành ngăn rộng ${w}`, `Cut the number line into buckets of ${w}`], [`Mỗi ngăn chứa ${w} giá trị liên tiếp (valueDiff + 1). Vậy hai số <b>cùng một ngăn</b> luôn chênh nhau không quá ${T}.`, `Each bucket covers ${w} consecutive value${w === 1 ? "" : "s"} (valueDiff + 1). So two numbers in the <b>same bucket</b> always differ by at most ${T}.`], { show: true, lines: [0, 1] });
    const mid = id(A[0]);
    push(2, ["Chỉ cần nhìn ba ngăn", "Only three buckets matter"], [`Số gần x nằm trong ngăn của x, hoặc ngăn <b>sát bên trái, bên phải</b>. Các ngăn xa hơn cách x ít nhất ${w}, nên khỏi xét.`, `A number near x is in x's own bucket or in the one <b>just left or right</b>. Buckets further away are at least ${w} from x, so skip them.`], { show: true, look: mid, lines: [3, 4, 5, 7] });

    const box = new Map();
    let ok = false;
    const inside = () => [...box].map(([b, i]) => [i, b]);
    for (let i = 0; i < n && !ok; i++) {
      const x = A[i], b = id(x), X = M(x);
      const hit = [b, b - 1, b + 1].find((q) => box.has(q) && Math.abs(A[box.get(q)] - x) <= T);
      const seen = [b - 1, b, b + 1].filter((q) => box.has(q)), base = { show: true, i, look: b, in: inside(), lines: [2, 3, 4, 5, 7] };
      if (hit !== undefined) {
        ok = true;
        const j = box.get(hit);
        push(2, hit === b ? [`${X}: ngăn ${M(b)} đã có ${M(A[j])}`, `${X}: bucket ${M(b)} already holds ${M(A[j])}`] : [`${X}: ngăn ${M(hit)} bên cạnh có ${M(A[j])}`, `${X}: next door, bucket ${M(hit)} holds ${M(A[j])}`], [`${hit === b ? "Cùng ngăn thì chắc chắn đủ gần" : "Ngăn bên cạnh thì phải kiểm tra"}: ${minus(x, A[j])}, không quá ${T}. Tìm được rồi: <b>đúng</b>.`, `${hit === b ? "The same bucket means close enough" : "A neighbour must be checked"}: ${minus(x, A[j])}, not more than ${T}. Found it: <b>true</b>.`], { ...base, win: [j, i], lines: hit === b ? [2, 3, 4] : hit < b ? [2, 3, 5, 6] : [2, 3, 7, 8] });
        break;
      }
      push(2, [`${X} thuộc ngăn ${M(b)}`, `${X} belongs to bucket ${M(b)}`], seen.length ? [`Ngăn ${M(b)} trống. Ngăn bên cạnh có ${seen.map((q) => `${M(A[box.get(q)])} (${minus(x, A[box.get(q)])})`).join(" và ")}, chênh <b>quá ${T}</b>. Chưa được.`, `Bucket ${M(b)} is empty. Next door ${seen.length > 1 ? "are" : "is"} ${seen.map((q) => `${M(A[box.get(q)])} (${minus(x, A[box.get(q)])})`).join(" and ")}: <b>more than ${T}</b>. Not yet.`] : [`Ngăn ${M(b)} (giá trị ${L(b)}) và hai ngăn bên cạnh đều <b>trống</b>. Không có số nào đủ gần.`, `Bucket ${M(b)} (values ${L(b)}) and both neighbours are <b>empty</b>. Nothing is close enough.`], base);
      box.set(b, i);
      if (i >= K) {
        const j = i - K;
        push(2, [`Cất ${X}, bỏ ${M(A[j])} ra`, `Put ${X} in, take ${M(A[j])} out`], i + 1 < n ? [`${M(A[j])} ở vị trí ${j}, cách số tiếp theo ${K + 1} chỗ: <b>quá xa</b>. Bỏ nó đi để trong ngăn chỉ còn ${K} số gần nhất.`, `${M(A[j])} is at position ${j}, ${K + 1} places from the next number: <b>too far</b>. Remove it so that only the latest ${K} stay in the buckets.`] : [`Vị trí ${j} đã ra khỏi cửa sổ. Cũng không còn số nào phía sau để xét.`, `Position ${j} has left the window. There are no more numbers to check either.`], { show: true, i, in: inside(), gone: j, lines: [9, 10, 11] });
        box.delete(id(A[j]));
      } else push(2, [`Cất ${X} vào ngăn ${M(b)}`, `Put ${X} into bucket ${M(b)}`], ["Mỗi ngăn chỉ giữ <b>nhiều nhất một số</b>: nếu có số thứ hai rơi vào cùng ngăn thì ta đã xong rồi.", "A bucket never holds <b>more than one number</b>: a second one in the same bucket would have ended the search."], { show: true, i, in: inside(), lines: [9, 10] });
    }
    if (!ok) push(2, ["Hết dãy mà không có cặp nào", "The end, and no pair found"], ["Mọi số đều đã được xét với các số gần nó. Trả về <b>sai</b>.", "Every number has been checked against those near it. Return <b>false</b>."], { show: true, in: inside(), lines: [12] });
    if (ok !== !!pair) throw new Error("buckets and the double loop disagree");
    const end = steps.at(-1), look = { show: true, in: end.in, win: end.win, i: ok ? end.i : undefined, look: ok ? end.look : undefined };
    push(3, ok ? ["Kết quả: đúng", "Result: true"] : ["Kết quả: sai", "Result: false"], ok ? [`${M(A[end.win[0]])} và ${M(A[end.win[1]])} chênh nhau ${Math.abs(A[end.win[0]] - A[end.win[1]])} và cách nhau ${end.win[1] - end.win[0]} chỗ. Dừng ngay khi thấy.`, `${M(A[end.win[0]])} and ${M(A[end.win[1]])} differ by ${Math.abs(A[end.win[0]] - A[end.win[1]])} and are ${end.win[1] - end.win[0]} apart. We stop as soon as we see them.`] : ["Không có cặp nào vừa gần chỗ vừa gần giá trị.", "No pair is close both in place and in value."], { ...look, lines: ok ? end.lines : [12] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số chỉ xem ba ngăn, cất một lần, bỏ một lần: thời gian <b>O(n)</b>. Bộ nhớ <b>O(min(n, indexDiff))</b>.", "Each number looks at three buckets, goes in once and out once: <b>O(n)</b> time. Memory is <b>O(min(n, indexDiff))</b>."], look);
    push(3, ["Điều nên nhớ", "What to remember"], ["Muốn tìm số <b>gần bằng</b> bằng bảng băm? Chia giá trị thành ngăn đúng bằng khoảng cho phép, rồi chỉ xem ngăn của mình và hai ngăn kề.", "Want a hash table to find <b>nearly equal</b> values? Cut the values into buckets as wide as the allowed gap, then check your own bucket and its two neighbours."], look);
    return { A, K, T, n, w, answer: ok, steps, M, L, id };
  },

  draw(st, g, { A, K, T, n, w, M, L, id }) {
    const { W } = g, side = W >= 700, c = Math.min(side ? 58 : 46, (W - 4) / n), x0 = (W - c * n) / 2, X = (i) => x0 + (i + .5) * c, y = 66, f = Math.min(20, c * .42);
    (st.arcs || []).forEach(([a, b], q) => g.line("arc" + q, X(b), y - c / 2 - 1, X(a), y - c / 2 - 1, { bend: -Math.min(26, (b - a) * 11), c: st.good === undefined ? "g1" : st.good ? "g2" : "red", w: 3, arrow: st.good === undefined }));
    const lo = st.i === undefined ? null : Math.max(0, st.i - K), pairOf = st.arcs?.length === 1 && st.good !== undefined ? st.arcs[0] : st.win;
    A.forEach((v, i) => {
      const cur = i === st.i, wide = lo !== null && i >= lo && i < st.i, win = pairOf?.includes(i), gone = st.gone === i;
      const color = win ? st.good === false ? "red" : "g2" : cur ? "red" : gone ? "soft" : wide ? "g0" : "line";
      g.box("a" + i, X(i), y, c - 6, c - 6, { t: M(v), size: f, c: color, fill: win || cur || wide && !gone ? "tint" : "pane", on: win || cur || wide && !gone, dash: gone, pop: cur && !win, dim: lo !== null && i < lo && .45 });
      g.text("i" + i, X(i), y + c / 2 + 9, String(i), { size: 14, c: cur ? "red" : "soft" });
    });
    const yl = y + c / 2 + 24;
    if (st.i > 0 && lo < st.i) {
      g.line("win", X(lo) - c / 2 + 4, yl, X(st.i) - c / 2 - 4, yl, { c: "g0", w: 3 });
      const words = K === 1 ? ["cửa sổ: 1 số trước", "window: 1 before"] : [`cửa sổ: tối đa ${K} số trước`, `window: up to ${K} before`], half = 92;
      g.text("wint", Math.max(half, Math.min(W - half, (X(lo) + X(st.i - 1)) / 2)), yl + 14, words, { size: 14, c: "g0", bold: true });
    } else g.text("idx", W / 2, yl + 14, ["số dưới ô: vị trí", "under each cell: its position"], { size: 14 });

    const ids = A.map(id), b0 = Math.min(...ids), m = Math.max(...ids) - b0 + 1, bw = Math.min(side ? 130 : 110, (W - 4) / m), bx0 = (W - bw * m) / 2, BX = (b) => bx0 + (b - b0 + .5) * bw, yh = yl + 48, yb = yh + 68, bh = 50, v = Math.min(36, bw - 12);
    g.text("floor", 0, yb + 80, "");
    if (!st.show) return;
    for (let b = b0; b < b0 + m; b++) {
      const own = st.look === b, side_ = st.look === b - 1 || st.look === b + 1, held = st.in.find(([, q]) => q === b);
      g.box("b" + b, BX(b), yb, bw - 6, bh, { r: 4, c: own ? "red" : side_ ? "g1" : "line", fill: "none", on: own || side_, dash: side_ && !own, edge: 2, layer: 0 });
      g.text("bn" + b, BX(b), yb - bh / 2 - 14, side ? [`ngăn ${M(b)}`, `bucket ${M(b)}`] : M(b), { size: 16, bold: true, c: own ? "red" : side_ ? "g1" : "ink" });
      g.text("br" + b, BX(b), yb + bh / 2 + 13, L(b), { size: 14 });
      if (st.look !== undefined && st.i !== undefined && (own || side_)) {
        const gap = held ? Math.abs(A[held[0]] - A[st.i]) : null;
        g.text("bg" + b, BX(b), yb + bh / 2 + 32, gap === null ? ["trống", "empty"] : gap <= T ? [`cách ${gap} ✓`, `gap ${gap} ✓`] : [`cách ${gap} ✗`, `gap ${gap} ✗`], { size: 14, bold: true, c: gap === null ? "soft" : gap <= T ? "g2" : "red" });
      }
    }
    for (const [i, b] of st.in) g.box("v" + i, BX(b), yb, v, v, { t: M(A[i]), size: v * .5, r: v / 2, c: st.gone === i ? "red" : st.win?.includes(i) ? "g2" : "g0", fill: st.gone === i ? "none" : "tint", on: true, dash: st.gone === i, dim: st.gone === i && .7, from: [X(i), y] });
    if (st.look !== undefined && st.i !== undefined) g.box("v" + st.i, BX(st.look), yh, v, v, { t: M(A[st.i]), size: v * .5, r: v / 2, c: st.win ? "g2" : "red", fill: "tint", on: true, from: [X(st.i), y] });
    g.text("cap", W / 2, yb + bh / 2 + 55, side ? ["dưới mỗi ngăn là khoảng giá trị nó nhận", "below each bucket: the values it takes"] : ["trên: tên ngăn, dưới: khoảng giá trị", "above: bucket id, below: its values"], { size: 14 });
  },
};
