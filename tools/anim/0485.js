const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 485, Max Consecutive Ones. A running count grows on every 1, falls to 0 on every 0, and the best value is remembered. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a streak counting visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 1, 0, 1, 1, 1]] },
    middle: { name: ["Dài nhất ở giữa", "Best in the middle"], input: [[1, 0, 1, 1, 0, 1]] },
    zero: { name: ["Không có số 1", "No ones"], input: [[0, 0, 0]] },
  },
  random() { return [Array.from({ length: 5 + Math.floor(Math.random() * 7) }, () => Math.random() < .68 ? 1 : 0)]; },
  code: [
    "best = run = 0",
    "for x in nums:",
    "    run = run + 1 if x == 1 else 0",
    "    best = max(best, run)",
    "return best",
  ],

  record([nums]) {
    const plain = Math.max(...nums.join("").split("0").map((x) => x.length)), steps = [], runs = [], end = nums.join("").indexOf("1".repeat(plain)) + plain - 1;
    let run = 0, best = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, runs: [...runs], ...extra }), sum = () => [{ c: "g0", t: [`chuỗi hiện tại <strong>${run}</strong>`, `current run <strong>${run}</strong>`] }, { c: "g2", t: [`dài nhất <strong>${best}</strong>`, `best <strong>${best}</strong>`] }];

    push(0, ["Dãy số 1 liền nhau dài nhất?", "The longest run of 1s?"], ["Mảng chỉ có 0 và 1. Các số 1 phải <b>đứng sát nhau</b>.", "The array holds only 0s and 1s. The 1s must <b>stand side by side</b>."]);
    push(0, [`Ở đây dài nhất là ${plain}`, `Here it is ${plain}`], plain ? ["Đoạn được tô sáng.", "The highlighted stretch."] : ["Không có số 1 nào.", "There is no 1 at all."], { win: plain });
    push(1, ["Từ mỗi vị trí, đếm sang phải?", "From each spot, count to the right?"], ["Các số 1 bị đếm lại nhiều lần: <b>O(n²)</b> khi mảng toàn số 1.", "The same 1s are counted over and over: <b>O(n²)</b> when all are 1."]);
    push(1, ["Chỉ cần nhớ chuỗi đang dở", "Just remember the current run"], ["Gặp 1 thì <b>dài thêm 1</b>. Gặp 0 thì <b>về 0</b>. Ghi lại lần dài nhất.", "A 1 makes it <b>one longer</b>. A 0 sends it <b>back to 0</b>. Note down the longest."]);

    push(2, ["Bắt đầu với 0 và 0", "Start with 0 and 0"], ["Chưa đọc số nào.", "Nothing read yet."], { calc: sum(), lines: [0] });
    nums.forEach((x, i) => {
      const was = run;
      run = x ? run + 1 : 0;
      runs.push(run);
      const up = run > best;
      best = Math.max(best, run);
      push(2, x ? [`Gặp 1: chuỗi dài ${run}`, `A 1: the run is ${run}`] : ["Gặp 0: đếm lại từ đầu", "A 0: start over"], x ? up ? ["Đây là chuỗi <b>dài nhất tới giờ</b>.", "This is the <b>longest so far</b>."] : [`Chưa vượt kỷ lục ${best}.`, `It does not beat the best, ${best}.`] : was ? [`Chuỗi ${was} số 1 bị cắt. Kỷ lục ${best} <b>vẫn giữ</b>.`, `The run of ${was} is cut. The best, ${best}, <b>stays</b>.`] : ["Chuỗi vẫn là 0.", "The run stays at 0."], { i, up, calc: sum(), lines: [1, 2, 3] });
    });
    if (best !== plain) throw new Error("recorded run differs from splitting at zeros");

    push(3, ["Xong", "Done"], [`Trả về <b>${best}</b>.`, `Return <b>${best}</b>.`], { win: best, lines: [4] });
    push(3, ["Chi phí", "Cost"], ["Một lượt: thời gian <b>O(n)</b>. Hai con số: bộ nhớ <b>O(1)</b>.", "One pass: <b>O(n)</b> time. Two numbers: <b>O(1)</b> memory."], { win: best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Cập nhật kỷ lục <b>ở mỗi bước</b>, đừng đợi gặp số 0: chuỗi dài nhất có thể nằm <b>cuối mảng</b>.", "Update the best <b>at every step</b>, not only on a 0: the longest run may be <b>at the very end</b>."], { win: best });
    return { nums, end, answer: best, steps };
  },

  draw(st, g, { nums, end }) {
    const { W } = g, n = nums.length, pitch = Math.min(62, (W - 8) / Math.max(4, n)), c = pitch - 5, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, tall = Math.min(22, 120 / Math.max(1, ...nums.join("").split("0").map((x) => x.length))), base = 156, y = base + 14 + c / 2, top = Math.max(0, ...st.runs), first = st.runs.indexOf(top);
    // Bars above the cells show the running count at each place.
    st.runs.forEach((v, k) => { if (v) { const now = st.i === k, peak = k === first; g.box("r" + k, X(k), base - v * tall / 2, c - 6, v * tall, { t: "", c: peak ? "g2" : "g0", fill: "tint", r: 3, on: now }); g.text("n" + k, X(k), base - v * tall - 13, String(v), { size: Math.min(17, c * .55), bold: now || peak, c: peak ? "g2" : "soft" }); } });
    nums.forEach((v, k) => { const now = st.i === k, win = st.win && k <= end && k > end - st.win; g.box("c" + k, X(k), y, c, c, { t: String(v), size: Math.min(23, c * .52), c: now ? v ? "g0" : "red" : win ? "g2" : v ? "g0" : "line", fill: win || v ? "tint" : "pane", on: now || win, dim: st.i < k && .5 }); });
    g.text("floor", 0, y + c / 2 + 12, "");
  },
};
