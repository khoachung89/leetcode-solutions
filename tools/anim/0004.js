const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4, Median of Two Sorted Arrays. Two rows of numbers slide past a fixed cut line while binary search looks for the split whose left half holds the smaller numbers. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like an algorithm visualizer.",
  limit: 90,
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 3, 5, 8, 20, 21], [6, 7, 9, 12, 15, 18, 24]] },
    even: { name: ["Tổng chẵn", "Even total"], input: [[1, 4, 7], [2, 3, 5, 6, 8]] },
    edge: { name: ["Cắt ở mép", "Cut at the edge"], input: [[1, 2, 3], [4, 5, 6, 7]] },
  },
  random() {
    const list = (n) => Array.from({ length: n }, () => 1 + Math.floor(Math.random() * 40)).sort((a, b) => a - b);
    return [list(3 + Math.floor(Math.random() * 4)), list(4 + Math.floor(Math.random() * 4))];
  },
  code: [
    ["a, b = mảng ngắn, mảng dài", "a, b = shorter array, longer array"],
    "half = (m + n + 1) // 2",
    "lo, hi = 0, m",
    "while lo <= hi:",
    "    i = (lo + hi) // 2",
    "    j = half - i",
    "    if a[i-1] <= b[j] and b[j-1] <= a[i]:",
    "        if (m + n) % 2: return max(a[i-1], b[j-1])",
    "        return (max(a[i-1], b[j-1]) + min(a[i], b[j])) / 2",
    "    if a[i-1] > b[j]: hi = i - 1",
    "    else:             lo = i + 1",
  ],

  record([x, y]) {
    const [a, b] = x.length > y.length ? [y, x] : [x, y], m = a.length, n = b.length, total = m + n, half = (total + 1) >> 1;
    const all = [...a.map((v, k) => ({ v, id: "a" + k })), ...b.map((v, k) => ({ v, id: "b" + k }))].sort((p, q) => p.v - q.v);
    const mids = total % 2 ? [half - 1] : [half - 1, half], plainMedian = mids.reduce((s, k) => s + all[k].v, 0) / mids.length;
    const steps = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, view: "rows", ...extra });
    const show = (v) => v === Infinity ? "+∞" : v === -Infinity ? "−∞" : String(v);

    push(0, ["Hai mảng đã sắp xếp", "Two sorted arrays"], [`Mảng A có ${m} số, mảng B có ${n} số, mỗi mảng đều tăng dần. Hãy tìm <b>trung vị</b> của tất cả ${total} số gộp lại.`, `Array A has ${m} numbers and array B has ${n}, each in ascending order. Find the <b>median</b> of all ${total} numbers taken together.`]);
    push(0, ["Trung vị là số đứng giữa", "The median sits in the middle"], total % 2
      ? [`Nếu gộp và sắp xếp lại, số chính giữa là <b>${plainMedian}</b>: mỗi bên của nó có ${half - 1} số.`, `If we merge and sort them, the middle number is <b>${plainMedian}</b>, with ${half - 1} numbers on each side.`]
      : [`Tổng số phần tử chẵn nên có hai số đứng giữa: ${all[mids[0]].v} và ${all[mids[1]].v}. Trung vị là trung bình cộng: <b>${plainMedian}</b>.`, `The total is even, so two numbers share the middle: ${all[mids[0]].v} and ${all[mids[1]].v}. The median is their average: <b>${plainMedian}</b>.`], { view: "merged", count: total, mids });
    push(0, ["Đề bài đòi nhanh hơn thế", "The task wants it faster"], ["Phải chạy trong thời gian <b>O(log(m + n))</b>, nên không được phép đi qua từng số một.", "It must run in <b>O(log(m + n))</b> time, so we may not visit the numbers one by one."]);

    push(1, ["Cách dễ nghĩ: trộn hai mảng", "The obvious way: merge"], ["Luôn lấy số nhỏ hơn ở đầu hai mảng, cho tới khi chạm giữa.", "Keep taking the smaller front number until we reach the middle."], { view: "merged", count: 0 });
    const stops = [Math.ceil(half / 2), half + (total % 2 ? 0 : 1)].filter((c, k, s) => c > 0 && s.indexOf(c) === k);
    for (const c of stops) push(1, c === stops.at(-1) ? ["Đúng, nhưng chậm", "Correct, but slow"] : ["Lấy từng số một", "One number at a time"], c === stops.at(-1)
      ? [`Mất <b>${c} lượt lấy</b> cho ${total} số. Với hai triệu số thì mất khoảng một triệu lượt: O(m + n), không đạt yêu cầu.`, `That took <b>${c} picks</b> for ${total} numbers. Two million numbers would take about a million: O(m + n), which is not allowed.`]
      : [`Đã lấy ${c} số. Mỗi lượt chỉ tiến được đúng một bước.`, `${c} taken so far. Each pick moves us just one place.`], { view: "merged", count: c, mids: c === stops.at(-1) ? mids : [] });
    push(1, ["Chỉ cần biết chỗ cắt", "Only the cut matters"], [`Trung vị chia các số thành nửa nhỏ và nửa lớn. Lấy <b>i</b> số đầu của A thì phải lấy <b>j = ${half} − i</b> số đầu của B. Vậy chỉ còn một ẩn: i.`, `The median splits the numbers into a small half and a large half. Taking the first <b>i</b> of A forces the first <b>j = ${half} − i</b> of B. Only one unknown is left: i.`], { view: "cut", i: Math.min(1, m), j: half - Math.min(1, m), lo: 0, hi: m });

    push(2, ["Chuẩn bị", "Set up"], [`Tìm nhị phân trên mảng ngắn A. i có thể từ 0 tới ${m}: mỗi chấm dưới A là một chỗ cắt có thể. Nửa trái luôn có ${half} số.`, `Binary search on the shorter array A. i can be 0 to ${m}: each dot under A is a possible cut. The left half always holds ${half} numbers.`], { lines: [0, 1, 2], dots: true, lo: 0, hi: m });
    let lo = 0, hi = m, answer = 0;
    while (lo <= hi) {
      const i = (lo + hi) >> 1, j = half - i, base = { view: "cut", i, j, lo, hi, dots: true };
      const aL = i ? a[i - 1] : -Infinity, aR = i < m ? a[i] : Infinity, bL = j ? b[j - 1] : -Infinity, bR = j < n ? b[j] : Infinity;
      push(2, [`Thử cắt A sau ${i} số`, `Try cutting A after ${i}`], [`i nằm giữa ${lo} và ${hi} nên i = <b>${i}</b>. Khi đó j = ${half} − ${i} = <b>${j}</b>. Hai hàng trượt để chỗ cắt nằm trên cùng một đường.`, `The middle of ${lo} and ${hi} gives i = <b>${i}</b>, so j = ${half} − ${i} = <b>${j}</b>. Both rows slide until their cuts line up.`], { ...base, lines: [3, 4, 5] });
      const ok1 = aL <= bR, ok2 = bL <= aR;
      const calc = [{ c: ok1 ? "g2" : "red", t: `${show(aL)} ≤ ${show(bR)} <strong>${ok1 ? "✓" : "✗"}</strong>` }, { c: ok2 ? "g2" : "red", t: `${show(bL)} ≤ ${show(aR)} <strong>${ok2 ? "✓" : "✗"}</strong>` }];
      const look = { ...base, ok1, ok2, calc };
      if (ok1 && ok2) {
        const left = Math.max(aL, bL), right = Math.min(aR, bR);
        answer = total % 2 ? left : (left + right) / 2;
        push(2, ["Cắt đúng chỗ", "The right cut"], ["Cả hai phép so chéo đều đúng: <b>mọi số bên trái ≤ mọi số bên phải</b>.", "Both cross checks hold: <b>everything on the left ≤ everything on the right</b>."], { ...look, lines: [6] });
        const win = [aL === left && i ? "a" + (i - 1) : "b" + (j - 1)];
        if (total % 2 === 0) win.push(aR === right && i < m ? "a" + i : "b" + j);
        push(2, ["Đọc trung vị ngay tại vết cắt", "Read the median at the cut"], total % 2
          ? [`Tổng lẻ: trung vị là số lớn nhất của nửa trái, max(${show(aL)}, ${show(bL)}) = <b>${answer}</b>.`, `Odd total: the median is the largest number on the left, max(${show(aL)}, ${show(bL)}) = <b>${answer}</b>.`]
          : [`Tổng chẵn: lấy trung bình của số lớn nhất bên trái và số nhỏ nhất bên phải: (${left} + ${right}) / 2 = <b>${answer}</b>.`, `Even total: average the largest on the left and the smallest on the right: (${left} + ${right}) / 2 = <b>${answer}</b>.`], { ...base, win, lines: [total % 2 ? 7 : 8] });
        steps.end = { ...base, win };
        break;
      }
      if (!ok1) {
        push(2, ["Lấy của A quá nhiều", "Too many from A"], [`${aL} đang ở bên trái nhưng lại lớn hơn ${show(bR)} ở bên phải. Phải lấy ít hơn từ A: <b>bỏ mọi i ≥ ${i}</b>.`, `${aL} is on the left yet larger than ${show(bR)} on the right. Take fewer from A: <b>drop every i ≥ ${i}</b>.`], { ...look, hi: i - 1, lines: [9] });
        hi = i - 1;
      } else {
        push(2, ["Lấy của A quá ít", "Too few from A"], [`${bL} đang ở bên trái nhưng lại lớn hơn ${show(aR)} ở bên phải. Phải lấy nhiều hơn từ A: <b>bỏ mọi i ≤ ${i}</b>.`, `${bL} is on the left yet larger than ${show(aR)} on the right. Take more from A: <b>drop every i ≤ ${i}</b>.`], { ...look, lo: i + 1, lines: [10] });
        lo = i + 1;
      }
    }
    if (answer !== plainMedian) throw new Error("recorded run differs from the plain merge");
    const tries = steps.filter((s) => s.lines && s.lines.includes(5)).length;
    push(3, ["Xong", "Done"], [`Trung vị là <b>${answer}</b>. Chỉ thử ${tries} chỗ cắt, không phải trộn ${total} số.`, `The median is <b>${answer}</b>. We tried only ${tries} cut${tries > 1 ? "s" : ""} instead of merging ${total} numbers.`], steps.end);
    push(3, ["Chi phí", "Cost"], ["Mỗi lần thử loại một nửa số chỗ cắt còn lại: thời gian <b>O(log(min(m, n)))</b>, bộ nhớ O(1).", "Each try discards half of the remaining cuts: <b>O(log(min(m, n)))</b> time, O(1) memory."], steps.end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đừng tìm con số, hãy <b>tìm chỗ cắt</b>. Khi kiểm tra một chỗ cắt cho biết phải đi sang trái hay phải, tìm nhị phân dùng được.", "Do not search for the number, <b>search for the cut</b>. When checking a cut tells you to go left or right, binary search applies."], steps.end);
    const cuts = steps.filter((s) => s.view === "cut");
    // The most cells any step hangs on one side of the cut: decides how large the cells can be.
    const reach = Math.max(...cuts.flatMap((s) => [s.i, m - s.i, s.j, n - s.j]), Math.ceil(n / 2));
    return { a, b, m, n, half, all, reach, answer, steps };
  },

  draw(s, g, { a, b, m, n, all, reach }) {
    const { W } = g, rows = [["a", a, "g0"], ["b", b, "g1"]];
    const pitch = Math.min(58, (W / 2 - 18) / reach), c = pitch - Math.max(3, pitch * .1), gap = Math.min(16, pitch * .25);
    const yOf = { a: 58, b: 58 + c + 62 }, mid = W / 2, low = yOf.b + c / 2 + 34, size = Math.min(22, c * .5);
    const cut = s.view === "cut", merged = s.view === "merged", at = { a: s.i, b: s.j };
    const inLeft = {};
    all.forEach((e, k) => { inLeft[e.id] = k; });
    for (const [name, list, color] of rows) {
      const left = (k) => cut ? mid + (k - at[name]) * pitch + (k < at[name] ? -gap : gap) + pitch / 2 : mid + (k - list.length / 2 + .5) * pitch;
      g.text("name" + name, 0, yOf[name] - c / 2 - 14, name.toUpperCase(), { c: color, bold: true, size: 17, a: "start" });
      list.forEach((v, k) => {
        const id = name + k, place = inLeft[id];
        const o = { t: v, c: color, size, fill: "pane" };
        let x = left(k), y = yOf[name];
        if (cut) Object.assign(o, k < at[name] ? { fill: "tint" } : {});
        if (merged && place < s.count) {
          const p = Math.min(56, (W - 4) / all.length);
          x = mid + (place - all.length / 2 + .5) * p; y = low + 16 + c / 2;
          g.box("was" + id, left(k), yOf[name], c, c, { t: v, c: color, size, dim: true, layer: 0 });
          Object.assign(o, { fill: "tint", from: [left(k), yOf[name]], on: s.mids?.includes(place), size: Math.min(20, p * .5) });
          if (s.mids?.includes(place)) Object.assign(o, { fill: "solid", c: "red" });
          g.box(id, x, y, p - 3, c, o);
          return;
        }
        if (s.win?.includes(id)) Object.assign(o, { fill: "solid", c: "red", pop: true });
        const bad = s.ok1 === false && (id === "a" + (s.i - 1) || id === "b" + s.j) || s.ok2 === false && (id === "b" + (s.j - 1) || id === "a" + s.i);
        const edge = s.ok1 !== undefined && (k === at[name] - 1 || k === at[name]);
        if (edge) o.on = true;
        if (bad) o.c = "red";
        g.box(id, x, y, c, c, o);
      });
      if (s.dots || cut) {
        const size = list.length, atX = (p) => cut ? mid + (p - at[name]) * pitch + (p < at[name] ? -gap : p > at[name] ? gap : 0) : mid + (p - size / 2) * pitch;
        if (name === "a") for (let p = 0; p <= size; p++) {
          const inside = p >= s.lo && p <= s.hi, here = cut && p === s.i;
          g.box("dot" + p, atX(p), yOf.a + c / 2 + 13, here ? 13 : 9, here ? 13 : 9, { r: 7, c: here ? "red" : inside ? "g0" : "line", fill: inside || here ? "solid" : "pane", dim: !inside && !here && .7 });
        }
      }
    }
    if (cut) {
      g.line("cut", mid, 22, mid, low - 14, { c: "red", w: 3, layer: 0 });
      g.text("cutL", mid - 14, 10, ["nửa trái (nhỏ)", "left half (small)"], { a: "end", size: 14 });
      g.text("cutR", mid + 14, 10, ["nửa phải (lớn)", "right half (large)"], { a: "start", size: 14 });
      g.text("ij", mid, low, `i = ${s.i},  j = ${s.j}`, { c: "red", bold: true, size: 16 });
      if (s.ok1 !== undefined) {
        const L = mid - gap - pitch / 2, R = mid + gap + pitch / 2, top = yOf.a + c / 2 + 2, bot = yOf.b - c / 2 - 2;
        g.line("x1", L, top, R, bot, { c: s.ok1 ? "g2" : "red", w: 4 });
        g.line("x2", R, top, L, bot, { c: s.ok2 ? "g2" : "red", w: 4 });
        for (const [key, name, side, on] of [["ia", "a", -1, s.i === 0], ["ib", "a", 1, s.i === m], ["ja", "b", -1, s.j === 0], ["jb", "b", 1, s.j === n]])
          if (on) g.box(key, side < 0 ? L : R, yOf[name], c, c, { t: side < 0 ? "−∞" : "+∞", dash: true, fill: "none", c: "soft", size: size * .8 });
      }
    }
    if (merged) g.text("mline", mid, low + 2, ["gộp lại theo thứ tự", "merged in order"], { size: 14 });
    g.text("floor", 0, low + 16 + c, "", {});
  },
};
