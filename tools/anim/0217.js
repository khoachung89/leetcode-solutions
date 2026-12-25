const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 217, Contains Duplicate. Every number is looked up in a set of numbers already seen, and the first hit answers the question. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a hash set visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, 7, 2, 9, 7, 1]] },
    none: { name: ["Không có số trùng", "All different"], input: [[1, 2, 3, 4]] },
    near: { name: ["Trùng ngay đầu", "A repeat at once"], input: [[5, 5, 8]] },
  },
  random() { return [Array.from({ length: 4 + Math.floor(Math.random() * 5) }, () => 1 + Math.floor(Math.random() * 15))]; },
  code: [
    "seen = set()",
    "for x in nums:",
    "    if x in seen:",
    "        return True",
    "    seen.add(x)",
    "return False",
  ],

  record([nums]) {
    const n = nums.length, steps = [], seen = [], show = (v) => String(v).replace("-", "−"), push = (part, title, text, extra = {}) => steps.push({ part, title, text, seen: [...seen], ...extra });
    let first;
    for (let j = 1; j < n && !first; j++) { const i = nums.indexOf(nums[j]); if (i < j) first = [i, j]; }

    push(0, ["Có số nào xuất hiện hai lần?", "Does any number appear twice?"], [`Mảng có ${n} số. Chỉ cần trả lời <b>có</b> hoặc <b>không</b>.`, `The array holds ${n} number${n === 1 ? "" : "s"}. Just answer <b>yes</b> or <b>no</b>.`]);
    push(0, first ? ["Ở đây là có", "Here there is one"] : ["Ở đây là không", "Here there is none"], first ? [`Số <b>${show(nums[first[0]])}</b> xuất hiện ở ô ${first[0]} và ô ${first[1]}.`, `<b>${show(nums[first[0]])}</b> appears in cells ${first[0]} and ${first[1]}.`] : ["Mọi số đều <b>khác nhau</b>.", "All the numbers are <b>different</b>."], { pair: first });
    push(1, ["So từng cặp?", "Compare every pair?"], [`${n} số tạo thành ${n * (n - 1) / 2} cặp. Với mảng dài thì <b>O(n²)</b> là quá chậm.`, `${n} number${n === 1 ? " makes" : "s make"} ${n * (n - 1) / 2} pairs. For a long array <b>O(n²)</b> is too slow.`], { web: true });
    push(1, ["Hãy ghi nhớ những số đã gặp", "Remember what you have seen"], ["Một <b>tập hợp</b> trả lời ngay câu hỏi “đã gặp số này chưa?”, dù bên trong có bao nhiêu số.", "A <b>set</b> answers “have I seen this one?” at once, however many numbers it holds."]);

    let answer = false;
    push(2, ["Tập hợp còn trống", "The set is empty"], ["Đi qua từng số từ trái sang phải.", "Go over the numbers from left to right."], { bag: true, lines: [0] });
    for (let i = 0; i < n; i++) {
      const x = nums[i];
      if (seen.includes(i) || seen.some((k) => nums[k] === x)) {
        answer = true;
        push(2, [`${show(x)} đã có trong tập hợp!`, `${show(x)} is already in the set!`], ["Tìm thấy số trùng. <b>Dừng ngay</b>, không cần xem phần còn lại.", "A repeat is found. <b>Stop at once</b>; the rest does not matter."], { bag: true, i, hit: seen.find((k) => nums[k] === x), lines: [1, 2, 3] });
        break;
      }
      seen.push(i);
      push(2, [`${show(x)} chưa gặp`, `${show(x)} is new`], ["Cho nó vào tập hợp rồi đi tiếp.", "Put it in the set and go on."], { bag: true, i, lines: [1, 2, 4] });
    }
    if (answer !== Boolean(first) || answer !== new Set(nums).size < n) throw new Error("recorded run differs from comparing sizes");

    const end = { bag: true, pair: first, end: true };
    push(3, ["Xong", "Done"], answer ? ["Trả về <b>true</b>.", "Return <b>true</b>."] : ["Xem hết mà không gặp số trùng. Trả về <b>false</b>.", "No repeat in the whole array. Return <b>false</b>."], { ...end, lines: [answer ? 3 : 5] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số tra một lần: thời gian <b>O(n)</b>. Tập hợp chứa nhiều nhất n số: bộ nhớ <b>O(n)</b>. Nếu cần tiết kiệm bộ nhớ, sắp xếp rồi so hai số cạnh nhau: O(n log n).", "One lookup per number: <b>O(n)</b> time. The set holds at most n numbers: <b>O(n)</b> memory. To save memory, sort and compare neighbours: O(n log n)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Câu hỏi “<b>đã gặp chưa?</b>” gần như luôn nghĩa là <b>tập hợp băm</b>.", "The question “<b>seen before?</b>” almost always means a <b>hash set</b>."], end);
    return { nums, answer, steps };
  },

  draw(st, g, { nums }) {
    const { W } = g, n = nums.length, pitch = Math.min(76, (W - 4) / Math.max(4, n)), c = Math.min(56, pitch - 5), y = 74, low = y + c + 78, X = (k) => W / 2 + (k - (n - 1) / 2) * pitch, show = (v) => String(v).replace("-", "−"), size = (v) => Math.min(c * .46, (c - 5) / show(v).length * 1.7);
    nums.forEach((v, k) => {
      const now = st.i === k && !st.end, twin = st.pair?.includes(k), hit = now && st.hit !== undefined, done = st.seen.includes(k);
      g.box("v" + k, X(k), y, c, c, { t: show(v), size: size(v), c: hit || twin ? "red" : now ? "g0" : "line", fill: now || twin ? "tint" : "pane", on: now || twin, pop: now, dim: done && !now && !twin && .55 });
      g.text("n" + k, X(k), y + c / 2 + 14, String(k), { size: 13 });
    });
    if (st.web) for (let a = 0; a < Math.min(n, 9); a++) for (let b = a + 1; b < Math.min(n, 9); b++) g.line(`w${a}-${b}`, X(a), y - c / 2 - 4, X(b), y - c / 2 - 4, { bend: Math.min(40, 6 + (b - a) * 6), c: a ? "line" : "red", w: 2 });
    if (st.bag) {
      g.box("bag", W / 2, low, n * pitch + (W < 500 ? 0 : 16), c + 16, { layer: 0, c: "g2", fill: "none", dash: true, r: 12 });
      g.text("lb", X(0) - c / 2, low - c / 2 - 21, ["đã gặp", "seen"], { a: "start", size: 15, c: "g2", bold: true });
      st.seen.forEach((k) => g.box("b" + k, X(k), low, c, c, { t: show(nums[k]), size: size(nums[k]), c: st.hit === k ? "red" : "g2", fill: "tint", on: st.hit === k, from: [X(k), y] }));
    }
    if (st.hit !== undefined) g.line("hit", X(st.i), y + c / 2 + 26, X(st.hit), low - c / 2 - 6, { arrow: true, c: "red", w: 3 });
    g.text("floor", 0, low + c / 2 + 14, "");
  },
};
