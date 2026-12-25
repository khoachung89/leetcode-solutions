const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1051, Height Checker. Counting sort rebuilds the right order one pupil at a time and compares it with the line. Viewers play, pause, step or scrub, switch language, change speed and try random heights. It reads like a counting sort visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 4, 2, 1, 3]] },
    all: { name: ["Sai hết", "All misplaced"], input: [[5, 1, 2, 3, 4]] },
    fine: { name: ["Đứng đúng rồi", "Already right"], input: [[1, 2, 3, 4, 5]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 5 + f(4) }, () => 1 + f(7))]; },
  code: [
    "count how many have each height",
    "mismatches, expected = 0, 0",
    "for h in heights:",
    "    while count[expected] == 0:",
    "        expected += 1",
    "    if h != expected:",
    "        mismatches += 1",
    "    count[expected] -= 1",
    "return mismatches",
  ],

  record([heights]) {
    const n = heights.length, steps = [], right = [], sorted = [...heights].sort((a, b) => a - b);
    // Reference answer: compare with the sorted copy.
    const plain = heights.filter((h, i) => h !== sorted[i]).length;
    const count = {};
    heights.forEach((h) => { count[h] = (count[h] ?? 0) + 1; });
    let wrong = 0, exp = 0;
    const calc = () => [{ c: "red", t: [`sai chỗ <strong>${wrong}</strong>`, `misplaced <strong>${wrong}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, right: [...right], ...extra }), tally = Object.entries(count).map(([h, c]) => `${h} × ${c}`).join(", ");

    push(0, ["Mấy bạn đứng sai chỗ?", "How many stand in the wrong place?"], ["Cả lớp phải xếp hàng <b>từ thấp tới cao</b>. Đếm số vị trí mà chiều cao <b>khác với hàng đúng</b>.", "The class should line up <b>from short to tall</b>. Count the places where the height <b>differs from the right line</b>."]);
    push(0, [`Ở đây là ${plain}`, `Here the answer is ${plain}`], ["Trên: hàng hiện tại. Dưới: hàng đúng.", "Above: the line as it is. Below: the right line."], { right: sorted });
    push(1, ["Sắp xếp một bản sao rồi so?", "Sort a copy and compare?"], ["Đúng và dễ: <b>O(n log n)</b>. Nhưng chiều cao chỉ từ <b>1 đến 100</b>.", "Right and easy: <b>O(n log n)</b>. Yet heights only run <b>from 1 to 100</b>."]);
    push(1, ["Đếm thay vì sắp xếp", "Count instead of sorting"], ["Biết mỗi chiều cao có mấy bạn thì đọc từ thấp lên là ra <b>hàng đúng</b>, từng bạn một.", "Knowing how many have each height, reading upward gives <b>the right line</b>, one pupil at a time."]);

    push(2, ["Đếm từng chiều cao", "Count each height"], [`<b>${tally}</b>.`, `<b>${tally}</b>.`], { calc: calc(), lines: [0, 1] });
    heights.forEach((h, i) => {
      const old = exp;
      while (!count[exp]) exp++;
      count[exp]--;
      right.push(exp);
      const bad = h !== exp, moved = exp !== old;
      if (bad) wrong++;
      push(2, bad ? [`Vị trí ${i}: ${h}, đúng ra là ${exp}`, `Place ${i}: ${h}, should be ${exp}`] : [`Vị trí ${i}: ${h}, đúng`, `Place ${i}: ${h}, right`], bad ? [`Bạn này đứng <b>sai chỗ</b>.`, "This one is <b>misplaced</b>."] : ["Khớp với hàng đúng.", "It matches the right line."], { i, calc: calc(), lines: [2, ...(moved ? [3, 4] : [3]), 5, ...(bad ? [6] : []), 7] });
    });
    if (wrong !== plain) throw new Error("recorded run differs from sorting");

    push(3, ["Xong", "Done"], [`Trả về <b>${wrong}</b>.`, `Return <b>${wrong}</b>.`], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Thời gian <b>O(n + 100)</b>, bộ nhớ là <b>101 ô đếm</b>, không phụ thuộc n.", "Time <b>O(n + 100)</b>. Memory is <b>101 counters</b>, whatever n is."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giá trị nằm trong <b>khoảng nhỏ</b> thì sắp xếp đếm nhanh hơn. Bài 75 và 1122 cũng vậy.", "When values lie in <b>a small range</b>, counting sort wins. 75 and 1122 are alike."]);
    return { heights, answer: wrong, steps };
  },

  draw(st, g, { heights }) {
    const { W } = g, n = heights.length, p = Math.min(68, (W - 14) / Math.max(n, 4)), w = p * .62, max = Math.max(...heights), H = 92, h = (v) => 16 + v / max * (H - 16), X = (i) => W / 2 + (i - (n - 1) / 2) * p, mid = 40 + H, fit = (t) => Math.min(19, (p - 4) / t.length * 1.6);
    g.text("a", W / 2, 12, ["hàng hiện tại", "the line as it is"], { size: 15, c: "g0" });
    heights.forEach((v, i) => { const known = i < st.right.length, bad = known && st.right[i] !== v, c = bad ? "red" : known ? "g2" : "g0"; g.box("h" + i, X(i), mid - 14 - h(v) / 2, w, h(v), { t: "", c, fill: known ? "tint" : "pane", on: st.i === i, r: 6 }); g.text("t" + i, X(i), mid, String(v), { size: fit(String(v)), bold: true, c: known ? c : "ink" }); if (known) { const e = st.right[i]; g.text("u" + i, X(i), mid + 22, String(e), { size: fit(String(e)), bold: true, c: "g3" }); g.box("e" + i, X(i), mid + 36 + h(e) / 2, w, h(e), { t: "", c: "g3", fill: st.i === i ? "tint" : "pane", on: st.i === i, r: 6 }); } });
    if (st.right.length) g.text("b", W / 2, mid + 36 + H + 16, ["hàng đúng", "the right line"], { size: 15, c: "g3" });
    g.text("floor", 0, mid + 36 + H + 32, "");
  },
};
