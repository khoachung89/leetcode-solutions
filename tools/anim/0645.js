const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 645, Set Mismatch. Each number goes to its own slot, so the slot with two is the repeat and the empty one is the loss. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a counting slots visualizer.",
  limit: 60,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 2, 2, 4]] },
    mixed: { name: ["Không theo thứ tự", "Out of order"], input: [[3, 2, 3, 4, 6, 5]] },
    last: { name: ["Mất số cuối", "The last is lost"], input: [[1, 2, 3, 4, 5, 5]] },
  },
  random() { const n = 3 + Math.floor(Math.random() * 6), a = Array.from({ length: n }, (_, i) => i + 1).map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1]); a[0] = a[1 + Math.floor(Math.random() * (n - 1))]; return [a.map((v) => [Math.random(), v]).sort((x, y) => x[0] - y[0]).map((x) => x[1])]; },
  code: [
    "count = [0] * (n + 1)",
    "for v in nums: count[v] += 1",
    "for v in range(1, n + 1):",
    "    if count[v] == 2: dup = v",
    "    elif count[v] == 0: missing = v",
    "return [dup, missing]",
  ],

  record([nums]) {
    const n = nums.length, steps = [], sorted = [...nums].sort((a, b) => a - b);
    // Reference answer: the repeat from sorting, the loss from the sum 1 + ... + n.
    const twice = sorted.find((v, i) => v === sorted[i + 1]), lost = n * (n + 1) / 2 - (nums.reduce((a, b) => a + b, 0) - twice);
    let put = 0, dup = 0, missing = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, put, ...extra });

    push(0, [`Đáng lẽ phải đủ từ 1 tới ${n}`, `It should hold 1 to ${n}`], ["Một số bị ghi nhầm thành số khác, nên <b>có một số lặp hai lần</b> và <b>một số bị mất</b>. Tìm cả hai.", "One number was miswritten as another, so <b>one appears twice</b> and <b>one is lost</b>. Find both."]);
    push(0, [`Lặp ${twice}, mất ${lost}`, `${twice} twice, ${lost} lost`], [`Trả về theo thứ tự đó: <b>[${twice}, ${lost}]</b>.`, `Return them in that order: <b>[${twice}, ${lost}]</b>.`], { put: n, dup: twice, missing: lost });
    push(1, ["Với mỗi số, quét lại cả mảng?", "Scan the array again for each number?"], [`Đếm từng số từ 1 tới ${n} bằng cách quét lại: <b>O(n²)</b>.`, `Counting each of 1 to ${n} by rescanning takes <b>O(n²)</b>.`]);
    push(1, ["Mỗi số có một ô riêng", "Every number has its own slot"], ["Thả mỗi số vào ô mang tên nó. Ô có <b>hai</b> là số lặp, ô <b>trống</b> là số bị mất.", "Drop each number into the slot of its name. The slot with <b>two</b> is the repeat, the <b>empty</b> one is the loss."], { slots: true });

    push(2, [`${n} ô còn trống`, `${n} empty slots`], ["Bắt đầu thả từng số.", "Start dropping the numbers."], { slots: true, lines: [0] });
    nums.forEach((v, i) => { put = i + 1; const c = nums.slice(0, put).filter((x) => x === v).length; push(2, [`Thả ${v} vào ô ${v}`, `Drop ${v} into slot ${v}`], c > 1 ? ["Ô này <b>đã có rồi</b>: đếm được 2.", "This slot is <b>already taken</b>: the count is 2."] : ["Đếm được 1.", "The count is 1."], { slots: true, i, lines: [1] }); });
    for (let v = 1; v <= n; v++) { const c = nums.filter((x) => x === v).length; if (c === 2) dup = v; else if (!c) missing = v; }
    push(2, ["Nhìn qua các ô", "Look over the slots"], [`Ô ${dup} có hai số. Ô ${missing} trống.`, `Slot ${dup} holds two. Slot ${missing} is empty.`], { slots: true, dup, missing, lines: [2, 3, 4] });
    if (dup !== twice || missing !== lost) throw new Error("recorded run differs from sorting and summing");

    const end = { slots: true, dup, missing };
    push(3, ["Xong", "Done"], [`Trả về <b>[${dup}, ${missing}]</b>.`, `Return <b>[${dup}, ${missing}]</b>.`], { ...end, lines: [5] });
    push(3, ["Chi phí", "Cost"], ["Hai lượt đi thẳng: thời gian <b>O(n)</b>. Mảng đếm: bộ nhớ <b>O(n)</b>.", "Two straight passes: <b>O(n)</b> time. The counting array: <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Giá trị nằm trong <b>1 tới n</b> thì dùng chính nó làm <b>chỉ số mảng</b>, khỏi cần bảng băm. Bài 268 và 448 cũng vậy.", "Values within <b>1 to n</b> can serve as <b>array positions</b>, with no hash table. 268 and 448 do the same."], end);
    return { nums, answer: [dup, missing], steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, p = Math.min(60, (W - 12) / Math.max(n, 4)), s = p - Math.min(7, p * .16), X = (i) => W / 2 + (i - (n - 1) / 2) * p, base = 34 + p * 2 + 56, tone = (v) => v === st.dup ? "g1" : "g0";
    nums.forEach((v, i) => {
      const nth = nums.slice(0, i).filter((x) => x === v).length, down = st.slots && i < st.put;
      if (st.slots) g.box("o" + i, X(i), 34, s, s, { t: "", c: "line", fill: "none", dash: true, layer: 0 });
      g.box("n" + i, X(down ? v - 1 : i), down ? base - nth * p : 34, s, s, { t: String(v), size: s * .46, c: st.i === i ? nth ? "g1" : "g2" : tone(v), fill: down || v === st.dup ? "tint" : "pane", on: st.i === i || v === st.dup, layer: 2 });
    });
    if (st.slots) for (let v = 1; v <= n; v++) { const gone = v === st.missing; g.box("s" + v, X(v - 1), base, s + 2, s + 2, { t: gone ? "?" : "", size: s * .5, c: gone ? "red" : "line", fill: gone ? "tint" : "none", on: gone, layer: 1 }); g.text("l" + v, X(v - 1), base + p / 2 + 16, String(v), { size: Math.min(16, p * .4), bold: true, c: gone ? "red" : v === st.dup ? "g1" : "soft" }); }
    g.text("floor", 0, base + p / 2 + 32, "");
  },
};
