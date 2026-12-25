const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 922, Sort Array By Parity II. One pointer walks the even places, the other the odd places, and one swap repairs both. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a two pointers visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 4, 7, 3, 6, 8, 5]] },
    one: { name: ["Đổi một lần", "One swap"], input: [[4, 2, 5, 7]] },
    fine: { name: ["Đã đúng sẵn", "Already right"], input: [[0, 1, 2, 3, 4, 5]] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n), m = 3 + f(2), a = Array.from({ length: 2 * m }, (_, k) => 2 * f(10) + k % 2); for (let i = a.length - 1; i > 0; i--) { const j = f(i + 1); [a[i], a[j]] = [a[j], a[i]]; } return [a]; },
  expected: (c) => (c.output.$check ? undefined : c.output),
  raw: (x) => x,
  code: [
    "j = 1",
    "for i in range(0, len(nums), 2):",
    "    if nums[i] % 2 == 1:",
    "        while nums[j] % 2 == 1:",
    "            j += 2",
    "        nums[i], nums[j] = nums[j], nums[i]",
    "return nums",
  ],

  record([nums]) {
    const n = nums.length, steps = [], pos = nums.map((_, k) => k), ev = pos.filter((k) => nums[k] % 2 === 0), od = pos.filter((k) => nums[k] % 2), goal = pos.map((k) => (k % 2 ? od : ev)[k >> 1]), at = (k) => nums[pos[k]];
    const wrong = pos.filter((k) => k % 2 === 0 && nums[k] % 2).length;
    let j = 1;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, pos: [...pos], ...extra });

    push(0, ["Số chẵn ở vị trí chẵn", "Even numbers on even places"], ["Số lẻ ở vị trí lẻ. Một nửa mảng là số chẵn, một nửa là số lẻ. <b>Mọi cách xếp đúng đều được</b>.", "Odd numbers on odd places. Half the array is even, half is odd. <b>Any right arrangement will do</b>."]);
    push(0, ["Màu số phải khớp màu ô", "Number and place must match"], ["Đây là một cách xếp đúng.", "This is one right arrangement."], { pos: goal });
    push(1, ["Tách hai danh sách rồi xen kẽ?", "Split into two lists and weave?"], ["Đúng, nhưng tốn thêm <b>O(n) bộ nhớ</b>.", "Right, but it takes <b>O(n) extra memory</b>."]);
    push(1, ["Chỗ sai luôn đi thành cặp", "Mistakes come in pairs"], [`Có một số lẻ nằm ở ô chẵn thì <b>phải có một số chẵn nằm ở ô lẻ</b>. Đổi chỗ hai số đó là sửa cả hai. Ở đây có ${wrong} cặp.`, `An odd number on an even place means <b>some even number is on an odd place</b>. One swap repairs both. Here: ${wrong} pair${wrong === 1 ? "" : "s"}.`]);

    push(2, ["i đi ô chẵn, j đi ô lẻ", "i walks even places, j odd ones"], ["j chỉ tiến, <b>không bao giờ quay lại</b>.", "j only moves forward and <b>never goes back</b>."], { i: 0, j, lines: [0] });
    for (let i = 0; i < n; i += 2) {
      if (at(i) % 2 === 0) { push(2, [`Ô ${i}: ${at(i)} chẵn`, `Place ${i}: ${at(i)} is even`], ["Đúng chỗ rồi.", "It is right."], { i, j, lines: [1, 2] }); continue; }
      const from = j;
      while (at(j) % 2) j += 2;
      const a = at(i), b = at(j), skipped = (j - from) / 2;
      push(2, [`Ô ${i}: ${a} lẻ, sai chỗ`, `Place ${i}: ${a} is odd, wrong`], [`${skipped ? `j bỏ qua ${skipped} ô đúng, ` : "j "}tìm thấy <b>${b}</b> ở ô ${j}.`, `${skipped ? `j skips ${skipped} right place${skipped === 1 ? "" : "s"} and ` : "j "}finds <b>${b}</b> at place ${j}.`], { i, j, bad: true, lines: [1, 2, 3, 4] });
      [pos[i], pos[j]] = [pos[j], pos[i]];
      push(2, [`Đổi ${a} và ${b}`, `Swap ${a} and ${b}`], ["Cả hai đều về đúng chỗ.", "Both are right now."], { i, j, swap: true, lines: [5] });
    }
    const answer = pos.map((k) => nums[k]);
    // Reference check: parity matches everywhere, and nothing is lost.
    if (answer.some((v, k) => v % 2 !== k % 2) || [...answer].sort((x, y) => x - y).join() !== [...nums].sort((x, y) => x - y).join()) throw new Error("recorded run is not alternating");

    push(3, ["Xong", "Done"], [`Trả về <b>[${answer.join(", ")}]</b>.`, `Return <b>[${answer.join(", ")}]</b>.`], { lines: [6] });
    push(3, ["Chi phí", "Cost"], ["i và j mỗi con đi một lượt: thời gian <b>O(n)</b>, bộ nhớ <b>O(1)</b>.", "i and j each pass once: <b>O(n)</b> time, <b>O(1)</b> memory."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chỗ sai <b>đi thành cặp</b>, cho mỗi loại một con trỏ rồi đổi chéo.", "When mistakes <b>come in pairs</b>, give each kind a pointer and swap across."]);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, p = Math.min(68, (W - 12) / Math.max(n, 4)), s = p - Math.min(16, p * .26), y = 88, X = (i) => W / 2 + (i - (n - 1) / 2) * p, col = (v) => v % 2 ? "g1" : "g2";
    nums.forEach((_, i) => { g.box("slot" + i, X(i), y, p - 3, p + 5, { t: "", c: col(i), fill: "none", dash: true, r: 9, layer: 0, dim: .8 }); g.text("i" + i, X(i), y + p / 2 + 14, String(i), { size: Math.min(15, p * .42), bold: true, c: col(i) }); });
    st.pos.forEach((k, i) => { const v = nums[k], t = String(v), me = st.i === i || (st.bad || st.swap) && st.j === i; g.box("n" + k, X(i), y, s, s, { t, size: Math.min(23, s * .5, (s - 3) / t.length * 1.7), c: st.bad && me ? "red" : col(v), fill: "tint", on: me, layer: st.swap && me ? 2 : 1 }); });
    if (st.bad || st.swap) { const a = Math.min(st.i, st.j), b = Math.max(st.i, st.j); g.line("sw", X(a), y - p / 2 - 8, X(b), y - p / 2 - 8, { bend: Math.min(34, 14 + (b - a) * 5), c: st.swap ? "g2" : "red", w: 3, dash: st.bad }); }
    if (st.i !== undefined) { g.tag("i", X(st.i), y + p / 2 + 24, y + p / 2 + 44, "i", "g2"); g.tag("j", X(st.j), y + p / 2 + 24, y + p / 2 + 44, "j", "g1"); }
    g.text("floor", 0, y + p / 2 + 58, "");
  },
};
