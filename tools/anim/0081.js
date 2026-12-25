const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 81, Search in Rotated Sorted Array II. The array stands as bars with the target as a level line. Each look at the middle finds the sorted half, and when both ends equal the middle, both ends are dropped. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[5, 5, 5, 5, 5, 5, 7, 9, 1, 3, 5], 3] },
    worst: { name: ["Trường hợp chậm", "The slow case"], input: [[1, 1, 1, 1, 1, 1, 1, 3, 1], 3] },
    none: { name: ["Không có số cần tìm", "Target missing"], input: [[4, 5, 6, 6, 7, 0, 1, 2, 4, 4], 3] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n), n = 6 + R(6), a = [];
    for (let v = R(4); a.length < n; v += Math.random() < .55 ? 0 : 1 + R(4)) a.push(v);
    const cut = R(n), r = [...a.slice(cut), ...a.slice(0, cut)];
    return [r, Math.random() < .65 ? r[R(n)] : R(14)];
  },
  code: [
    "lo, hi = 0, len(nums) - 1",
    "while lo <= hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] == target: return True",
    "    if nums[lo] == nums[mid] == nums[hi]:",
    ["        lo += 1; hi -= 1  # chưa biết gì, bỏ hai đầu", "        lo += 1; hi -= 1  # no clue: drop both ends"],
    ["    elif nums[lo] <= nums[mid]:  # nửa trái đã sắp xếp", "    elif nums[lo] <= nums[mid]:  # left half is sorted"],
    "        if nums[lo] <= target < nums[mid]: hi = mid - 1",
    "        else: lo = mid + 1",
    ["    else:  # nửa phải đã sắp xếp", "    else:  # right half is sorted"],
    "        if nums[mid] < target <= nums[hi]: lo = mid + 1",
    "        else: hi = mid - 1",
    "return False",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], s = (v) => String(v).replace("-", "−"), T = s(target), brk = nums.findIndex((v, k) => k && v < nums[k - 1]), pl = (x, w) => `${x} ${w}${x === 1 ? "" : "s"}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: nums, lo: 0, hi: n - 1, line: target, ...extra });
    push(0, brk > 0 ? ["Mảng tăng dần đã bị xoay", "A sorted array, rotated"] : ["Mảng tăng dần, có thể bị xoay", "A sorted array, maybe rotated"], [`${n} số xếp từ nhỏ tới lớn, rồi đoạn đầu ${brk > 0 ? "bị chuyển ra sau" : "có thể bị chuyển ra sau; ở đây không thấy chỗ gãy"}. Khác bài 33: <b>có thể có số trùng nhau</b>.`, `${n === 1 ? "One number" : `${n} numbers`} in rising order, then the front part ${brk > 0 ? "was moved to the back" : "may have been moved to the back; here no break shows"}. Unlike problem 33, <b>numbers may repeat</b>.`], { brk, line: undefined });
    push(0, [`Có số ${T} trong mảng không?`, `Is ${T} in the array?`], [`Chỉ cần trả về <b>true hoặc false</b>. Đường ngang đứt nét là độ cao của ${T}. Ta không được cho biết chỗ gãy.`, `Just return <b>true or false</b>. The dashed line marks the height of ${T}. We are not told where the break is.`]);

    const demo = [1, 3, 1, 1, 1], other = [1, 1, 1, 3, 1];
    push(1, ["Dùng lại cách của bài 33?", "Reuse the answer to problem 33?"], ["Ví dụ nhỏ, tìm 3. Đầu trái 1 ≤ giữa 1, nên ta tin nửa trái <b>đã sắp xếp</b> từ 1 tới 1, không thể có 3, và đi sang phải. <b>Mất số 3</b>!", "A small case, looking for 3. Left end 1 ≤ middle 1, so we trust the left half to be <b>sorted</b> from 1 to 1, with no 3 in it, and go right. <b>The 3 is lost</b>!"], { a: demo, line: 3, mid: 2, lo: 3, hi: 4, lost: 1, small: true });
    push(1, ["Ba số giống nhau không nói gì", "Three equal numbers say nothing"], ["Mảng này cũng có đầu trái, giữa, đầu phải <b>đều bằng 1</b>, nhưng số 3 lại nằm bên kia. Nhìn ba ô đó thì <b>không thể biết</b> nên đi hướng nào.", "This array also has <b>1 at the left end, the middle and the right end</b>, but its 3 is on the other side. From those three cells we <b>cannot tell</b> which way to go."], { a: other, line: 3, mid: 2, lo: 0, hi: 4, three: true, small: true });

    push(2, ["Không biết thì bỏ hai đầu", "No clue? Drop both ends"], [`Khi cả ba bằng nhau mà giữa không phải số cần tìm, thì hai đầu <b>cũng không phải</b>. Bỏ chúng đi là an toàn, rồi xét lại.`, `If all three are equal and the middle is not the target, <b>neither are the ends</b>. Dropping them is safe; then look again.`], { a: other, line: 3, mid: 2, lo: 1, hi: 3, drop: [0, 4], small: true, lines: [4, 5] });
    push(2, ["Còn lại thì như bài 33", "Otherwise as in problem 33"], ["Nếu không phải cả ba bằng nhau, có <b>một nửa chắc chắn đã sắp xếp</b>. Hai đầu của nửa đó cho biết số cần tìm có thể nằm trong đó không.", "If the three are not all equal, <b>one half is surely sorted</b>. The two ends of that half tell whether the target can be inside."], { rule: -1, lines: [0, 4, 6, 9] });
    let lo = 0, hi = n - 1, turn = 0, answer = false, found = -1, blind = 0, folded = 0;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1, m = nums[mid], L = nums[lo], H = nums[hi], same = L === m && m === H, left = L <= m, view = { mid, turn: ++turn, vals: [s(L), s(m), s(H)] };
      if (m === target) { answer = true; found = mid; push(2, [`Lần ${turn}: giữa là ${s(m)}`, `Look ${turn}: the middle is ${s(m)}`], [`Ô ${mid} đúng là số cần tìm. <b>Dừng ngay</b>.`, `Cell ${mid} is the target. <b>Stop here</b>.`], { ...view, lo, hi, found, lines: [1, 2, 3] }); break; }
      const far = steps.length > 32;
      if (!far) push(2, [`Lần ${turn}: giữa là ${s(m)}`, `Look ${turn}: the middle is ${s(m)}`], lo === hi ? [`Chỉ còn ô ${lo}, và ${s(m)} <b>không phải ${T}</b>.`, `Only cell ${lo} is left, and ${s(m)} is <b>not ${T}</b>.`] : [`Còn ô ${lo} tới ${hi}, ô giữa là ${mid}. ${s(m)} không phải ${T}. So đầu trái, giữa, đầu phải: <b>${s(L)}, ${s(m)}, ${s(H)}</b>.`, `Cells ${lo} to ${hi} are left; the middle is ${mid}. ${s(m)} is not ${T}. Compare left end, middle, right end: <b>${s(L)}, ${s(m)}, ${s(H)}</b>.`], { ...view, lo, hi, rule: -1, lines: [1, 2, 3] });
      else folded++;
      if (same) {
        blind++;
        const drop = lo === hi ? [lo] : [lo, hi];
        lo++; hi--;
        if (!far) push(2, drop.length > 1 ? ["Cả ba bằng nhau: bỏ hai đầu", "All three equal: drop both ends"] : ["Bỏ ô cuối cùng này", "Drop this last cell"], drop.length > 1 ? [`Không biết nửa nào đã sắp xếp. Nhưng hai đầu cũng bằng ${s(m)}, không phải ${T}, nên bỏ ô ${drop[0]} và ô ${drop[1]}. Lần này chỉ bớt <b>2 ô</b>.`, `We cannot tell which half is sorted. But both ends are ${s(m)} as well, not ${T}, so drop cells ${drop[0]} and ${drop[1]}. This look removes only <b>2 cells</b>.`] : ["Không còn ô nào để xem.", "No cells are left to look at."], { ...view, lo, hi, drop, rule: 0, lines: [4, 5] });
      } else {
        const half = left ? [lo, mid] : [mid, hi], p = nums[half[0]], q = nums[half[1]], inside = left ? p <= target && target < q : p < target && target <= q, was = hi - lo + 1;
        if (left === inside) hi = mid - 1; else lo = mid + 1;
        const now = Math.max(0, hi - lo + 1), gone = was - now, test = left ? `${s(p)} ≤ ${T} &lt; ${s(q)}` : `${s(p)} &lt; ${T} ≤ ${s(q)}`;
        if (!far) push(2, left ? ["Nửa trái đã sắp xếp", "The left half is sorted"] : ["Nửa phải đã sắp xếp", "The right half is sorted"], [
          `${left ? `${s(L)} ≤ ${s(m)}` : `${s(L)} > ${s(m)}`}. Hỏi: ${test}? <b>${inside ? "Đúng" : "Sai"}</b>, nên ${now ? `đi sang ${left === inside ? "trái" : "phải"}, bỏ ${gone} ô.` : "không còn ô nào để tìm."}`,
          `${left ? `${s(L)} ≤ ${s(m)}` : `${s(L)} > ${s(m)}`}. Ask: ${test}? <b>${inside ? "Yes" : "No"}</b>, so ${now ? `go ${left === inside ? "left" : "right"} and drop ${pl(gone, "cell")}.` : "no cells are left to search."}`], { ...view, lo, hi, half, rule: left ? 1 : 2, lines: left ? [6, inside ? 7 : 8] : [9, inside ? 10 : 11] });
      }
    }
    if (folded && !answer) push(2, ["Tua nhanh", "Fast forward"], [`${folded} lần xem nữa cũng theo đúng ba luật đó, cho tới khi hết ô.`, `${folded} more look${folded === 1 ? "" : "s"} follow the same three rules, until no cells are left.`], { lo, hi, rule: -1, lines: [1] });
    if (answer !== nums.includes(target)) throw new Error("differs from a plain scan");
    const end = { lo, hi, found, answer };
    push(3, answer ? [`Có ${T}: trả về true`, `${T} is there: return true`] : [`Không có ${T}: trả về false`, `${T} is not there: return false`], [`Xem ô giữa <b>${turn} lần</b> cho ${n} số${blind ? `, trong đó ${blind} lần phải bỏ hai đầu vì không biết hướng` : ""}.`, `<b>${turn} middle cell${turn === 1 ? "" : "s"}</b> checked for ${pl(n, "number")}${blind ? `; ${blind} time${blind === 1 ? "" : "s"} we could only drop the ends` : ""}.`], { ...end, lines: [answer ? 3 : 12] });
    push(3, ["Chi phí", "Cost"], ["Thường mỗi lần bỏ được nửa số ô: <b>O(log n)</b>. Nhưng nếu gần như mọi số bằng nhau thì mỗi lần chỉ bớt 2 ô: xấu nhất là <b>O(n)</b>. Bộ nhớ O(1).", "Usually each look drops half of the cells: <b>O(log n)</b>. But when almost all numbers are equal, a look removes only 2 cells: <b>O(n)</b> at worst. O(1) memory."], end);
    push(3, ["Có cách nào nhanh hơn không?", "Could anything be faster?"], ["Trong trường hợp xấu nhất thì không. Một số khác biệt có thể nấp ở <b>bất kỳ ô nào</b> giữa các số bằng nhau, nên phải xem hết.", "Not in the worst case. A single different number can hide in <b>any cell</b> among equal ones, so all of them must be checked."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Số trùng làm mất manh mối. Khi không chắc, <b>chỉ bỏ những gì chắc chắn sai</b>, dù ít, rồi thử lại.", "Duplicates can hide the clue. When unsure, <b>drop only what is surely wrong</b>, however little, and try again."], end);
    return { n, answer, steps };
  },

  draw(st, g, { n: size }) {
    const { W } = g, side = W >= 640, a = st.a, n = a.length, room = side ? W * .6 : W, x0 = 52, pitch = Math.min(st.small ? 72 : 60, (room - x0 - 4) / n), w = Math.min(46, pitch - 5), top = 40, base = top + (side ? 170 : 104), s = (v) => String(v).replace("-", "−");
    const panel = st.rule !== undefined || st.answer !== undefined, shift = side && !panel && st.found === undefined ? (W - room) / 2 : 0, left = shift + x0 + (room - x0 - pitch * n) / 2, X = (k) => left + (k + .5) * pitch;
    const levels = [...new Set(a)].sort((p, q) => p - q), unit = (base - top) / Math.max(4, levels.length), high = (v) => { const r = levels.filter((q) => q < v).length; return unit * (levels.includes(v) ? r + 1 : r + .5); }, a1 = left + pitch * n;
    a.forEach((v, k) => {
      const out = k < st.lo || k > st.hi, mid = k === st.mid, hit = st.found === k, half = st.half && k >= st.half[0] && k <= st.half[1], lost = st.lost === k, drop = st.drop?.includes(k), end3 = st.three && (k === 0 || k === n - 1), h = high(v), hot = mid || lost || drop;
      const dim = out && !hot && !hit && !half && .3;
      g.box("b" + k, X(k), base - h / 2, w, h, { r: 3, c: hit ? "g2" : hot || end3 ? "red" : half ? "g2" : "g0", fill: hit ? "solid" : drop ? "none" : half || hot || end3 ? "tint" : "pane", on: hot || hit || end3, dash: drop, edge: 2, dim });
      g.text("v" + k, X(k), base + 15, s(v), { size: pitch < 30 && s(v).length > 2 ? 13 : 16, c: hit ? "g2" : hot || end3 ? "red" : "ink", bold: true, dim });
      g.text("n" + k, X(k), base + 34, k, { size: 13, dim });
    });
    g.line("floor", left, base + 1, a1, base + 1, { w: 2 });
    if (st.line !== undefined) {
      const y = base - high(st.line);
      g.line("lv", shift + 46, y, a1, y, { c: "g3", dash: true, layer: 2 });
      g.box("lt", shift + 23, y, 44, 26, { t: s(st.line), size: 16, c: "g3", fill: "solid" });
      g.text("ln", shift + 23, y > 60 ? y - 23 : y + 23, ["tìm", "find"], { size: 14, c: "g3", bold: true });
    }
    if (st.brk > 0) { const x = left + st.brk * pitch; g.line("bk", x, top - 10, x, base + 26, { c: "red", dash: true, layer: 2 }); g.text("bkt", Math.max(80, Math.min(W - 40, x)), top - 24, ["chỗ gãy", "the break"], { c: "red", bold: true, size: 14 }); }
    if (st.mid !== undefined) g.tag("mid", X(st.mid), base - high(a[st.mid]) - 4, 12, ["giữa", "mid"]);
    if (st.lost !== undefined) g.tag("lost", X(st.lost), base - high(a[st.lost]) - 4, 12, ["bị bỏ", "lost"]);
    if ((st.part === 2 || st.mid !== undefined) && st.lo <= st.hi) {
      if (st.lo === st.hi) g.tag("lo", X(st.lo), base + 44, base + 66, "lo = hi", "g0");
      else { g.tag("lo", X(st.lo), base + 44, base + 66, "lo", "g0"); g.tag("hi", X(st.hi), base + 44, base + 66, "hi", "g0"); }
    }
    const y2 = base + 84;
    if (st.half) {
      const p = X(st.half[0]) - w / 2, q = X(st.half[1]) + w / 2, words = `${g.t(["đã sắp xếp", "sorted"])}: ${s(a[st.half[0]])} → ${s(a[st.half[1]])}`, ww = words.length * 4 + 6;
      g.line("h0", p, y2, q, y2, { c: "g2", w: 3 }); g.line("h1", p, y2, p, y2 - 6, { c: "g2", w: 3 }); g.line("h2", q, y2, q, y2 - 6, { c: "g2", w: 3 });
      g.text("ht", Math.max(ww, Math.min(W - ww, (p + q) / 2)), y2 + 14, words, { c: "g2", bold: true, size: 14 });
    }
    // The three rules, with the one that applies now.
    const px = side ? room + 24 : 0, pw = W - px, rh = side ? 56 : 32, y0 = side ? 44 : y2 + 34, mid = px + pw / 2;
    if (st.answer !== undefined) g.box("ans", side ? mid : W / 2, side ? base - 70 : y0 + 26, Math.min(pw - 4, 220), 48, { t: st.answer ? ["trả về true", "return true"] : ["trả về false", "return false"], size: 20, c: st.answer ? "g2" : "red", fill: "tint", on: true });
    else if (st.rule !== undefined) {
      const [l, m, h] = st.vals || ["lo", "mid", "hi"], known = st.vals && st.rule >= 0;
      [[`${l} = ${m} = ${h}`, ["bỏ hai đầu", "drop both ends"]], [`${l} ≤ ${m}`, ["trái đã sắp xếp", "left is sorted"]], [`${l} > ${m}`, ["phải đã sắp xếp", "right is sorted"]]].forEach(([test, then], q) => {
        const y = y0 + rh * (q + .5), on = st.rule === q, tested = known && q <= st.rule;
        g.box("rb" + q, px + pw / 2, y, pw - 4, rh - 5, { c: on ? "g2" : "line", on, fill: on ? "tint" : "pane", layer: 0 });
        g.text("rt" + q, px + 12, y, `${test}${on ? " ✓" : tested ? " ✗" : ""}`, { a: "start", size: side ? 17 : 15, c: on ? "ink" : "soft", bold: on });
        g.text("rr" + q, px + pw - 12, y, then, { a: "end", size: 15, c: on ? "g2" : "soft", bold: on });
      });
    }
    g.text("end", 0, side ? y2 + 10 : y0 + rh * 3 - 8, "");
  },
};
