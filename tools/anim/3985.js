const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3985, Palindromic Subarray Sum. All values are positive, so only the widest palindrome around each centre matters; Manacher copies widths through a mirror and extends just past the known right edge, and prefix sums price each one. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a Manacher algorithm visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[3, 1, 3, 1, 3, 8, 8]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 3, 2, 1, 5, 6]] },
    same: { name: ["Các số giống nhau", "All the same"], input: [[4, 4, 4, 4, 4]] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 3), a = Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 9)), r = 1 + Math.floor(Math.random() * 2), c = r + Math.floor(Math.random() * (n - 2 * r - 1)), e = Math.random() < .5 ? 1 : 0;
    for (let d = 1; d <= r; d++) if (c + d + (e ? 0 : 0) < n && c - d + e >= 0) a[c + d] = a[c - d + e];
    return [a];
  },
  code: [
    ["t = nums xen kẽ với vạch ngăn", "t = nums with a bar between every two"],
    "for i in range(len(t)):",
    "    if i < right:",
    ["        # chép qua gương, không vượt mép phải", "        # copy from the mirror, up to the right edge"],
    "        r[i] = min(right - i, r[2 * center - i])",
    ["    while hai đầu còn bằng nhau: r[i] += 1", "    while both ends match: r[i] += 1"],
    "    if i + r[i] > right: center, right = i, i + r[i]",
    ["    best = max(best, tổng của đoạn quanh i)", "    best = max(best, sum of the stretch around i)"],
    "return best",
  ],

  record([nums]) {
    const n = nums.length, steps = [], t = [-1]; for (const v of nums) t.push(v, -1); const m = t.length, P = [0]; for (const v of nums) P.push(P[P.length - 1] + v);
    const r = Array(m).fill(0), log = [], sumOf = (i, k) => P[(i + k) / 2] - P[(i - k) / 2]; let c = 0, R = 0, answer = 0, top = 0, tested = 0;
    for (let i = 0; i < m; i++) { const e = { i, c, R, mir: -1, know: 0, ext: 0 }; if (i < R) { e.mir = 2 * c - i; e.far = r[e.mir]; r[i] = Math.min(R - i, r[e.mir]); e.know = r[i]; } while (i - r[i] - 1 >= 0 && i + r[i] + 1 < m && t[i - r[i] - 1] === t[i + r[i] + 1]) { r[i]++; tested++; } e.ext = r[i] - e.know; if (i + r[i] > R) { c = i; R = i + r[i]; } e.len = r[i]; e.sum = sumOf(i, r[i]); if (e.sum > answer) { answer = e.sum; top = i; } e.best = answer; e.top = top; e.nc = c; e.nR = R; e.all = r.slice(0, i + 1); if (m <= 60) log.push(e); }
    if (n <= 80) { let b = 0; for (let i = 0; i < n; i++) for (let j = i; j < n; j++) { let ok = true; for (let x = i, y = j; x < y; x++, y--) if (nums[x] !== nums[y]) { ok = false; break; } if (ok) b = Math.max(b, P[j + 1] - P[i]); } if (b !== answer) throw new Error("the mirror trick differs from testing every stretch"); }
    const longest = r.reduce((a, x, i) => x > r[a] || x === r[a] && sumOf(i, x) > sumOf(a, r[a]) ? i : a, 0), ls = sumOf(longest, r[longest]), seg = (i) => nums.slice((i - r[i]) / 2, (i + r[i]) / 2).join(", "), es = (x) => (x === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, chip = (v) => [{ c: "g2", t: [`Tổng lớn nhất: <strong>${v}</strong>`, `Largest sum: <strong>${v}</strong>`] }], span = (i, k = r[i]) => [i - k, i + k];

    push(0, ["Đoạn đọc xuôi ngược như nhau", "Stretches that read the same both ways"], [`Tìm một đoạn liền nhau <b>đối xứng</b> có tổng lớn nhất. Mọi số đều dương. Một số đứng riêng cũng là đối xứng.`, "Find a <b>palindromic</b> stretch of neighbours with the largest sum. All numbers are positive. A single number is a palindrome too."], {});
    push(0, [`Tổng lớn nhất: ${answer}`, `Largest sum: ${answer}`], [`Đoạn (${seg(top)}) đối xứng và có tổng <b>${answer}</b>.`, `The stretch (${seg(top)}) is a palindrome and sums to <b>${answer}</b>.`], { good: span(top) });
    push(1, ["Lấy đoạn đối xứng dài nhất?", "Take the longest palindrome?"], ls < answer ? [`Đoạn dài nhất là (${seg(longest)}) nhưng tổng chỉ <b>${ls}</b>. Đoạn ngắn hơn (${seg(top)}) được <b>${answer}</b>. Phải xét <b>mọi tâm</b>.`, `The longest is (${seg(longest)}), yet it sums to only <b>${ls}</b>. The shorter (${seg(top)}) gives <b>${answer}</b>. We must look at <b>every centre</b>.`] : [`Ở đây đoạn dài nhất tình cờ cũng có tổng lớn nhất. Nhưng chỉ cần thêm một số thật lớn đứng riêng là cách này sai: phải xét <b>mọi tâm</b>.`, `Here the longest one happens to have the largest sum. But one huge number standing alone would break this: we must look at <b>every centre</b>.`], { bad: ls < answer ? span(longest) : undefined, good: ls < answer ? undefined : span(top) });
    push(1, ["Nở ra từ từng tâm?", "Expand from every centre?"], ["Với 100.000 số giống hệt nhau, nở từ từng tâm mất khoảng <b>5 tỉ</b> lần so. Quá chậm.", "With 100,000 equal numbers, expanding from every centre takes about <b>5 billion</b> comparisons. Too slow."], {});
    push(2, ["Mỗi tâm chỉ cần đoạn dài nhất", "Each centre needs only its longest"], ["Số nào cũng dương nên nở rộng thêm thì tổng <b>chỉ tăng</b>. Chèn vạch ngăn giữa các số để tâm nằm ở số (độ dài lẻ) hay ở vạch (độ dài chẵn) đều xử lý như nhau.", "Every number is positive, so widening <b>only adds</b>. Put bars between the numbers, so that centres on a number (odd length) and on a bar (even length) work the same way."], { lens: [], lines: [0] });
    push(2, ["Soi gương để khỏi so lại", "Use a mirror to skip work"], ["Giữ đoạn đối xứng <b>vươn xa nhất về bên phải</b> (tím). Bên trong nó, nửa phải là ảnh gương của nửa trái, nên tâm i có sẵn kết quả ở <b>chỗ đối diện</b>. Chỉ phải so thêm phần vượt quá mép phải.", "Keep the palindrome that <b>reaches farthest right</b> (purple). Inside it the right half mirrors the left, so centre i already has its answer at the <b>opposite place</b>. Only what goes past the right edge needs comparing."], { lens: [], lines: [2, 3, 4] });
    for (const e of log.slice(1, -1)) {
      const { i } = e, bar = i % 2 === 0, L = Math.max(0, e.know), inside = e.mir >= 0;
      push(2, [bar ? `Tâm ở vạch ${i / 2}: dài ${e.len}` : `Tâm ở số ${t[i]}: dài ${e.len}`, bar ? `Centre on bar ${i / 2}: length ${e.len}` : `Centre on ${t[i]}: length ${e.len}`], inside ? e.far < e.R - i ? [`Chỗ đối diện dài ${e.far}, nằm gọn trong vùng tím. Chép luôn <b>${e.len}</b>, không cần so.`, `The opposite place has length ${e.far}, well inside the purple zone. Copy <b>${e.len}</b> with no comparing.`] : [`Chỗ đối diện dài ${e.far}, chạm hoặc vượt mép, nên chỉ chắc <b>${e.know}</b>. So tiếp ra ngoài mép: ${e.ext ? `thêm được ${e.ext}, thành <b>${e.len}</b>` : "không thêm được"}.${e.len ? ` Tổng ${e.sum}.` : ""}`, `The opposite place has length ${e.far}, reaching the edge or beyond, so only <b>${e.know}</b> is certain. Compare past the edge: ${e.ext ? `${e.ext} more, giving <b>${e.len}</b>` : "nothing more"}.${e.len ? ` Sum ${e.sum}.` : ""}`] : [`Chưa có vùng tím che chỗ này, nên so từ đầu: ${e.len ? `dài <b>${e.len}</b>, tổng ${e.sum}` : "hai bên khác nhau, dài <b>0</b>"}.`, `No purple zone covers this place, so compare from scratch: ${e.len ? `length <b>${e.len}</b>, sum ${e.sum}` : "the two sides differ, length <b>0</b>"}.`], { at: i, zone: e.R > 0 && inside ? [2 * e.c - e.R, e.R] : undefined, mir: e.mir, good: e.len ? span(i, e.len) : undefined, lens: e.all, calc: chip(e.best), lines: inside ? e.far < e.R - i ? [1, 2, 3, 4, 7] : [1, 2, 3, 4, 5, 6, 7] : [1, 5, 6, 7] });
    }
    push(3, [`Tổng lớn nhất: ${answer}`, `Largest sum: ${answer}`], [`Đoạn (${seg(top)}), tổng <b>${answer}</b>. Tổng từng đoạn tính ngay bằng tổng dồn.`, `The stretch (${seg(top)}), with sum <b>${answer}</b>. Running totals give each sum at once.`], { good: span(top), lens: r, calc: chip(answer), lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi lần so thành công đẩy mép phải tiến lên, mà mép chỉ đi tới. Vì vậy tổng cộng <b>O(n)</b>, bộ nhớ O(n).", "Every successful comparison pushes the right edge forward, and it never moves back. So the total is <b>O(n)</b>, with O(n) memory."], { good: span(top), lens: r });
    push(3, ["Điều nên nhớ", "What to remember"], ["Số dương thì đoạn dài hơn quanh cùng một tâm luôn tốt hơn. Muốn biết độ dài lớn nhất ở <b>mọi tâm</b> trong thời gian tuyến tính, hãy dùng <b>Manacher</b>.", "With positive numbers, longer around the same centre is always better. To get the longest at <b>every centre</b> in linear time, use <b>Manacher</b>."], { good: span(top), lens: r });
    return { nums, n, m, r, answer, steps };
  },

  draw(st, g, { nums, n, m }) {
    const { W } = g, side = W >= 640, c = Math.min(side ? 36 : 24, (W - 10) / m), X = (p) => W / 2 + (p - (m - 1) / 2) * c, y = 78, B = Math.min(40, 2 * c - 8), zone = (key, [a, b], h, col, dash) => g.box(key, (X(a) + X(b)) / 2, y, (b - a) * c + 6, h, { c: col, fill: "tint", dash, r: 9, layer: 0 });
    if (st.zone) zone("zone", st.zone, 74, "g3", true);
    if (st.good) zone("good", st.good, 56, "g2"); if (st.bad) zone("good", st.bad, 56, "red");
    for (let p = 0; p < m; p += 2) g.line("bar" + p, X(p), y - 17, X(p), y + 17, { c: st.at === p ? "g1" : st.mir === p ? "g3" : "line", w: st.at === p || st.mir === p ? 4 : 2, layer: 1 });
    nums.forEach((v, i) => { const p = 2 * i + 1, on = st.at === p, mi = st.mir === p, hit = st.good && p > st.good[0] && p < st.good[1]; g.box("n" + i, X(p), y, B, B, { t: v, size: Math.min(18, B * 1.7 / String(v).length * .9), bold: true, r: 7, c: on ? "g1" : mi ? "g3" : hit ? "g2" : st.bad && p > st.bad[0] && p < st.bad[1] ? "red" : "g0", fill: on || mi ? "solid" : "pane", layer: 1 }); });
    if (st.mir >= 0) { g.line("mr", X(st.mir) + 2, y - 42, X(st.at) - 2, y - 42, { c: "g3", w: 2.5, bend: Math.min(24, 6 + (st.at - st.mir) * 2), arrow: true }); }
    if (st.lens) {
      for (let p = 0; p < m; p++) { const v = st.lens[p], on = st.at === p; g.box("l" + p, X(p), y + 62, c - 2, 24, { t: v ?? "", size: Math.min(15, c * .75), bold: on, r: 4, c: on ? "g1" : st.mir === p ? "g3" : v === undefined ? "line" : v ? "g2" : "line", fill: on ? "solid" : v || st.mir === p ? "tint" : "pane" }); }
      g.text("cap", W / 2, y + 92, ["đoạn đối xứng dài nhất quanh mỗi tâm", "longest palindrome around each centre"], { size: side ? 14 : 13, c: "soft" });
      if (st.mir >= 0) g.text("cap2", W / 2, y + 112, ["tím: vùng đã biết và chỗ đối diện", "purple: the known zone and mirror place"], { size: side ? 14 : 13, c: "g3" });
    }
    g.text("floor", 0, y + 116, "");
  },
};
