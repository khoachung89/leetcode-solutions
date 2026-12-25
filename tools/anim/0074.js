const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 74, Search a 2D Matrix. The rows of the matrix unroll into one sorted strip, and a binary search halves that strip while every probe is translated back to its row and column with a division and a remainder. Viewers play, pause, step or scrub, switch language, change speed and try random matrices.",
  samples: {
    main: { name: ["Tìm thấy", "Found"], input: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 3] },
    no: { name: ["Không có", "Not there"], input: [[[1, 3, 5, 7], [10, 11, 16, 20], [23, 30, 34, 60]], 13] },
    tall: { name: ["Bốn hàng", "Four rows"], input: [[[2, 5, 8], [9, 14, 20], [21, 30, 33], [40, 41, 50]], 41] },
  },
  random() {
    const [m, n] = [[3, 4], [4, 3], [2, 5], [3, 3], [2, 6]][Math.floor(Math.random() * 5)], all = [];
    for (let k = 0, v = Math.floor(Math.random() * 5); k < m * n; k++, v += 1 + Math.floor(Math.random() * 8)) all.push(v);
    const target = Math.random() < .5 ? all[Math.floor(Math.random() * all.length)] : Math.floor(Math.random() * (all.at(-1) + 3));
    return [Array.from({ length: m }, (_, i) => all.slice(i * n, i * n + n)), target];
  },
  code: [
    "lo, hi = 0, m * n - 1",
    "while lo <= hi:",
    "    mid = (lo + hi) // 2",
    ["    value = matrix[mid // n][mid % n]  # đổi ra hàng, cột", "    value = matrix[mid // n][mid % n]  # row, column"],
    "    if value == target:",
    "        return True",
    "    if value < target:",
    ["        lo = mid + 1  # bỏ nửa trái", "        lo = mid + 1  # drop the left part"],
    "    else:",
    ["        hi = mid - 1  # bỏ nửa phải", "        hi = mid - 1  # drop the right part"],
    "return False",
  ],

  record([matrix, target]) {
    const m = matrix.length, n = matrix[0].length, all = matrix.flat(), total = m * n, steps = [], s = (x) => x === 1 ? "" : "s", show = (v) => String(v).replace("-", "−"), T = show(target);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const worst = (x) => Math.floor(Math.log2(x)) + 1;

    push(0, [`Số ${T} có trong ma trận không?`, `Is ${T} in the matrix?`], [`Ma trận có ${m} hàng, ${n} cột. Hãy trả lời có hay không, và phải tìm <b>nhanh hơn nhiều</b> so với xem từng ô.`, `The matrix has ${m} row${s(m)} and ${n} column${s(n)}. Answer yes or no, and do it <b>much faster</b> than reading every cell.`]);
    push(0, ["Hai điều đã biết trước", "Two promises"], ["Mỗi hàng <b>tăng dần</b>. Và số đầu của hàng dưới luôn <b>lớn hơn số cuối</b> của hàng trên.", "Each row is <b>increasing</b>. And the first number of a row is always <b>larger than the last</b> number of the row above."], { order: true });

    push(1, ["Xem lần lượt từng ô?", "Read every cell?"], [`Ở đây chỉ ${total} ô nên không sao. Nhưng ma trận 100 × 100 có <b>10.000</b> ô, và ta bỏ phí việc các số <b>đã xếp sẵn</b>.`, `Here that is only ${total} cell${s(total)}, which is fine. But a 100 × 100 matrix has <b>10,000</b>, and we waste the fact that the numbers are <b>already sorted</b>.`], { scan: true });
    push(1, ["Tìm nhị phân riêng từng hàng?", "Binary search each row?"], [`Khá hơn, nhưng vẫn phải <b>đụng tới mọi hàng</b>. Với 100 × 100: 100 hàng × 7 lần xem = <b>700</b>. Còn có thể giảm xuống 14.`, `Better, but it still <b>visits every row</b>. For 100 × 100: 100 rows × 7 looks = <b>700</b>. It can go down to 14.`], { rows: true });

    push(2, ["Trải ma trận thành một dải", "Unroll the matrix into one strip"], ["Đặt các hàng nối đuôi nhau, ta được <b>một dãy tăng dần</b> duy nhất, nhờ điều đã biết thứ hai. Dãy đó thì tìm nhị phân được.", "Put the rows end to end and, thanks to the second promise, we get <b>one sorted list</b>. A sorted list can be binary searched."], { strip: true, unroll: true });
    const k0 = Math.min(total - 1, Math.floor(total / 2) + 1), r0 = Math.floor(k0 / n), c0 = k0 % n;
    push(2, ["Không cần trải thật", "No need to really unroll it"], [`Vị trí ${k0} trên dải nằm ở hàng ${k0} // ${n} = <b>${r0}</b>, cột ${k0} % ${n} = <b>${c0}</b>. Mỗi hàng dài ${n}, nên chia cho ${n} ra số hàng đã đi qua, phần dư là cột.`, `Position ${k0} of the strip is row ${k0} // ${n} = <b>${r0}</b>, column ${k0} % ${n} = <b>${c0}</b>. Each row has ${n}, so dividing by ${n} counts the full rows passed and the remainder is the column.`], { strip: true, demo: k0, lines: [3] });
    let lo = 0, hi = total - 1, found = -1, looks = 0;
    push(2, ["Bắt đầu với cả dải", "Start with the whole strip"], [`lo và hi giữ hai đầu của phần <b>còn có thể chứa ${T}</b>. Lúc đầu là toàn bộ ${total} ô.`, `lo and hi hold the two ends of the part that <b>may still contain ${T}</b>. At first that is all ${total} cell${s(total)}.`], { strip: true, lo, hi, lines: [0] });
    while (lo <= hi) {
      const mid = lo + hi >> 1, i = Math.floor(mid / n), j = mid % n, v = matrix[i][j], calc = [{ c: "red", t: [`mid = (${lo} + ${hi}) // 2 = <strong>${mid}</strong>`, `mid = (${lo} + ${hi}) // 2 = <strong>${mid}</strong>`] }, { c: "g3", t: [`hàng ${mid} // ${n} = <strong>${i}</strong>`, `row ${mid} // ${n} = <strong>${i}</strong>`] }, { c: "g3", t: [`cột ${mid} % ${n} = <strong>${j}</strong>`, `column ${mid} % ${n} = <strong>${j}</strong>`] }];
      looks++;
      push(2, [`Xem ô giữa: ${show(v)}`, `Look at the middle: ${show(v)}`], v === target ? [`Vị trí ${mid} là hàng ${i}, cột ${j}. Ở đó đúng là <b>${T}</b>.`, `Position ${mid} is row ${i}, column ${j}. It holds exactly <b>${T}</b>.`] : [`Vị trí ${mid} là hàng ${i}, cột ${j}, chứa <b>${show(v)}</b>. So với ${T}: ${v < target ? "nhỏ hơn" : "lớn hơn"}.`, `Position ${mid} is row ${i}, column ${j}, which holds <b>${show(v)}</b>. That is ${v < target ? "smaller" : "larger"} than ${T}.`], { strip: true, lo, hi, mid, hit: v === target, calc, lines: v === target ? [1, 2, 3, 4, 5] : [1, 2, 3, 4] });
      if (v === target) { found = mid; break; }
      const gone = v < target ? mid - lo + 1 : hi - mid + 1;
      if (v < target) lo = mid + 1; else hi = mid - 1;
      push(2, v < target ? ["Bỏ phần bên trái", "Drop the left part"] : ["Bỏ phần bên phải", "Drop the right part"], [`${show(v)} ${v < target ? "đã nhỏ hơn" : "đã lớn hơn"} ${T}, nên mọi số ${v < target ? "đứng trước" : "đứng sau"} nó cũng vậy. Một lần xem loại được <b>${gone}</b> ô, còn <b>${hi - lo + 1}</b>.`, `${show(v)} is ${v < target ? "smaller" : "larger"} than ${T}, and so is everything ${v < target ? "before" : "after"} it. One look rules out <b>${gone}</b> cell${s(gone)}, <b>${hi - lo + 1}</b> remain${hi - lo === 0 ? "s" : ""}.`], { strip: true, lo, hi, calc, lines: v < target ? [6, 7] : [8, 9] });
    }
    const answer = found >= 0, end = { strip: true, lo, hi, end: true, hit: answer, mid: answer ? found : undefined };
    if (answer !== all.includes(target)) throw new Error("binary search differs from a full scan");
    if (!answer) push(2, ["lo vượt qua hi: hết chỗ tìm", "lo passed hi: nowhere left"], [lo === 0 ? `${T} nhỏ hơn mọi số trong ma trận, nên không thể có mặt.` : lo === total ? `${T} lớn hơn mọi số trong ma trận, nên không thể có mặt.` : `${T} phải nằm giữa ${show(all[hi])} và ${show(all[lo])}, nhưng ở đó không có ô nào.`, lo === 0 ? `${T} is smaller than every number here, so it cannot be in the matrix.` : lo === total ? `${T} is larger than every number here, so it cannot be in the matrix.` : `${T} would have to sit between ${show(all[hi])} and ${show(all[lo])}, but there is no cell there.`], { ...end, lines: [1, 10] });
    push(3, answer ? ["Đáp án: có", "Answer: yes"] : ["Đáp án: không", "Answer: no"], [`Chỉ xem <b>${looks}</b> trong ${total} ô.${answer ? ` ${T} ở hàng ${Math.floor(found / n)}, cột ${found % n}.` : ""}`, `We looked at only <b>${looks}</b> of ${total} cell${s(total)}.${answer ? ` ${T} is in row ${Math.floor(found / n)}, column ${found % n}.` : ""}`], { ...end, lines: answer ? [5] : [10] });
    push(3, ["Chi phí", "Cost"], [`Mỗi lần xem, phần còn lại giảm ít nhất một nửa: thời gian <b>O(log(m·n))</b>, bộ nhớ O(1). Ma trận 100 × 100 cần nhiều nhất <b>${worst(10000)}</b> lần.`, `Each look at least halves what is left: <b>O(log(m·n))</b> time, O(1) memory. A 100 × 100 matrix needs at most <b>${worst(10000)}</b> looks.`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Dữ liệu 2 chiều nhiều khi chỉ là dãy 1 chiều gấp lại. Đổi qua lại bằng <b>chia lấy thương</b> và <b>chia lấy dư</b>.", "Two-dimensional data is often a folded list. Go back and forth with a <b>division</b> and a <b>remainder</b>."], end);
    return { matrix, all, target, m, n, answer, steps };
  },

  draw(st, g, { matrix, all, target, m, n }) {
    const { W } = g, phone = W < 500, show = (v) => String(v).replace("-", "−"), total = m * n;
    const c = Math.min(phone ? 40 : 62, (W - 130) / n, (phone ? 172 : 236) / m), x0 = (W - c * n) / 2, y0 = 30, X = (j) => x0 + (j + .5) * c, Y = (i) => y0 + (i + .5) * c;
    const pad = phone ? 22 : 40, p = Math.min(68, (W - pad * 2) / total), sx0 = (W - p * total) / 2, sy = y0 + m * c + (phone ? 68 : 66), S = (k) => sx0 + (k + .5) * p, sh = Math.max(28, Math.min(46, p));
    const live = (k) => st.lo === undefined || st.end && st.hit ? st.mid === undefined || k === st.mid || !st.end : k >= st.lo && k <= st.hi, mark = st.mid ?? st.demo;
    const look = (k) => {
      const on = k === mark, ok = on && st.hit;
      return { c: ok ? "g2" : on ? "red" : st.lo !== undefined && live(k) ? "g0" : st.unroll ? ["g0", "g1", "g3", "g4"][Math.floor(k / n) % 4] : "line", fill: on || st.lo !== undefined && live(k) || st.unroll ? "tint" : "pane", on, bold: on, dim: st.lo !== undefined && !live(k) };
    };
    // What we are looking for, left of the matrix.
    g.text("tt", Math.max(34, x0 - (phone ? 48 : 90)), y0 + 8, ["cần tìm", "target"], { size: 14, bold: true, c: "ink" });
    g.box("tv", Math.max(34, x0 - (phone ? 48 : 90)), y0 + 40, phone ? 46 : 60, 38, { t: show(target), size: Math.min(20, 80 / String(target).length), c: "g2", fill: "tint", on: true, bold: true });
    for (let j = 0; j < n; j++) g.text("cx" + j, X(j), 14, String(j), { size: 14, c: mark !== undefined && mark % n === j ? "g3" : "soft", bold: mark !== undefined && mark % n === j });
    for (let i = 0; i < m; i++) { const on = mark !== undefined && Math.floor(mark / n) === i; g.text("rx" + i, x0 + n * c + 14, Y(i), on ? [`hàng ${i}`, `row ${i}`] : String(i), { size: 14, a: "start", c: on ? "g3" : "soft", bold: on }); }
    all.forEach((v, k) => g.box("c" + k, X(k % n), Y(Math.floor(k / n)), c - 5, c - 5, { t: show(v), size: Math.min(c * .42, c * 1.5 / show(v).length), ...look(k), ...(st.scan ? { c: "red", fill: "tint" } : {}) }));
    if (st.order || st.rows) for (let i = 0; i < m; i++) g.line("ra" + i, X(0), Y(i) + c / 2 - 6, X(n - 1), Y(i) + c / 2 - 6, { arrow: true, c: st.rows ? "red" : "g0", w: 3, layer: 2 });
    if (st.order) for (let i = 0; i + 1 < m; i++) g.line("rd" + i, X(n - 1) + c * .2, Y(i) + c * .4, X(0) - c * .2, Y(i + 1) - c * .36, { arrow: true, c: "g1", w: 2, dash: true, layer: 2 });
    if (st.order) { g.text("on1", W / 2, sy - 22, ["→ trong hàng: tăng dần", "→ inside a row: increasing"], { c: "g0", bold: true, size: 15 }); g.text("on2", W / 2, sy + 4, ["⇢ sang hàng dưới: vẫn tăng", "⇢ on to the next row: still increasing"], { c: "g1", bold: true, size: 15 }); }
    if (st.scan || st.rows) {
      const bars = [[["từng ô", "each cell"], 10000, "red"], [["từng hàng", "each row"], 700, "g1"]].slice(0, st.scan ? 1 : 2), full = phone ? 170 : 460, bx = W / 2 - (phone ? 80 : 210);
      g.text("bt", W / 2, sy - 32, ["số lần xem với ma trận 100 × 100", "looks for a 100 × 100 matrix"], { size: 14, c: "ink", bold: true });
      bars.forEach(([name, v, col], k) => { const y = sy + k * 34, w = Math.max(6, full * v / 10000); g.text("bn" + k, bx - 10, y, name, { a: "end", size: 15, c: col, bold: true }); g.box("bb" + k, bx + w / 2, y, w, 22, { c: col, fill: "solid", r: 3 }); g.text("bv" + k, bx + w + 8, y, [v.toLocaleString("vi"), v.toLocaleString("en")], { a: "start", size: 15, c: "ink", bold: true }); });
    }
    if (st.strip) {
      all.forEach((v, k) => {
        g.box("s" + k, S(k), sy, p - 3, sh, { t: show(v), size: Math.min(20, p * .56, p * 1.55 / show(v).length), r: 4, from: [X(k % n), Y(Math.floor(k / n))], ...look(k) });
        const near = k === st.lo || k === st.hi || k === mark || st.lo === undefined;
        g.text("si" + k, S(k), sy + sh / 2 + 11, String(k), { size: 13, c: k === mark ? "red" : near ? "ink" : "soft", bold: k === mark });
      });
      const ty = sy + sh / 2 + 34;
      if (mark !== undefined) { g.line("ml", S(mark), sy - sh / 2 - 3, S(mark), sy - sh / 2 - 12, { c: st.hit ? "g2" : "red" }); g.text("mt", S(mark), sy - sh / 2 - 23, st.demo !== undefined ? ["ô này", "this one"] : "mid", { c: st.hit ? "g2" : "red", bold: true, size: 15 }); }
      if (st.lo !== undefined) {
        const same = st.lo === st.hi;
        g.text("lo", S(st.lo) - (same ? 11 : 0), ty, "lo", { c: "g0", bold: true, size: 16 });
        g.text("hi", S(st.hi) + (same ? 11 : 0), ty, "hi", { c: "g0", bold: true, size: 16 });
      } else for (let i = 0; i < m; i++) { const a = S(i * n) - p / 2 + 4, b = S(i * n + n - 1) + p / 2 - 4; g.line("br" + i, a, ty - 11, b, ty - 11, { c: ["g0", "g1", "g3", "g4"][i % 4], w: 3 }); g.text("bl" + i, (a + b) / 2, ty + 4, [`hàng ${i}`, `row ${i}`], { size: 14, c: ["g0", "g1", "g3", "g4"][i % 4], bold: true }); }
    }
    g.text("floor", 0, sy + sh / 2 + 38, "");
  },
};
