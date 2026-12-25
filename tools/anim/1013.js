const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1013, Partition Array Into Three Parts With Equal Sum. A third of the total is the target, and each part closes as soon as it is reached. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a running sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 2, 1, -6, 6, -7, 9, 1, 2, 0, 1]] },
    third: { name: ["Không chia hết cho 3", "Not divisible by 3"], input: [[0, 2, 1, -6, 6, 7, 9, -1, 2, 0, 1]] },
    no: { name: ["Không cắt được", "No place to cut"], input: [[3, 0, 0]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), t = f(9) - 2, piece = () => { const a = Array.from({ length: f(3) }, () => f(9) - 4); a.push(t - a.reduce((x, y) => x + y, 0)); return a; }, a = [...piece(), ...piece(), ...piece()]; if (!f(3)) a[f(a.length)] += 1 + f(3); return [a]; },
  code: [
    "total = sum(arr)",
    "if total % 3 != 0: return False",
    "target = total // 3",
    "parts = running = 0",
    "for i in range(len(arr) - 1):",
    "    running += arr[i]",
    "    if running == target:",
    "        parts += 1",
    "        running = 0",
    "        if parts == 2: return True",
    "return False",
  ],

  record([arr]) {
    const n = arr.length, steps = [], show = (v) => String(v).replace("-", "−"), sum = (a) => a.reduce((x, y) => x + y, 0), total = sum(arr);
    // Reference answer: try every pair of cuts.
    let plain = false;
    for (let i = 1; i < n - 1 && !plain; i++) for (let j = i + 1; j < n; j++) if (sum(arr.slice(0, i)) === sum(arr.slice(i, j)) && sum(arr.slice(i, j)) === sum(arr.slice(j))) { plain = true; break; }
    const groups = [], target = total / 3;
    let run = 0, start = 0, answer = false;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, groups: groups.map((x) => [...x]), ...extra }), calc = () => [{ c: "g3", t: [`đích <strong>${show(target)}</strong>`, `target <strong>${show(target)}</strong>`] }, { c: "g1", t: [`tổng đoạn này <strong>${show(run)}</strong>`, `this part <strong>${show(run)}</strong>`] }];

    push(0, ["Cắt mảng thành ba đoạn bằng nhau", "Cut the array into three equal parts"], ["Ba đoạn <b>liền nhau, không rỗng</b>, có <b>tổng bằng nhau</b>. Cắt được không?", "Three <b>neighbouring, non-empty</b> parts with <b>the same sum</b>. Is it possible?"]);
    push(0, plain ? ["Ở đây là được", "Here it is"] : ["Ở đây là không", "Here it is not"], [`Tổng cả mảng là <b>${show(total)}</b>.`, `The whole array sums to <b>${show(total)}</b>.`]);
    push(1, ["Thử mọi cặp chỗ cắt?", "Try every pair of cuts?"], [`Có ${(n - 1) * (n - 2) / 2} cặp: <b>O(n²)</b>.`, `There are ${(n - 1) * (n - 2) / 2} pairs: <b>O(n²)</b>.`]);
    push(1, ["Biết trước tổng của mỗi đoạn", "Each part's sum is known in advance"], ["Phải bằng <b>đúng một phần ba</b> tổng cả mảng. Cộng dần, <b>đạt đích là cắt ngay</b>.", "It must be <b>exactly one third</b> of the total. Add up, and <b>cut as soon as you hit it</b>."]);

    const odd = total % 3 !== 0;
    if (odd) push(2, [`${show(total)} không chia hết cho 3`, `${show(total)} is not a multiple of 3`], ["Mọi số đều nguyên, nên <b>chắc chắn không được</b>.", "All numbers are whole, so it is <b>impossible</b>."], { bad: true, lines: [0, 1] });
    else {
      push(2, [`Đích: ${show(total)} / 3 = ${show(target)}`, `Target: ${show(total)} / 3 = ${show(target)}`], ["Bắt đầu cộng từ trái.", "Start adding from the left."], { calc: calc(), lines: [0, 1, 2, 3] });
      for (let i = 0; i < n - 1; i++) {
        run += arr[i];
        const hit = run === target;
        if (hit) groups.push([start, i]);
        push(2, [`Thêm ${show(arr[i])}: ${show(run)}`, `Add ${show(arr[i])}: ${show(run)}`], hit ? groups.length === 2 ? ["Xong đoạn thứ hai. Phần còn lại <b>tự khắc bằng đích</b>.", "The second part is done. The rest <b>must equal the target</b>."] : ["Đạt đích: <b>cắt</b>, rồi cộng lại từ 0.", "Target hit: <b>cut</b>, and restart from 0."] : [`Chưa bằng ${show(target)}.`, `Not ${show(target)} yet.`], { i, open: hit ? undefined : [start, i], calc: calc(), lines: hit ? groups.length === 2 ? [4, 5, 6, 7, 8, 9] : [4, 5, 6, 7, 8] : [4, 5, 6] });
        if (hit) { run = 0; start = i + 1; if (groups.length === 2) { answer = true; groups.push([start, n - 1]); break; } }
      }
      if (!answer) push(2, [`Chỉ cắt được ${groups.length} đoạn`, `Only ${groups.length} part${groups.length === 1 ? "" : "s"} found`], ["Số cuối phải dành cho đoạn thứ ba, nên dừng ở đây.", "The last number is kept for the third part, so we stop here."], { bad: true, lines: [4, 10] });
    }
    if (answer !== plain) throw new Error("recorded run differs from trying every pair of cuts");

    push(3, ["Xong", "Done"], [`Trả về <b>${answer}</b>.`, `Return <b>${answer}</b>.`], { bad: !answer, lines: [odd ? 1 : answer ? 9 : 10] });
    push(3, ["Chi phí", "Cost"], ["Hai lượt qua mảng: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "Two passes: <b>O(n)</b> time, <b>O(1)</b> memory."], { bad: !answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi đích bằng 0, đoạn thứ ba vẫn <b>phải có ít nhất một số</b>. Vì vậy vòng lặp dừng trước số cuối.", "When the target is 0, the third part still <b>needs at least one number</b>. That is why the loop stops before the last one."], { bad: !answer });
    return { arr, answer, steps };
  },

  draw(st, g, { arr }) {
    const { W } = g, n = arr.length, p = Math.min(66, (W - 14) / Math.max(n, 4)), s = p - Math.min(10, p * .2), y = 46, X = (i) => W / 2 + (i - (n - 1) / 2) * p, C = ["g0", "g2", "g3"], of = (i) => st.groups.findIndex(([a, b]) => i >= a && i <= b);
    const frame = (key, [a, b], c, dash) => g.box(key, (X(a) + X(b)) / 2, y, (b - a + 1) * p - 1, s + 20, { t: "", c, fill: "none", dash, r: 11, layer: 0 });
    st.groups.forEach((x, k) => { frame("f" + k, x, C[k]); const sum = String(arr.slice(x[0], x[1] + 1).reduce((a, b) => a + b, 0)).replace("-", "−"); g.text("s" + k, (X(x[0]) + X(x[1])) / 2, y + s / 2 + 28, `= ${sum}`, { size: 17, bold: true, c: C[k] }); });
    if (st.open) frame("f" + st.groups.length, st.open, "g1", true);
    arr.forEach((v, i) => { const k = of(i), t = String(v).replace("-", "−"), now = st.i === i, open = st.open && i >= st.open[0] && i <= st.open[1]; g.box("n" + i, X(i), y, s, s, { t, size: Math.min(22, s * .52, (s - 3) / t.length * 1.6), c: k >= 0 ? C[k] : open ? "g1" : st.bad ? "red" : "g0", fill: k >= 0 || open ? "tint" : "pane", on: now }); });
    g.text("floor", 0, y + s / 2 + 46, "");
  },
};
