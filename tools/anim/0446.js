const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 446, Arithmetic Slices II - Subsequence. Arcs join pairs of numbers, a small map under every number counts sequences by their difference, and each arithmetic subsequence is written out when it is found. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a dynamic programming visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 4, 6, 8, 10]] },
    mix: { name: ["Nhiều hiệu khác nhau", "Mixed differences"], input: [[1, 5, 3, 5, 7, 9]] },
    same: { name: ["Các số bằng nhau", "Equal numbers"], input: [[7, 7, 7, 7]] },
  },
  random() {
    for (;;) {
      const a = Array.from({ length: 5 + Math.floor(Math.random() * 2) }, () => 1 + Math.floor(Math.random() * 9));
      let found = 0;
      for (let m = 1; m < 1 << a.length; m++) { const s = a.filter((_, i) => m >> i & 1); if (s.length > 2 && s.every((v, i) => i < 2 || v - s[i - 1] === s[1] - s[0])) found++; }
      if (found && found < 9) return [a];
    }
  },
  code: [
    ["# dp[i][d]: số dãy dài từ 2, kết thúc ở i, hiệu d", "# dp[i][d]: sequences of 2 or more, ending at i, difference d"],
    "dp = [defaultdict(int) for _ in nums]",
    "total = 0",
    "for i in range(len(nums)):",
    "    for j in range(i):",
    "        d = nums[i] - nums[j]",
    "        c = dp[j].get(d, 0)",
    ["        total += c        # nối thêm nums[i]: dài từ 3", "        total += c        # with nums[i] added: 3 or more"],
    ["        dp[i][d] += c + 1 # và cặp mới (j, i)", "        dp[i][d] += c + 1 # and the new pair (j, i)"],
    "return total",
  ],

  record([nums]) {
    const n = nums.length, steps = [], sg = (d) => d > 0 ? `+${d}` : d < 0 ? `−${-d}` : "0", track = n <= 8;
    const dp = nums.map(() => new Map()), found = [], seqs = nums.map(() => new Map());
    let total = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dp: track ? dp.map((m) => [...m]) : [], found: found.length, total, ...extra });
    const say = (s) => s.map((x) => nums[x]).join(", ");
    // The first arithmetic triple, to show what is being counted.
    let first = null;
    for (let a = 0; a < n && !first; a++) for (let b = a + 1; b < n && !first; b++) for (let c = b + 1; c < n && !first; c++) if (nums[c] - nums[b] === nums[b] - nums[a]) first = [a, b, c];
    push(0, ["Chọn vài số cách đều nhau", "Pick numbers with equal gaps"], [`Từ ${n} số, giữ lại ít nhất <b>3 số</b>, không đổi thứ tự, sao cho hai số liền nhau luôn <b>hơn kém nhau cùng một lượng</b>. Có bao nhiêu cách chọn?`, `From ${n} number${n > 1 ? "s" : ""}, keep at least <b>3</b> without reordering, so that every two neighbours <b>differ by the same amount</b>. How many ways are there?`]);
    push(0, first ? [`Ví dụ: ${say(first)}`, `For example: ${say(first)}`] : ["Ở đây không có dãy nào", "Here there is none"], first ? [`Bước nào cũng là <b>${sg(nums[first[1]] - nums[first[0]])}</b>. Các số được chọn không cần đứng sát nhau. Chọn theo <b>vị trí</b>, nên hai số bằng nhau ở hai chỗ là hai cách khác nhau.`, `Every step is <b>${sg(nums[first[1]] - nums[first[0]])}</b>. The chosen numbers need not be adjacent. We pick <b>positions</b>, so equal numbers in two places count separately.`] : ["Không có ba số nào cách đều nhau, nên đáp án sẽ là 0. Hãy xem thuật toán xác nhận điều đó.", "No three numbers are evenly spaced, so the answer will be 0. Let us see the algorithm confirm it."], { arcs: first });
    push(1, ["Thử mọi cách chọn thì quá nhiều", "Trying every choice is too much"], [`Mỗi số có hai lựa chọn, giữ hoặc bỏ: 2 mũ ${n}${n < 31 ? ` = <b>${2 ** n}</b>` : ""} cách. Đề cho tới 1000 số, tức 2 mũ 1000: <b>không thể</b>.`, `Each number is kept or dropped: 2 to the ${n}${n < 31 ? ` = <b>${2 ** n}</b>` : ""} choices. The input may have 1000 numbers, and 2 to the 1000 is <b>hopeless</b>.`]);
    const toy = { nums: [2, 4, 6], dp: [[], [], []], toy: true };
    push(1, ["Chỉ đếm dãy đủ 3 số thì bị kẹt", "Counting only full triples gets stuck"], ["Xét 2, 4, 6. Tại số 4 chưa có dãy nào đủ 3 số, nên ta ghi 0. Tới số 6 lại <b>không biết</b> phía trước có cặp 2, 4 đang chờ.", "Take 2, 4, 6. At the 4 there is no sequence of 3 yet, so we write 0. At the 6 we then <b>cannot know</b> that the pair 2, 4 was waiting."], { ...toy, arcs: [0, 1], lost: true });
    push(2, ["Ý chính: đếm cả các cặp", "Key idea: count pairs too"], ["Hai số bất kỳ đã là một <b>dãy đang chờ</b>. Dưới mỗi số, ghi theo từng hiệu: bao nhiêu dãy <b>từ 2 số trở lên</b> kết thúc tại đây. Nối thêm một số là chắc chắn đủ 3.", "Two numbers already form a <b>waiting sequence</b>. Under each number, note per difference how many sequences of <b>2 or more</b> end there. One more number always makes at least 3."], { lines: [0, 1, 2] });
    for (let i = 0; i < n; i++) for (let j = 0; j < i; j++) {
      const d = nums[i] - nums[j], c = dp[j].get(d) || 0, old = dp[i].get(d) || 0;
      total += c; dp[i].set(d, old + c + 1);
      if (track) {
        const grown = (seqs[j].get(d) || []).map((s) => [...s, i]);
        found.push(...grown);
        seqs[i].set(d, [...(seqs[i].get(d) || []), ...grown, [j, i]]);
      }
      const news = track ? found.slice(found.length - c) : [];
      push(2, [`${nums[i]} − ${nums[j] < 0 ? `(${nums[j]})` : nums[j]}: hiệu ${sg(d)}`, `${nums[i]} − ${nums[j] < 0 ? `(${nums[j]})` : nums[j]}: difference ${sg(d)}`], c
        ? [`Tại số ${nums[j]} có <b>${c}</b> dãy hiệu ${sg(d)} đang chờ. Nối thêm ${nums[i]} được ${c} dãy đủ dài${c === 1 && track ? `: ${say(news[0])}` : ""}. Ghi vào ô của ${nums[i]}: ${old ? `${old} + ` : ""}${c} + 1 cặp mới = <b>${old + c + 1}</b>.`, `At ${nums[j]}, <b>${c}</b> sequence${c > 1 ? "s" : ""} with difference ${sg(d)} ${c > 1 ? "are" : "is"} waiting. Adding ${nums[i]} gives ${c} long enough${c === 1 && track ? `: ${say(news[0])}` : ""}. Under ${nums[i]} write ${old ? `${old} + ` : ""}${c} + 1 new pair = <b>${old + c + 1}</b>.`]
        : [`Tại số ${nums[j]} chưa có dãy nào hiệu ${sg(d)}. Chỉ có thêm một cặp mới ${nums[j]}, ${nums[i]}: ghi ${old ? `${old} + 1 = ` : ""}<b>${old + 1}</b>, tổng không đổi.`, `At ${nums[j]} nothing with difference ${sg(d)} is waiting. We only gain the new pair ${nums[j]}, ${nums[i]}: write ${old ? `${old} + 1 = ` : ""}<b>${old + 1}</b>; the total stays.`],
        { i, j, d, c, lines: c ? [3, 4, 5, 6, 7, 8] : [3, 4, 5, 6, 8], calc: [{ c: "g1", t: [`đang chờ c = <strong>${c}</strong>`, `waiting c = <strong>${c}</strong>`] }, { c: "g2", t: [`tổng <strong>${total}</strong>`, `total <strong>${total}</strong>`] }] });
    }
    if (n < 2) push(2, ["Không có cặp nào", "There is no pair"], ["Chỉ có một số nên không so được với số nào. Tổng vẫn là 0.", "A single number has nothing before it. The total stays 0."], { lines: [3, 4] });
    if (track && (found.length !== total || found.some((s) => s.length < 3 || s.some((x, k) => k > 1 && nums[x] - nums[s[k - 1]] !== nums[s[1]] - nums[s[0]])))) throw new Error("a listed sequence is wrong");
    push(3, [`Kết quả: ${total}`, `Result: ${total}`], total ? [`Cộng mọi lần nối thêm được <b>${total}</b> dãy. Mỗi dãy chỉ được đếm một lần: đúng lúc ta nối <b>số cuối cùng</b> của nó.`, `All the extensions add up to <b>${total}</b>. Each sequence is counted once: at the moment its <b>last number</b> is added.`] : ["Không lần nào nối được một dãy đang chờ, nên đáp án là <b>0</b>.", "No waiting sequence was ever extended, so the answer is <b>0</b>."], { lines: [9] });
    push(3, ["Chi phí", "Cost"], [`Xét mỗi cặp (j, i) một lần, ở đây là ${n * (n - 1) / 2} cặp, tra bảng băm mất trung bình O(1): thời gian <b>O(n²)</b>. Các bảng có tối đa <b>O(n²)</b> ô.`, `Each pair (j, i) is handled once, ${n * (n - 1) / 2} here, with an O(1) average hash lookup: <b>O(n²)</b> time. The maps hold at most <b>O(n²)</b> entries.`]);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi điều cần đếm “phải dài từ 3”, hãy đếm cả thứ <b>chưa đủ</b> (từ 2) làm trạng thái. Đáp án chỉ cộng lúc nó được nối dài.", "When the things to count must reach length 3, keep the <b>unfinished</b> ones (length 2) in the state as well, and add to the answer only when they grow."]);
    return { nums, answer: total, steps, found, tall: Math.max(1, ...dp.map((m) => m.size)) };
  },

  draw(st, g, { nums: own, found, tall }) {
    const { W } = g, wide = W > 900, a = st.nums || own, n = a.length, aw = wide ? 640 : W, cw = Math.min(104, (aw - 4) / n), bw = Math.min(cw - 6, 62), x0 = (aw - cw * n) / 2, X = (i) => x0 + (i + .5) * cw, y = 94, bh = 40, mw = Math.min(62, cw - 16), sg = (d) => d > 0 ? `+${d}` : d < 0 ? `−${-d}` : "0", my = y + 74, rh = 29;
    const arc = (key, j, i, d, o) => {
      const bend = 12 + 7 * (i - j), top = y - bh / 2 - 3;
      g.line("a" + key, X(j) + 5, top, X(i) - 5, top, { bend, arrow: true, w: 3, ...o });
      g.text("al" + key, (X(j) + X(i)) / 2, top - bend - 11, sg(d), { c: o.c, bold: true, size: 15 });
    };
    if (st.arcs) st.arcs.slice(1).forEach((i, k) => arc(k, st.arcs[k], i, a[i] - a[st.arcs[k]], { c: "g2" }));
    if (st.i !== undefined) arc("p", st.j, st.i, st.d, { c: st.c ? "g2" : "red" });
    a.forEach((v, i) => {
      const hot = st.i === i || st.j === i, inArc = st.arcs?.includes(i);
      g.box("n" + i, X(i), y, bw, bh, { t: String(v), size: 19, c: st.i === i ? "red" : st.j === i ? "g1" : inArc ? "g2" : "line", on: hot || inArc, fill: hot || inArc ? "tint" : "pane" });
      if (st.i === i) g.text("ti", X(i), y + 31, "i", { c: "red", bold: true, size: 16 });
      if (st.j === i) g.text("tj", X(i), y + 31, "j", { c: "g1", bold: true, size: 16 });
    });
    if (st.lost) {
      g.box("m0", X(1), my + 10, bw + 10, 26, { t: ["đủ 3: 0", "triples: 0"], size: 14, c: "line" });
      g.text("q", X(2), my + 10, ["cặp 2, 4 đâu?", "where is 2, 4?"], { size: 14, c: "red", bold: true });
    }
    const drew = st.part >= 2, ends = my + tall * rh;
    if (drew) {
      g.text("mt", aw / 2, my - 22, st.i === undefined ? ["mỗi ô dưới đây: hiệu, rồi số dãy đang chờ", "each cell: a difference, then how many wait"] : "", { size: 14 });
      a.forEach((_, i) => {
        if (!st.dp[i].length) g.box("e" + i, X(i), my + 8, mw, 24, { t: "", dash: true, r: 3 });
        st.dp[i].forEach(([d, c], r) => {
          const now = st.i === i && st.d === d, src = st.j === i && st.d === d && st.c;
          g.box(`c${i}_${d}`, X(i), my + 8 + r * rh, mw, 25, { t: `${sg(d)}: ${c}`, size: 14, r: 3, c: now ? "red" : src ? "g1" : "line", fill: now || src ? "tint" : "pane", on: now || src, bold: now });
        });
      });
      if (st.c) {
        const r1 = st.dp[st.j].findIndex(([d]) => d === st.d), r2 = st.dp[st.i].findIndex(([d]) => d === st.d);
        g.line("flow", X(st.j) + mw / 2 + 1, my + 8 + r1 * rh, X(st.i) - mw / 2 - 2, my + 8 + r2 * rh, { c: "g1", arrow: true, w: 3, dash: true, layer: 2, dim: st.i - st.j > 1 });
      }
    }
    // Every sequence found so far, written out; the newest are thick.
    const fx = wide ? 690 : 2, fw = wide ? W - fx - 4 : W - 4, fy = wide ? 66 : ends + 22;
    let px = fx, py = fy + 28, low = py;
    if (drew) g.text("ft", fx, fy, [`Dãy đã đếm: ${st.total}`, `Sequences counted: ${st.total}`], { a: "start", bold: true, c: "g2", size: 15 });
    found.forEach((s, k) => {
      const t = s.map((x) => own[x]).join(" "), w = t.length * 7.6 + 16;
      if (px + w > fx + fw) { px = fx; py += 30; }
      if (drew && k < st.found) { const fresh = st.c && k >= st.found - st.c; g.box("f" + k, px + w / 2, py, w, 25, { t, size: 15, c: "g2", fill: "tint", on: fresh, from: fresh ? [X(st.i), y] : undefined }); }
      px += w + 6; low = py;
    });
    g.text("floor", 0, Math.max(ends, low) + 10, "");
  },
};
