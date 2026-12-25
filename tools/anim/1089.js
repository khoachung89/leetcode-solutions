const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1089, Duplicate Zeros. Count the zeros first, then copy from the back so nothing unread is overwritten. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an in-place array shifting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 2, 3, 0, 4, 5]] },
    none: { name: ["Không có số 0", "No zeros"], input: [[1, 2, 3]] },
    last: { name: ["Số 0 ở cuối", "A zero at the end"], input: [[1, 0, 2, 0]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(3) }, () => f(3) ? 1 + f(9) : 0)]; },
  code: [
    "zeros = arr.count(0)",
    "for i in range(n - 1, -1, -1):",
    "    if i + zeros < n:",
    "        arr[i + zeros] = arr[i]",
    "    if arr[i] == 0:",
    "        zeros -= 1",
    "        if i + zeros < n:",
    "            arr[i + zeros] = 0",
  ],

  record([input]) {
    const n = input.length, a = [...input], steps = [], plain = input.flatMap((v) => v ? [v] : [0, 0]).slice(0, n);
    let zeros = input.filter((v) => !v).length;
    const total = zeros, calc = () => [{ c: "g1", t: [`số 0 còn lại <strong>${zeros}</strong>`, `zeros left <strong>${zeros}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: [...a], ...extra });

    push(0, ["Nhân đôi mỗi số 0", "Double every zero"], ["Mỗi số 0 thành hai số 0, các số phía sau <b>dồn sang phải</b>. Mảng <b>không dài thêm</b>: số nào tràn ra thì mất. Sửa ngay trong mảng.", "Each zero becomes two and what follows <b>moves right</b>. The array <b>does not grow</b>: whatever spills over is lost. Work in place."]);
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`], { a: plain, final: true });
    push(1, ["Gặp số 0 là dồn cả phần sau?", "Shift everything at each zero?"], ["Mỗi số 0 làm dồn tới n số: <b>O(n²)</b>.", "Each zero moves up to n numbers: <b>O(n²)</b>."]);
    push(1, ["Biết trước mỗi số sẽ đi đâu", "Each number's new place is known"], ["Số ở vị trí i dời sang phải đúng bằng <b>số lượng số 0 từ đầu tới nó</b>. Đi <b>từ cuối về</b> thì không ghi đè lên số chưa đọc.", "The number at i moves right by <b>the zeros up to it</b>. Going <b>from the back</b> never overwrites one that is still unread."]);

    push(2, [`Đếm được ${zeros} số 0`, `${zeros} zero${zeros === 1 ? "" : "s"} counted`], ["Các ô nét đứt nằm ngoài mảng.", "The dashed cells lie outside the array."], { calc: calc(), i: n, lines: [0] });
    for (let i = n - 1; i >= 0; i--) {
      const v = a[i], to = i + zeros, wrote = [];
      if (to < n) { a[to] = v; wrote.push(to); }
      if (v === 0) { zeros--; if (i + zeros < n) { a[i + zeros] = 0; wrote.push(i + zeros); } }
      const all = v === 0 ? [i + zeros, to] : [to], some = wrote.length;
      push(2, v ? to === i ? [`Số ${v} đứng yên`, `${v} stays`] : [`Số ${v}: ô ${i} sang ô ${to}`, `${v}: from ${i} to ${to}`] : [`Số 0: ghi vào ô ${i + zeros} và ${to}`, `A zero: goes to ${i + zeros} and ${to}`], v ? some ? to === i ? ["Phía trước không còn số 0 nào.", "No zeros are left before it."] : ["Ô đó đã được đọc rồi, ghi đè thoải mái.", "That cell was read already, so it is safe."] : ["Ngoài mảng: <b>bỏ</b>.", "Outside the array: <b>dropped</b>."] : some === 2 ? ["Ghi hai lần, rồi bớt một ở bộ đếm.", "Write it twice, then lower the counter."] : some ? ["Chỉ một bản nằm trong mảng.", "Only one copy fits."] : ["Cả hai đều ở ngoài mảng: <b>bỏ</b>.", "Both fall outside: <b>dropped</b>."], { i, all, wrote, v, calc: calc(), lines: v ? some ? [1, 2, 3] : [1, 2] : [1, 2, ...(to < n ? [3] : []), 4, 5, 6, ...(i + zeros < n ? [7] : [])] });
    }
    if (a.join() !== plain.join()) throw new Error("recorded run differs from building a new array");
    const answer = [...a];

    push(3, ["Xong", "Done"], [`Mảng trở thành <b>[${answer.join(", ")}]</b>.`, `The array is now <b>[${answer.join(", ")}]</b>.`], { final: true });
    push(3, ["Chi phí", "Cost"], ["Hai lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Two passes: <b>O(n)</b> time, <b>O(1)</b> memory."], { final: true });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi dữ liệu <b>nở ra tại chỗ</b>, hãy đếm trước rồi ghi <b>từ cuối về đầu</b>. Bài 88 cũng ghi ngược như vậy.", "When data <b>grows in place</b>, count first and write <b>from back to front</b>. 88 writes backwards as well."], { final: true });
    return { n, total, answer, steps };
  },

  draw(st, g, { n, total }) {
    const { W } = g, m = n + total, p = Math.min(58, (W - 12) / Math.max(m, 4)), s = p - Math.min(8, p * .16), y = 74, X = (i) => W / 2 + (i - (m - 1) / 2) * p;
    for (let i = 0; i < m; i++) { const inside = i < n, hot = st.all?.includes(i), wrote = st.wrote?.includes(i), v = inside ? st.a[i] : hot ? st.v : ""; g.box("c" + i, X(i), y, s, s, { t: String(v), size: s * .52, c: wrote ? "g2" : hot ? "red" : !inside ? "line" : v === 0 ? "g1" : "g0", fill: inside && (wrote || v === 0) ? "tint" : "pane", dash: !inside, on: wrote || hot, dim: inside && st.i !== undefined && i > st.i && !hot && .6 }); if (inside) g.text("x" + i, X(i), y + s / 2 + 15, String(i), { size: Math.min(13, p * .42), c: "soft" }); }
    if (st.all) st.all.filter((t) => t !== st.i).forEach((t, k) => g.line("mv" + k, X(st.i), y - s / 2 - 8, X(t), y - s / 2 - 8, { bend: Math.min(32, 12 + (t - st.i) * 7), arrow: true, c: t < n ? "g2" : "red", w: 3 }));
    if (st.i < n) g.tag("i", X(st.i), y + s / 2 + 25, y + s / 2 + 45, "i", "g3");
    g.text("floor", 0, y + s / 2 + 58, "");
  },
};
