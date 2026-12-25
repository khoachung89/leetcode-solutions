const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 33, Search in Rotated Sorted Array. The array stands as two rising flights of bars, the target is a level line across them, and each look at the middle finds the sorted half and throws one half away. Viewers play, pause, step or scrub, switch language, change speed and try random arrays.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[13, 16, 19, 22, 25, 28, 2, 4, 7, 9, 11], 4] },
    none: { name: ["Không có số cần tìm", "Target missing"], input: [[22, 25, 28, 3, 6, 9, 12, 15, 18], 20] },
    plain: { name: ["Không bị xoay", "Not rotated"], input: [[2, 5, 8, 11, 14, 17, 20], 17] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 6), a = [];
    for (let v = Math.floor(Math.random() * 5); a.length < n; v += 1 + Math.floor(Math.random() * 6)) a.push(v);
    const cut = Math.floor(Math.random() * n), r = [...a.slice(cut), ...a.slice(0, cut)];
    return [r, Math.random() < .75 ? r[Math.floor(Math.random() * n)] : Math.floor(Math.random() * 40)];
  },
  code: [
    "lo, hi = 0, len(nums) - 1",
    "while lo <= hi:",
    "    mid = (lo + hi) // 2",
    "    if nums[mid] == target: return mid",
    ["    if nums[lo] <= nums[mid]:  # nửa trái đã sắp xếp", "    if nums[lo] <= nums[mid]:  # left half is sorted"],
    "        if nums[lo] <= target < nums[mid]: hi = mid - 1",
    "        else: lo = mid + 1",
    ["    else:  # nửa phải đã sắp xếp", "    else:  # right half is sorted"],
    "        if nums[mid] < target <= nums[hi]: lo = mid + 1",
    "        else: hi = mid - 1",
    "return -1",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], sorted = [...nums].sort((a, b) => a - b), brk = nums.findIndex((v, k) => k && v < nums[k - 1]), truth = nums.indexOf(target);
    const s = (v) => String(v).replace("-", "−"), T = s(target);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, a: nums, lo: 0, hi: n - 1, ...extra });
    // Ordinary binary search, to see whom it loses.
    const usual = (x) => { let lo = 0, hi = n - 1; while (lo <= hi) { const m = (lo + hi) >> 1; if (nums[m] === x) return { ok: true }; const left = x < nums[m], at = nums.indexOf(x); if (at >= 0 && (left ? at > m : at < m)) return { m, left, at, lo, hi }; if (left) hi = m - 1; else lo = m + 1; } return { ok: true }; };

    push(0, ["Ban đầu là mảng tăng dần", "It started out sorted"], [`${n} số khác nhau, xếp từ nhỏ tới lớn, như một dãy bậc thang đi lên.`, `${n === 1 ? "One number" : `${n} different numbers from small to large`}, like stairs going up.`], { a: sorted });
    push(0, brk < 0 ? ["Lần này xoay 0 bước", "This time the shift is zero"] : ["Rồi bị xoay", "Then it was rotated"], brk < 0 ? ["Mảng có thể bị xoay ở một chỗ nào đó, nhưng ta <b>không được cho biết</b>. Ở đây nó vẫn nguyên.", "It may have been rotated somewhere, but we are <b>not told</b>. Here it is still in order."] : [`Đoạn đầu bị chuyển ra sau. Giờ có <b>hai dãy bậc thang</b>, và ta không được cho biết chỗ gãy ở đâu.`, `The front part moved to the back. Now there are <b>two flights of stairs</b>, and we are not told where the break is.`], { brk });
    push(0, [`Tìm số ${T}`, `Find ${T}`], [`Trả về vị trí của <b>${T}</b>, hoặc −1 nếu không có. Phải nhanh: <b>O(log n)</b>. Đường ngang đứt nét là độ cao của ${T}.`, `Return the position of <b>${T}</b>, or −1 if it is absent. It must be fast: <b>O(log n)</b>. The dashed line marks the height of ${T}.`], { line: target });

    const looks = truth < 0 ? n : truth + 1;
    push(1, ["Cách 1: xem từng số", "Idea 1: check every number"], [`Ở đây phải xem ${looks} số. Với một triệu số, có thể phải xem cả <b>một triệu</b>, trong khi O(log n) chỉ cần khoảng 20 lần.`, `That takes ${looks} look${looks === 1 ? "" : "s"} here. With a million numbers it may take <b>a million</b>, while O(log n) needs about 20.`], { line: target, scan: looks });
    const x = usual(target).ok ? nums.find((v) => !usual(v).ok) : target, bad = x === undefined ? null : usual(x);
    if (bad) push(1, ["Cách 2: tìm nhị phân như thường", "Idea 2: ordinary binary search"], [`Tìm ${s(x)}: số ở giữa là ${s(nums[bad.m])}, ${bad.left ? "lớn" : "nhỏ"} hơn, nên ta bỏ nửa ${bad.left ? "phải" : "trái"}. Nhưng ${s(x)} <b>nằm đúng trong nửa vừa bỏ</b>!`, `Looking for ${s(x)}: the middle is ${s(nums[bad.m])}, which is ${bad.left ? "larger" : "smaller"}, so we drop the ${bad.left ? "right" : "left"} half. But ${s(x)} <b>was in the half we dropped</b>!`], { line: x, lo: bad.left ? bad.lo : bad.m + 1, hi: bad.left ? bad.m - 1 : bad.hi, mid: bad.m, lost: bad.at });
    else push(1, ["Cách 2: tìm nhị phân như thường", "Idea 2: ordinary binary search"], ["Với mảng này thì vẫn chạy đúng. Nhưng với 4 5 1 2 3, tìm 5: số giữa là 1, ta đi sang phải và <b>mất số 5</b>.", "It works on this array. But on 4 5 1 2 3, looking for 5: the middle is 1, we go right and <b>lose the 5</b>."], { line: target });

    let lo = 0, hi = n - 1, turn = 0, answer = -1, mid;
    push(2, ["Luôn có một nửa còn nguyên", "One half is always intact"], ["Chỉ có <b>nhiều nhất một chỗ gãy</b>. Cắt ở giữa thì chỗ gãy chỉ nằm một bên, nên bên kia <b>chắc chắn tăng dần</b>.", "There is <b>at most one break</b>. Cut in the middle and the break is on one side only, so the other side is <b>surely sorted</b>."], { line: target, mid: (n - 1) >> 1, half: nums[0] <= nums[(n - 1) >> 1] ? [0, (n - 1) >> 1] : [(n - 1) >> 1, n - 1] });
    push(2, ["Nửa nguyên trả lời được ngay", "The intact half can answer"], [`Nửa tăng dần thì chỉ cần nhìn <b>hai đầu</b> là biết ${T} có thể nằm trong đó hay không. Có thì giữ nó, không thì giữ nửa kia.`, `For a sorted half, its <b>two ends</b> tell us whether ${T} can be inside. If yes keep it, otherwise keep the other half.`], { line: target, mid: (n - 1) >> 1, half: nums[0] <= nums[(n - 1) >> 1] ? [0, (n - 1) >> 1] : [(n - 1) >> 1, n - 1], ends: true, lines: [0] });
    while (lo <= hi) {
      mid = (lo + hi) >> 1; turn++;
      const m = nums[mid], rows = [null, null, null], view = { line: target, lo, hi, mid, turn }, left = nums[lo] <= m;
      if (m === target) {
        answer = mid;
        push(2, [`Vòng ${turn}: số ở giữa là ${s(m)}`, `Round ${turn}: the middle is ${s(m)}`], [`Đúng số cần tìm, ở vị trí <b>${mid}</b>. Dừng ngay.`, `That is the target, at position <b>${mid}</b>. Stop here.`], { ...view, found: mid, lines: [1, 2, 3] });
        break;
      }
      push(2, [`Vòng ${turn}: số ở giữa là ${s(m)}`, `Round ${turn}: the middle is ${s(m)}`], lo === hi ? [`Chỉ còn một số, và ${s(m)} không phải ${T}.`, `Only one number is left, and ${s(m)} is not ${T}.`] : [`Xét ô ${lo} tới ${hi}, ô giữa là ${mid}. ${s(m)} không phải ${T}, vậy nên tìm ở nửa nào?`, `We look at cells ${lo} to ${hi}; the middle one is ${mid}. ${s(m)} is not ${T}, so which half is next?`], { ...view, rows: [...rows], lines: [1, 2, 3] });
      const half = left ? [lo, mid] : [mid, hi], p = nums[half[0]], q = nums[half[1]];
      rows[0] = left ? [`${s(nums[lo])} ≤ ${s(m)}: trái`, `${s(nums[lo])} ≤ ${s(m)}: left`] : [`${s(nums[lo])} > ${s(m)}: phải`, `${s(nums[lo])} > ${s(m)}: right`];
      if (lo < hi) push(2, left ? ["Nửa trái còn nguyên", "The left half is intact"] : ["Nửa phải còn nguyên", "The right half is intact"], left
        ? (lo === mid ? [`Nửa trái chỉ có một số, nên dĩ nhiên đã sắp xếp. Đây là lý do phải dùng <b>≤</b> chứ không phải &lt;.`, `The left half is a single number, so of course it is sorted. This is why the test is <b>≤</b> and not &lt;.`] : [`Đầu trái ${s(nums[lo])} không lớn hơn ${s(m)}, nên từ đó tới giữa <b>không có chỗ gãy</b>.`, `The left end ${s(nums[lo])} is not above ${s(m)}, so there is <b>no break</b> between them.`])
        : [`Đầu trái ${s(nums[lo])} lại lớn hơn ${s(m)}, nên chỗ gãy nằm bên trái. Nửa phải <b>chắc chắn tăng dần</b>.`, `The left end ${s(nums[lo])} is above ${s(m)}, so the break is on the left. The right half is <b>surely sorted</b>.`], { ...view, half, rows: [...rows], lines: left ? [4] : [4, 7] });
      const inside = left ? p <= target && target < q : p < target && target <= q;
      rows[1] = inside ? ["có", "yes"] : ["không", "no"];
      const was = [lo, hi];
      if (left === inside) hi = mid - 1; else lo = mid + 1;
      rows[2] = lo > hi ? ["hết ô", "nothing"] : lo === hi ? [`ô ${lo}`, `cell ${lo}`] : [`ô ${lo} tới ${hi}`, `cells ${lo} to ${hi}`];
      const test = left ? `${s(p)} ≤ ${T} &lt; ${s(q)}` : `${s(p)} &lt; ${T} ≤ ${s(q)}`, side = left === inside ? 0 : 1, gone = was[1] - was[0] - Math.max(0, hi - lo + 1) + 1;
      push(2, inside ? [`${T} lọt vào nửa đó`, `${T} fits inside that half`] : [`${T} không thể ở nửa đó`, `${T} cannot be in that half`], [
        `${test}: <b>${inside ? "đúng" : "sai"}</b>. ${lo > hi ? "Không còn ô nào để tìm." : `Đi sang ${side ? "phải" : "trái"}, bỏ ${gone} ô.`}`,
        `${test}: <b>${inside ? "true" : "false"}</b>. ${lo > hi ? "No cells are left to search." : `Go ${side ? "right" : "left"} and drop ${gone} cell${gone === 1 ? "" : "s"}.`}`], { ...view, lo, hi, half, ends: true, rows: [...rows], lines: left ? [inside ? 5 : 6] : [inside ? 8 : 9] });
    }
    if (answer !== truth) throw new Error("differs from a plain scan");
    push(3, answer < 0 ? [`Không có ${T}: trả về −1`, `${T} is absent: return −1`] : [`Đáp án: vị trí ${answer}`, `Answer: position ${answer}`], [`Chỉ xem số ở giữa <b>${turn} lần</b> cho ${n} số, dù mảng có thể đã bị xoay.`, `Only <b>${turn} middle number${turn === 1 ? "" : "s"}</b> checked for ${n} number${n === 1 ? "" : "s"}, rotated or not.`], { line: target, lo, hi, found: answer, lines: answer < 0 ? [10] : [3] });
    push(3, ["Chi phí", "Cost"], ["Mỗi vòng bỏ đi ít nhất một nửa số ô, nên một triệu số chỉ cần khoảng 20 vòng. Thời gian <b>O(log n)</b>, bộ nhớ O(1).", "Each round drops at least half of the cells, so a million numbers need about 20 rounds. <b>O(log n)</b> time, O(1) memory."], { line: target, lo, hi, found: answer });
    push(3, ["Điều nên nhớ", "What to remember"], ["Tìm nhị phân không cần cả mảng tăng dần. Chỉ cần <b>một nửa đáng tin</b> để biết nên bỏ bên nào.", "Binary search does not need the whole array sorted. It needs <b>one half you can trust</b> to know which side to drop."], { line: target, lo, hi, found: answer });
    return { n, answer, steps, sorted };
  },

  draw(st, g, { n, sorted }) {
    const { W } = g, side = W >= 640, room = side ? W * .6 : W, x0 = 52, pitch = Math.min(60, (room - x0 - 4) / n), w = Math.min(44, pitch - 5), top = 40, base = top + (side ? 170 : 116), s = (v) => String(v).replace("-", "−");
    const shift = side && !st.rows && st.found === undefined ? (W - room) / 2 : 0, left = shift + x0 + (room - x0 - pitch * n) / 2, X = (k) => left + (k + .5) * pitch, unit = (base - top) / Math.max(1, n), high = (v) => { const r = sorted.filter((q) => q < v).length; return unit * (sorted.includes(v) ? r + 1 : r + .5); };
    const a0 = left, a1 = left + pitch * n;
    st.a.forEach((v, k) => {
      const out = k < st.lo || k > st.hi, mid = k === st.mid, hit = st.found === k, half = st.half && k >= st.half[0] && k <= st.half[1], seen = st.scan !== undefined && k < st.scan, lost = st.lost === k, h = high(v);
      const dim = out && !mid && !hit && !lost && .3;
      g.box("b" + v, X(k), base - h / 2, w, h, { r: 3, c: hit ? "g2" : mid || lost ? "red" : half ? "g2" : seen ? "g1" : "g0", fill: hit ? "solid" : half || mid || seen || lost ? "tint" : "pane", on: mid || hit || lost, edge: 2, dim });
      g.text("v" + v, X(k), base + 15, s(v), { size: pitch < 30 && s(v).length > 2 ? 13 : 16, c: hit ? "g2" : mid || lost ? "red" : "ink", bold: true, dim });
      g.text("n" + k, X(k), base + 34, k, { size: 13, dim });
    });
    g.line("floor", a0, base + 1, a1, base + 1, { w: 2 });
    if (st.line !== undefined) {
      const y = base - high(st.line);
      g.line("lv", shift + 46, y, a1, y, { c: "g3", dash: true, layer: 2, w: 2 });
      g.box("lt", shift + 23, y, 44, 26, { t: s(st.line), size: 16, c: "g3", fill: "solid" });
      g.text("ln", shift + 23, y > 60 ? y - 23 : y + 23, ["tìm", "find"], { size: 14, c: "g3", bold: true });
    }
    if (st.brk > 0) { const x = left + st.brk * pitch; g.line("bk", x, top - 10, x, base + 26, { c: "red", dash: true, w: 2, layer: 2 }); g.text("bkt", Math.max(80, Math.min(W - 40, x)), top - 24, ["chỗ gãy", "the break"], { c: "red", bold: true, size: 14 }); }
    if (st.mid !== undefined) g.tag("mid", X(st.mid), base - high(st.a[st.mid]) - 4, 12, ["giữa", "mid"]);
    if (st.lost !== undefined && Math.abs(st.lost - st.mid) * pitch > 50) g.tag("lost", X(st.lost), base - high(st.a[st.lost]) - 4, 12, ["bị bỏ", "lost"]);
    if ((st.part === 2 || st.part === 1 && st.mid !== undefined) && st.lo <= st.hi) {
      if (st.lo === st.hi) g.tag("lo", X(st.lo), base + 44, base + 66, "lo = hi", "g0");
      else { g.tag("lo", X(st.lo), base + 44, base + 66, "lo", "g0"); g.tag("hi", X(st.hi), base + 44, base + 66, "hi", "g0"); }
    }
    const y2 = base + 86;
    if (st.half) {
      const p = X(st.half[0]) - w / 2, q = X(st.half[1]) + w / 2, e = g.t(["đã sắp xếp", "sorted"]);
      g.line("h0", p, y2, q, y2, { c: "g2", w: 3 }); g.line("h1", p, y2, p, y2 - 6, { c: "g2", w: 3 }); g.line("h2", q, y2, q, y2 - 6, { c: "g2", w: 3 });
      const words = st.ends && st.half[0] !== st.half[1] ? `${e}: ${s(st.a[st.half[0]])} → ${s(st.a[st.half[1]])}` : e, ww = words.length * 4 + 6;
      g.text("ht", Math.max(ww, Math.min(W - ww, (p + q) / 2)), y2 + 14, words, { c: "g2", bold: true, size: 14 });
    }
    // The three questions of a round.
    const px = side ? room + 28 : 0, pw = W - px, rh = side ? 48 : 32, y0 = side ? 56 : y2 + 42;
    if (st.rows) {
      g.text("rh", px + 4, y0, [`Vòng ${st.turn}`, `Round ${st.turn}`], { a: "start", c: "ink", bold: true, size: 15 });
      [["Nửa nào đã sắp xếp?", "Which half is sorted?"], [`${s(st.line)} có thể ở trong đó?`, `Can ${s(st.line)} be in it?`], ["Còn phải tìm", "Still to search"]].forEach((words, q) => {
        const y = y0 + 12 + rh * (q + .5), got = st.rows[q], now = got && !st.rows[q + 1];
        g.box("rb" + q, px + pw / 2, y, pw - 4, rh - 5, { c: now ? "g2" : "line", on: now, layer: 0 });
        g.text("rt" + q, px + 12, y, words, { a: "start", size: 15, c: got ? "ink" : "soft" });
        if (got) g.text("rr" + q, px + pw - 12, y, got, { a: "end", size: 15, c: "g2", bold: true });
      });
    } else if (st.found !== undefined) g.box("ans", side ? px + pw / 2 : W / 2, side ? base - 60 : y0 + 30, Math.min(pw - 4, 260), 48, { t: st.found < 0 ? ["trả về −1", "return −1"] : [`trả về ${st.found}`, `return ${st.found}`], size: 20, c: st.found < 0 ? "red" : "g2", fill: "tint", on: true });
    g.text("end", 0, side ? y2 + 10 : y0 + 10 + rh * 3, "");
  },
};
