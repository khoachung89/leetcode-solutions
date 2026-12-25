const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1389, Create Target Array in the Given Order. Each insertion pushes the later cells one place to the right. Viewers play, pause, step or scrub, switch language, change speed and try random insertions. It reads like an array insert visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 1, 2, 3, 4], [0, 1, 2, 2, 1]] },
    front: { name: ["Luôn chèn đầu", "Always at the front"], input: [[5, 6, 7], [0, 0, 0]] },
    back: { name: ["Luôn chèn cuối", "Always at the end"], input: [[5, 6, 7], [0, 1, 2]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), n = 5 + f(4); return [Array.from({ length: n }, () => f(30)), Array.from({ length: n }, (_, i) => f(i + 1))]; },
  code: [
    "target = []",
    "for x, i in zip(nums, index):",
    "    target.insert(i, x)",
    "return target",
  ],

  record([A, I]) {
    const n = A.length, steps = [];
    // Reference answer: settle from the last insertion back, each taking the i-th place still free.
    const free = A.map((_, i) => i), plain = Array(n);
    for (let k = n - 1; k >= 0; k--) plain[free.splice(I[k], 1)[0]] = A[k];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, at: [], ...extra }), order = [];

    push(0, ["Chèn từng số vào đúng chỗ", "Insert each number at its place"], ["Lần lượt lấy <b>nums[k]</b>, chèn vào vị trí <b>index[k]</b>. Các số từ chỗ đó trở đi <b>lùi sang phải</b>.", "Take <b>nums[k]</b> in turn and insert it at <b>index[k]</b>. Everything from there on <b>shifts right</b>."]);
    A.forEach((_, k) => order.splice(I[k], 0, k));
    const all = [...order];
    push(0, ["Kết quả mong muốn", "What we want"], [`<b>[${plain.join(", ")}]</b>`, `<b>[${plain.join(", ")}]</b>`], { at: all });
    push(1, ["Ghi thẳng target[index] = số?", "Just write target[index] = number?"], ["Sai: số đang ở đó sẽ <b>bị ghi đè</b> mất.", "Wrong: whatever is there would be <b>overwritten</b>."]);
    push(1, ["Chèn là đẩy, không phải đè", "Inserting pushes, it does not replace"], ["Chỗ chèn càng gần đầu thì càng nhiều số phải lùi.", "The nearer the front, the more numbers must move."]);

    push(2, ["Mảng đích còn trống", "The target is empty"], [`Có ${n} lần chèn.`, `There ${n === 1 ? "is 1 insertion" : `are ${n} insertions`}.`], { lines: [0] });
    const cur = []; let moved = 0;
    A.forEach((x, k) => { const shift = cur.length - I[k]; moved += shift; cur.splice(I[k], 0, k); push(2, [`Chèn ${x} vào vị trí ${I[k]}`, `Insert ${x} at position ${I[k]}`], shift ? [`${shift} số phía sau lùi một ô.`, `${shift} number${shift === 1 ? "" : "s"} behind it move${shift === 1 ? "s" : ""} one cell.`] : ["Nằm ở cuối, không ai phải lùi.", "It goes at the end, so nothing moves."], { at: [...cur], k, lines: [1, 2] }); });
    const answer = cur.map((k) => A[k]);
    if (answer.join() !== plain.join()) throw new Error("recorded run differs from settling backwards");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { at: all, lines: [3] });
    push(3, ["Chi phí", "Cost"], [`Mỗi lần chèn đẩy tới n số: <b>O(n²)</b>. Ở đây tổng cộng ${moved} lần lùi. n ≤ 100 nên thoải mái.`, `One insertion may push n numbers: <b>O(n²)</b>. Here ${moved} shift${moved === 1 ? "" : "s"} in all. With n ≤ 100 that is fine.`], { at: all });
    push(3, ["Điều nên nhớ", "What to remember"], ["<b>insert</b> ở giữa mảng không miễn phí: nó tốn O(n). Với n lớn, đi <b>từ cuối về</b> và dùng cây Fenwick thì còn O(n log n).", "<b>insert</b> in the middle is not free: it costs O(n). For large n, go <b>backwards</b> with a Fenwick tree for O(n log n)."], { at: all });
    return { A, I, answer, steps };
  },

  draw(st, g, { A, I }) {
    const { W } = g, n = A.length, p = Math.min(60, (W - 12) / Math.max(n, 5)), s = p - Math.min(8, p * .16), y1 = 14 + s / 2, y2 = y1 + s + 74, X = (i) => W / 2 + (i - (n - 1) / 2) * p, C = ["g0", "g1", "g3", "g4", "g2"], fit = (t) => Math.min(23, s * .48, (s - 4) / t.length * 1.7);
    A.forEach((v, k) => { const c = C[k % 5], j = st.at.indexOf(k), now = st.k === k; g.box("a" + k, X(k), y1, s, s, { t: String(v), size: fit(String(v)), c, fill: "pane", on: now, dim: j >= 0 && !now && .45 }); g.text("i" + k, X(k), y1 + s / 2 + 16, "→ " + I[k], { size: Math.min(16, p * .38), c: now ? c : "soft", bold: now }); g.box("e" + k, X(k), y2, s, s, { t: "", c: "line", dash: true, fill: "none", layer: 0 }); if (j >= 0) g.box("t" + k, X(j), y2, s, s, { t: String(v), size: fit(String(v)), c, fill: "tint", on: now, from: [X(k), y1] }); g.text("p" + k, X(k), y2 + s / 2 + 15, String(k), { size: 14, c: "soft" }); });
    g.text("floor", 0, y2 + s / 2 + 28, "");
  },
};
