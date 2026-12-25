const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1005, Maximize Sum Of Array After K Negations. Flip the most negative numbers first, then let spare flips cancel on the smallest one. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a greedy visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, -3, -1, 5, -4], 2] },
    spare: { name: ["Thừa một lần lật", "One flip to spare"], input: [[4, -2, 3, -5], 3] },
    even: { name: ["Lật qua lật lại", "Flip back and forth"], input: [[1, 2, 3], 4] },
  },
  random() { const f = (n) => Math.floor(Math.random() * n); return [Array.from({ length: 4 + f(3) }, () => f(17) - 9), 1 + f(5)]; },
  code: [
    "nums.sort()",
    "for i in range(len(nums)):",
    "    if k == 0 or nums[i] >= 0: break",
    "    nums[i] = -nums[i]",
    "    k -= 1",
    "total = sum(nums)",
    "if k % 2 == 1:",
    "    total -= 2 * min(nums)",
    "return total",
  ],

  record([nums, k0]) {
    const n = nums.length, steps = [], show = (v) => String(v).replace("-", "−"), sum = (a) => a.reduce((x, y) => x + y, 0), sorted = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b] || a - b), val = [...nums];
    // Reference answer: always flip the smallest number of the moment.
    const sim = [...nums], turns = Math.min(k0, 2 * n + k0 % 2);
    for (let t = 0; t < turns; t++) sim[sim.indexOf(Math.min(...sim))] *= -1;
    const plain = sum(sim);
    let k = k0, pos = nums.map((_, i) => i);
    const calc = () => [{ c: "g1", t: [`còn lật <strong>${k}</strong>`, `flips left <strong>${k}</strong>`] }, { c: "g2", t: [`tổng <strong>${show(sum(val))}</strong>`, `total <strong>${show(sum(val))}</strong>`] }];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, val: [...val], pos: [...pos], ...extra });

    push(0, ["Đổi dấu đúng k lần, tổng lớn nhất?", "Flip k signs for the largest sum"], [`Đổi dấu <b>đúng ${k0} lần</b>. Một số có thể bị đổi nhiều lần. Tổng lớn nhất là bao nhiêu?`, `Flip signs <b>exactly ${k0} time${k0 === 1 ? "" : "s"}</b>. A number may be flipped again and again. What is the largest total?`]);
    push(0, [`Ở đây là ${show(plain)}`, `Here the answer is ${show(plain)}`], [`Lúc đầu tổng là ${show(sum(nums))}.`, `The total starts at ${show(sum(nums))}.`]);
    push(1, ["Thử mọi cách chọn?", "Try every choice?"], [`Có tới <b>${n}<sup>${k0}</sup></b> cách.`, `Up to <b>${n}<sup>${k0}</sup></b> ways.`]);
    push(1, ["Đổi số âm nhất trước", "Flip the most negative first"], ["Đổi −x thành x thì tổng tăng <b>2x</b>. x càng lớn càng lời. Lật thừa thì dồn vào <b>một số nhỏ nhất</b>: hai lần lật là huề.", "Turning −x into x adds <b>2x</b>, so bigger x gains more. Spare flips all go to <b>the one smallest number</b>: two of them cancel out."]);

    pos = sorted;
    push(2, ["Sắp xếp tăng dần", "Sort in rising order"], ["Các số âm nhất nằm bên trái.", "The most negative are on the left."], { calc: calc(), lines: [0] });
    for (const id of sorted) {
      if (k === 0 || val[id] >= 0) break;
      const v = val[id];
      val[id] = -v; k--;
      push(2, [`${show(v)} thành ${-v}`, `${show(v)} becomes ${-v}`], [`Tổng tăng ${-2 * v}.`, `The total grows by ${-2 * v}.`], { now: id, calc: calc(), lines: [1, 2, 3, 4] });
    }
    let answer = sum(val);
    if (k === 0) push(2, ["Hết lượt lật", "No flips left"], ["Cộng lại là xong.", "Just add everything up."], { calc: calc(), lines: [5, 6] });
    else if (k % 2 === 0) { const was = k; k = 0; push(2, [`Còn ${was} lần: số chẵn`, `${was} left: an even number`], ["Lật một số qua rồi lật lại. <b>Không mất gì.</b>", "Flip one number there and back. <b>Nothing is lost.</b>"], { calc: calc(), lines: [5, 6] }); }
    else { const was = k, low = Math.min(...val), id = val.indexOf(low); val[id] = low ? -low : 0; k = 0; answer -= 2 * low; push(2, [`Còn ${was} lần: số lẻ`, `${was} left: an odd number`], [`Phải chịu lật một số. Chọn <b>số nhỏ nhất, ${low}</b>: mất ${2 * low}.`, `One number must turn negative. Choose <b>the smallest, ${low}</b>: it costs ${2 * low}.`], { now: id, bad: true, calc: calc(), lines: [5, 6, 7] }); }
    if (answer !== plain) throw new Error("recorded run differs from flipping the smallest each time");

    push(3, ["Xong", "Done"], [`Trả về <b>${show(answer)}</b>.`, `Return <b>${show(answer)}</b>.`], { lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp <b>O(n log n)</b>. k lớn bao nhiêu cũng không sao.", "Sorting is <b>O(n log n)</b>. A huge k makes no difference."]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Tham lam: dùng mỗi lượt ở chỗ <b>lời nhất</b>. Phần thừa chỉ cần xét <b>chẵn hay lẻ</b>.", "Greedy: spend each move where it <b>gains most</b>. For what is left over, only <b>even or odd</b> matters."]);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, p = Math.min(72, (W - 14) / Math.max(n, 4)), w = p * .62, max = Math.max(1, ...nums.map(Math.abs)), H = 84, mid = 16 + H, X = (i) => W / 2 + (i - (n - 1) / 2) * p;
    g.line("zero", X(0) - p / 2, mid, X(n - 1) + p / 2, mid, { c: "soft", w: 2, layer: 0 });
    st.pos.forEach((id, i) => { const v = st.val[id], h = Math.max(3, Math.abs(v) / max * (H - 14)), now = st.now === id, t = String(v).replace("-", "−"), c = v < 0 ? "red" : now ? "g2" : "g0"; g.box("b" + id, X(i), mid + (v < 0 ? h / 2 : -h / 2), w, h, { t: "", c, fill: v !== nums[id] || now ? "tint" : "pane", on: now, r: 5 }); g.text("v" + id, X(i), mid + (v < 0 ? -14 : 15), t, { size: Math.min(19, (p - 4) / t.length * 1.6), bold: true, c }); });
    g.text("floor", 0, mid + H, "");
  },
};
