const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 566, Reshape the Matrix. Every element gets one running number, and division with remainder turns it into the old place and the new one. Viewers play, pause, step or scrub, switch language, change speed and try random matrices. It reads like a matrix index visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2], [3, 4], [5, 6]], 2, 3] },
    line: { name: ["Trải thành một hàng", "Into a single row"], input: [[[1, 2], [3, 4]], 1, 4] },
    bad: { name: ["Không vừa", "It does not fit"], input: [[[1, 2], [3, 4]], 2, 4] },
  },
  random() {
    const f = (n) => 1 + Math.floor(Math.random() * n), m = f(3), n = f(4), k = m * n, fits = [1, 2, 3, 4, 5, 6].filter((r) => k % r === 0 && k / r <= 6), r = fits[f(fits.length) - 1];
    return [Array.from({ length: m }, () => Array.from({ length: n }, () => f(19) - 5)), r, Math.random() < .15 ? k / r + 1 : k / r];
  },
  code: [
    "m, n = len(mat), len(mat[0])",
    "if m * n != r * c: return mat",
    "result = [[0] * c for _ in range(r)]",
    "for k in range(m * n):",
    "    result[k // c][k % c] = mat[k // n][k % n]",
    "return result",
  ],

  record([mat, r, c]) {
    const m = mat.length, n = mat[0].length, flat = mat.flat(), fit = m * n === r * c, plain = fit ? Array.from({ length: r }, (_, i) => flat.slice(i * c, i * c + c)) : mat, steps = [], show = (v) => String(v).replace("-", "−"), total = m * n;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });

    push(0, [`Xếp lại bảng ${m} × ${n} thành ${r} × ${c}`, `Reshape ${m} × ${n} into ${r} × ${c}`], ["Đọc bảng cũ <b>từng hàng, trái sang phải</b>, rồi viết vào bảng mới theo đúng thứ tự đó. Nếu không vừa, trả về bảng cũ.", "Read the old table <b>row by row, left to right</b>, and write into the new one in that order. If it does not fit, return the old table."], { upto: 0 });
    push(0, fit ? ["Kết quả mong muốn", "What we want"] : ["Ở đây không vừa", "Here it does not fit"], fit ? ["Thứ tự các số không đổi, chỉ có <b>chỗ xuống hàng</b> khác đi.", "The order stays the same; only <b>where rows break</b> changes."] : [`${total} số không lấp đầy đúng ${r * c} ô. Trả về bảng cũ.`, `${total} numbers cannot exactly fill ${r * c} cells. Return the old table.`], { upto: fit ? total : 0, bad: !fit });
    push(1, ["Trải ra mảng một chiều rồi cắt lại?", "Flatten it, then cut it again?"], ["Đúng, nhưng cần <b>thêm một mảng phụ</b>. Có thể đi thẳng từ bảng cũ sang bảng mới.", "Right, but it needs <b>an extra array</b>. We can go straight from old to new."], { upto: 0 });
    push(1, ["Đánh số thứ tự k cho mỗi phần tử", "Give every element a running number k"], [`Số thứ k nằm ở hàng <b>k chia cho số cột</b>, cột là <b>phần dư</b>. Bảng cũ dùng ${n} cột, bảng mới dùng ${c} cột.`, `Element k sits in row <b>k divided by the columns</b>, and the column is <b>the remainder</b>. The old table has ${n} column${n === 1 ? "" : "s"}, the new one ${c}.`], { upto: 0, numbers: true });

    push(2, [`${m} × ${n} = ${total}, ${r} × ${c} = ${r * c}`, `${m} × ${n} = ${total}, ${r} × ${c} = ${r * c}`], fit ? ["Bằng nhau: <b>xếp lại được</b>.", "Equal: <b>it can be reshaped</b>."] : ["Khác nhau: <b>không thể</b>. Trả về bảng cũ.", "Different: <b>impossible</b>. Return the old table."], { upto: 0, bad: !fit, lines: [0, 1] });
    const out = fit ? Array.from({ length: r }, () => Array(c).fill(0)) : mat;
    if (fit) {
      push(2, ["Tạo bảng mới còn trống", "Make an empty new table"], [`${r} hàng, ${c} cột.`, `${r} row${r === 1 ? "" : "s"}, ${c} column${c === 1 ? "" : "s"}.`], { upto: 0, numbers: true, lines: [2] });
      for (let k = 0; k < total; k++) {
        const a = Math.floor(k / n), b = k % n, x = Math.floor(k / c), y = k % c;
        out[x][y] = mat[a][b];
        push(2, [`k = ${k}: số ${show(mat[a][b])}`, `k = ${k}: the number ${show(mat[a][b])}`], [`Cũ: ${k} chia ${n} được ${a} dư ${b}. Mới: ${k} chia ${c} được <b>${x}</b> dư <b>${y}</b>.`, `Old: ${k} by ${n} is ${a} remainder ${b}. New: ${k} by ${c} is <b>${x}</b> remainder <b>${y}</b>.`], { k, upto: k + 1, numbers: true, lines: [3, 4] });
      }
    }
    if (JSON.stringify(out) !== JSON.stringify(plain)) throw new Error("recorded run differs from flatten and cut");

    const end = { upto: fit ? total : 0, bad: !fit };
    push(3, ["Xong", "Done"], fit ? ["Trả về <b>bảng mới</b>.", "Return <b>the new table</b>."] : ["Trả về <b>bảng cũ</b>.", "Return <b>the old table</b>."], { ...end, lines: [fit ? 5 : 1] });
    push(3, ["Chi phí", "Cost"], ["Mỗi phần tử một lần: thời gian <b>O(m · n)</b>. Ngoài kết quả ra, bộ nhớ <b>O(1)</b>.", "Each element once: <b>O(m · n)</b> time. Beyond the result, <b>O(1)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bảng cũng là <b>một hàng dài bị xuống dòng</b>. Chia lấy thương và dư cho <b>số cột</b> để đổi qua lại. Bài 74 cũng dùng mẹo này.", "A table is just <b>one long wrapped row</b>. Quotient and remainder by <b>the number of columns</b> convert both ways. 74 uses this too."], end);
    return { mat, r, c, fit, answer: out, steps };
  },

  draw(st, g, { mat, r, c, fit }) {
    const { W } = g, m = mat.length, n = mat[0].length, side = W >= 620, show = (v) => String(v).replace("-", "−");
    const p = side ? Math.min(58, (W - 100) / (n + c), 300 / Math.max(m, r, 4)) : Math.min(50, (W - 20) / Math.max(n, c, 4)), s = p - 5, gap = side ? 90 : 0, full = n * p + gap + c * p, top = 48;
    const ax = side ? W / 2 - full / 2 + p / 2 : W / 2 - (n - 1) * p / 2, bx = side ? ax + n * p + gap : W / 2 - (c - 1) * p / 2, by = side ? top : top + m * p + 44;
    const A = (k) => [ax + (k % n) * p, top + Math.floor(k / n) * p], B = (k) => [bx + (k % c) * p, by + Math.floor(k / c) * p];
    g.text("la", ax + (n - 1) * p / 2, 12, ["bảng cũ", "old"], { size: 15, c: "g0" });
    g.text("lb", bx + (c - 1) * p / 2, side ? 12 : by - p / 2 - 12, ["bảng mới", "new"], { size: 15, c: fit ? "g2" : "red" });
    mat.flat().forEach((v, k) => {
      const [x, y] = A(k), now = st.k === k, t = show(v), size = Math.min(22, s * .46, (s - 6) / t.length * 1.7);
      g.box("a" + k, x, y, s, s, { t, size, c: "g0", fill: now ? "tint" : "pane", on: now, dim: st.part === 2 && st.k > k && .45 });
      if (st.numbers) g.text("k" + k, x - s / 2 + 8, y - s / 2 + 8, String(k), { size: 11, c: "soft", layer: 2 });
      if (k < st.upto) { const [x2, y2] = B(k); g.box("b" + k, x2, y2, s, s, { t, size, c: "g2", fill: "tint", on: now, from: [x, y], layer: 2 }); }
    });
    for (let k = 0; k < r * c; k++) { const [x, y] = B(k); g.box("e" + k, x, y, s, s, { t: "", c: st.bad && k >= m * n ? "red" : "line", fill: "none", dash: true, layer: 0 }); }
    if (st.k !== undefined) { const [x, y] = A(st.k), [x2, y2] = B(st.k); if (side) g.line("go", x + s / 2 + 3, y, x2 - s / 2 - 5, y2, { arrow: true, c: "g1", w: 2, layer: 0 }); }
    g.text("floor", 0, Math.max(top + m * p, by + r * p) - p / 2 + 10, "");
  },
};
