const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 941, Valid Mountain Array. Climb while the numbers rise, walk down while they fall, and see whether you reach the end. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a line chart visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 3, 5, 4, 2, 1]] },
    two: { name: ["Hai đỉnh", "Two peaks"], input: [[1, 3, 2, 4, 1]] },
    flat: { name: ["Có đoạn bằng", "A flat stretch"], input: [[0, 2, 3, 3, 2, 0]] },
    up: { name: ["Chỉ có lên", "Only up"], input: [[1, 2, 3, 4]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); if (f(5) < 2) return [Array.from({ length: 5 + f(4) }, () => f(10))]; const a = [f(3)]; for (let k = 0; k < 1 + f(4); k++) a.push(a[a.length - 1] + 1 + f(3)); for (let k = 0; k < 1 + f(4); k++) a.push(Math.max(0, a[a.length - 1] - 1 - f(3))); return [a]; },
  code: [
    "i, n = 0, len(arr)",
    "while i + 1 < n and arr[i] < arr[i + 1]:",
    "    i += 1",
    "if i == 0 or i == n - 1:",
    "    return False",
    "while i + 1 < n and arr[i] > arr[i + 1]:",
    "    i += 1",
    "return i == n - 1",
  ],

  record([arr]) {
    const n = arr.length, steps = [];
    // Reference answer: try every place as the top.
    const plain = arr.some((_, k) => k > 0 && k < n - 1 && arr.every((v, i) => i === 0 || (i <= k ? arr[i - 1] < v : arr[i - 1] > v)));
    let i = 0, top;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, i, top, ...extra });

    push(0, ["Dãy số này có phải ngọn núi?", "Is this array a mountain?"], ["Phải <b>tăng hẳn</b> lên một đỉnh, rồi <b>giảm hẳn</b> tới cuối. Cần có cả hai sườn, và không có đoạn bằng.", "It must <b>strictly rise</b> to one top, then <b>strictly fall</b> to the end. Both slopes are needed, with no flat part."]);
    push(0, plain ? ["Ở đây là có", "Here it is"] : ["Ở đây là không", "Here it is not"], plain ? ["Một đỉnh, hai sườn.", "One top, two slopes."] : ["Có chỗ phá vỡ hình ngọn núi.", "Something breaks the shape."]);
    push(1, ["Tìm số lớn nhất rồi xét hai bên?", "Find the largest, then check both sides?"], ["Đúng, nhưng đi qua mảng <b>hai lần</b>.", "It works, but passes over the array <b>twice</b>."]);
    push(1, ["Cứ leo núi thật", "Just hike it"], ["Leo khi còn lên được. Tới chỗ không lên được nữa thì đi xuống. Nếu <b>dừng đúng ở cuối dãy</b> thì là núi.", "Climb as long as it goes up. Then walk down as long as it falls. If you <b>stop exactly at the end</b>, it is a mountain."]);

    push(2, ["Đứng ở chân núi", "Stand at the foot"], ["Vị trí 0.", "Place 0."], { walk: true, lines: [0] });
    while (i + 1 < n && arr[i] < arr[i + 1]) { i++; push(2, [`Lên ${arr[i]}`, `Up to ${arr[i]}`], [`${arr[i - 1]} &lt; ${arr[i]}.`, `${arr[i - 1]} &lt; ${arr[i]}.`], { walk: true, lines: [1, 2] }); }
    top = i;
    const bad = i === 0 || i === n - 1;
    let answer = false;
    if (bad) push(2, i === 0 ? ["Không leo được bước nào", "Not one step up"] : ["Leo tới tận cuối dãy", "Climbed to the very end"], i === 0 ? ["Thiếu <b>sườn lên</b>.", "There is no <b>way up</b>."] : ["Thiếu <b>sườn xuống</b>.", "There is no <b>way down</b>."], { walk: true, bad: true, lines: [3, 4] });
    else {
      push(2, [`${arr[i]} là đỉnh`, `${arr[i]} is the top`], ["Có sườn lên, và chưa hết dãy.", "There was a way up, and the array goes on."], { walk: true, lines: [3] });
      while (i + 1 < n && arr[i] > arr[i + 1]) { i++; push(2, [`Xuống ${arr[i]}`, `Down to ${arr[i]}`], [`${arr[i - 1]} &gt; ${arr[i]}.`, `${arr[i - 1]} &gt; ${arr[i]}.`], { walk: true, lines: [5, 6] }); }
      answer = i === n - 1;
      if (!answer) push(2, [`Kẹt lại ở ${arr[i]}`, `Stuck at ${arr[i]}`], [`Số sau là ${arr[i + 1]}, <b>không thấp hơn</b>.`, `The next number is ${arr[i + 1]}, <b>not lower</b>.`], { walk: true, bad: true, lines: [5, 7] });
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every top");

    push(3, ["Xong", "Done"], answer ? ["Dừng đúng ở cuối. Trả về <b>true</b>.", "We stopped at the end. Return <b>true</b>."] : ["Trả về <b>false</b>.", "Return <b>false</b>."], { walk: true, bad: !answer, lines: [bad ? 4 : 7] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time, <b>O(1)</b> memory."], { walk: true, bad: !answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng quên kiểm tra <b>đỉnh không nằm ở hai đầu</b>. Bài 845 tìm ngọn núi dài nhất cũng đi như vậy.", "Remember to check that <b>the top is at neither end</b>. 845 hikes the same way to find the longest mountain."], { walk: true, bad: !answer });
    return { arr, answer, steps };
  },

  draw(st, g, { arr }) {
    const { W } = g, n = arr.length, p = Math.min(84, (W - 34) / Math.max(n - 1, 3)), d = Math.min(38, p - 4), min = Math.min(...arr), max = Math.max(...arr), H = 150, base = 58 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * p, Y = (i) => max === min ? base - 40 : base - (arr[i] - min) / (max - min) * H;
    arr.forEach((v, i) => {
      const t = String(v), past = st.walk && i <= st.i, now = st.walk && st.i === i, next = st.bad && i === st.i + 1;
      if (i) { const went = st.walk && i <= st.i, up = arr[i] > arr[i - 1]; g.line("l" + i, X(i - 1), Y(i - 1), X(i), Y(i), { layer: 0, w: went ? 5 : 2, c: went ? up ? "g2" : "g1" : next ? "red" : "line", dash: next }); }
      g.box("p" + i, X(i), Y(i), d, d, { t, r: d / 2, size: Math.min(18, (d - 5) / t.length * 1.6), c: next || now && st.bad ? "red" : st.top === i ? "g3" : past ? i > (st.top ?? n) ? "g1" : "g2" : "g0", fill: past ? "tint" : "pane", on: now });
    });
    if (st.top > 0 && st.top < n - 1) g.text("top", X(st.top), Y(st.top) - d / 2 - 14, ["đỉnh", "top"], { size: 16, bold: true, c: "g3" });
    g.text("floor", 0, base + 30, "");
  },
};
