const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 4037, Maximum Valid Split Positions II. The left gcd falls to the overall gcd and stays there, the right gcd mirrors it, so valid cuts lie between two borders; for each removed number the borders are found by binary search over range gcds. Viewers play, pause, step or scrub, switch language, change speed and try random numbers. It reads like a prefix and suffix gcd visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[12, 18, 30, 7, 12, 6]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[10, 30, 15, 10]] },
    same: { name: ["Các số giống nhau", "All the same"], input: [[6, 6, 6, 6]] },
  },
  random() {
    const pool = [4, 6, 8, 9, 10, 12, 15, 18, 20, 24, 30], g = 2 + Math.floor(Math.random() * 2);
    return [Array.from({ length: 4 + Math.floor(Math.random() * 3) }, () => Math.random() < .2 ? pool[Math.floor(Math.random() * pool.length)] : g * (1 + Math.floor(Math.random() * 5)))];
  },
  code: [
    ["pre, suf = gcd từ trái, gcd từ phải", "pre, suf = gcd from the left, from the right"],
    ["build sparse table              # gcd một đoạn bất kỳ", "build sparse table              # gcd of any range"],
    "best = max(0, S - L)",
    "for j in range(n):",
    "    G = gcd(pre[j - 1], suf[j + 1])",
    ["    # ranh giới: nhị phân, mỗi lần hỏi gcd một đoạn", "    # borders: binary search, one range gcd per look"],
    ["    L = chỗ đầu tiên gcd từ trái bằng G", "    L = first place where the left gcd is G"],
    ["    S = chỗ cuối cùng gcd từ phải bằng G", "    S = last place where the right gcd is G"],
    "    best = max(best, S - L)",
    "return best",
  ],

  record([nums]) {
    const n = nums.length, steps = [], gcd = (a, b) => { while (b) [a, b] = [b, a % b]; return a; }, es = (x) => (x === 1 ? "" : "s");
    const look = (j) => {
      const keep = nums.map((_, i) => i).filter((i) => i !== j), pre = {}, suf = {}; let g = 0;
      for (const i of keep) pre[i] = g = gcd(g, nums[i]);
      const G = g; g = 0; for (const i of [...keep].reverse()) suf[i] = g = gcd(g, nums[i]);
      const L = keep.findIndex((i) => pre[i] === G), S = keep.findLastIndex((i) => suf[i] === G), cuts = keep.slice(0, -1).map((a, t) => [a, keep[t + 1]]).filter(([a, b]) => pre[a] === suf[b]);
      if (cuts.length !== Math.max(0, S - L)) throw new Error("borders differ from comparing both sides at every cut");
      return { j, keep, pre, suf, G, L, S, cuts, count: cuts.length };
    };
    const small = n <= 60, views = [look(-1), ...(small ? nums.map((_, j) => look(j)) : [])], best = views.reduce((a, b) => b.count > a.count ? b : a);
    let answer = best.count;
    if (!small) { const pre = [], suf = []; nums.forEach((x, i) => pre[i] = i ? gcd(pre[i - 1], x) : x); for (let i = n - 1; i >= 0; i--) suf[i] = i < n - 1 ? gcd(suf[i + 1], nums[i]) : nums[i]; nums.forEach((_, j) => { answer = Math.max(answer, look(j).count); }); }
    const push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, none = views[0], chip = (v) => [{ c: "g2", t: [`Tốt nhất: <strong>${v}</strong>`, `Best: <strong>${v}</strong>`] }], at = (v, i) => nums[v.keep[i]], rem = best.j < 0;

    push(0, ["Cắt đôi, gcd hai bên bằng nhau", "Cut in two with equal gcds"], ["Cắt dãy thành hai phần. Chỗ cắt <b>hợp lệ</b> khi ước chung lớn nhất (gcd) của phần trái bằng gcd của phần phải. Được <b>xóa tối đa một số</b> trước khi cắt.", "Cut the row into two parts. A cut is <b>valid</b> when the greatest common divisor (gcd) of the left part equals that of the right part. You may <b>remove at most one number</b> first."], {});
    push(0, ["Đếm được nhiều chỗ cắt nhất", "Get the most valid cuts"], [`${rem ? "Ở đây không cần xóa số nào" : `Xóa <b>${nums[best.j]}</b>`}: có <b>${answer}</b> chỗ cắt hợp lệ${answer ? `, hai bên đều có gcd bằng ${best.G}` : ""}.`, `${rem ? "Here nothing needs removing" : `Remove <b>${nums[best.j]}</b>`}: <b>${answer}</b> valid cut${es(answer)}${answer ? `, with gcd ${best.G} on both sides` : ""}.`], { v: best, bare: true });
    push(1, ["Xóa bớt thì càng ít chỗ cắt?", "Fewer numbers, fewer cuts?"], none.count < answer ? [`Bớt một số là bớt một khe, nên tưởng rằng cứ để nguyên. Nhưng để nguyên chỉ được <b>${none.count}</b>, còn xóa ${nums[best.j]} được <b>${answer}</b>.`, `Removing a number removes a gap, so keeping all seems best. But keeping all gives only <b>${none.count}</b>, while removing ${nums[best.j]} gives <b>${answer}</b>.`] : ["Bớt một số là bớt một khe, nên tưởng rằng cứ để nguyên. Ở đây tình cờ đúng, nhưng chỉ một số lạc loài cũng có thể kéo gcd một bên xuống và làm hỏng mọi chỗ cắt.", "Removing a number removes a gap, so keeping all seems best. It happens to be right here, but a single odd number can drag one side's gcd down and spoil every cut."], { v: none });
    push(1, ["Tính lại cho từng số bị xóa?", "Recompute for every removal?"], ["100.000 cách xóa, mỗi cách tính lại gcd cả dãy: <b>10 tỉ</b> bước. Quá chậm.", "100,000 removals, each recomputing gcds over the whole row: <b>10 billion</b> steps. Too slow."], {});
    push(2, ["Bằng nhau thì phải bằng gcd chung", "Equal means equal to the overall gcd"], [`Gọi G là gcd của cả dãy, ở đây G = <b>${best.G}</b>${rem ? "" : ` sau khi xóa ${nums[best.j]}`}. Nếu hai bên cùng có gcd là g thì g chia hết mọi số, nên <b>g chính là G</b>.`, `Let G be the gcd of the whole row, here G = <b>${best.G}</b>${rem ? "" : ` after removing ${nums[best.j]}`}. If both sides have the same gcd g, then g divides every number, so <b>g must be G</b>.`], { v: best, lines: [0, 4] });
    push(2, ["Chỉ có hai ranh giới", "Just two borders"], [`Gcd từ trái chỉ giảm, chạm G rồi <b>ở yên</b> (từ số ${at(best, best.L)}). Gcd từ phải cũng vậy theo chiều ngược lại. Chỗ cắt hợp lệ nằm <b>giữa hai ranh giới</b>.`, `The gcd from the left only falls, reaches G and <b>stays</b> (from the number ${at(best, best.L)} on). The gcd from the right does the same the other way. Valid cuts lie <b>between the two borders</b>.`], { v: best, edge: true, lines: [2, 6, 7] });
    push(2, ["Không tính lại cả dãy", "No need to recompute the row"], ["Xóa số j thì gcd từ trái của các số trước j vẫn như cũ, chỉ phần sau đổi (viền đứt). Tìm ranh giới bằng <b>tìm nhị phân</b>: mỗi lần nhìn chỉ cần gcd của một đoạn, tra trong bảng thưa.", "When j is removed, left gcds before j stay the same and only later ones change (dashed). Find the border by <b>binary search</b>: each look needs one range gcd, read from a sparse table."], { v: rem ? views[Math.min(2, views.length - 1)] ?? none : best, lines: [1, 5, 6, 7] });
    let top = 0;
    for (const v of views) {
      const up = v.count > top; top = Math.max(top, v.count);
      push(2, v.j < 0 ? [`Không xóa: ${v.count} chỗ cắt`, `Remove nothing: ${v.count} cut${es(v.count)}`] : [`Xóa ${nums[v.j]}: ${v.count} chỗ cắt`, `Remove ${nums[v.j]}: ${v.count} cut${es(v.count)}`], v.count ? [`G = ${v.G}. ${v.j < 0 ? "" : "Đếm trên các số còn lại: "}${v.j < 0 ? "B" : "b"}ên trái chạm G ở số thứ ${v.L + 1}, bên phải còn giữ G đến số thứ ${v.S + 1}: ${v.S + 1} − ${v.L + 1} = <b>${v.count}</b>.${up ? " Tốt hơn trước." : ""}`, `G = ${v.G}. ${v.j < 0 ? "The" : "Among the numbers left, the"} left reaches G at number ${v.L + 1}, the right keeps G up to number ${v.S + 1}: ${v.S + 1} − ${v.L + 1} = <b>${v.count}</b>.${up ? " Better than before." : ""}`] : [`G = ${v.G}. Bên trái chạm G quá muộn (số thứ ${v.L + 1}), bên phải rời G quá sớm (số thứ ${v.S + 1}): không có khe nào ở giữa.`, `G = ${v.G}. The left reaches G too late (number ${v.L + 1}) and the right leaves it too early (number ${v.S + 1}): no gap in between.`], { v, edge: true, calc: chip(top), lines: v.j < 0 ? [2] : [3, 4, 6, 7, 8] });
    }
    push(3, [`Nhiều nhất ${answer} chỗ cắt`, `At most ${answer} cut${es(answer)}`], [`${rem ? "Để nguyên dãy" : `Xóa ${nums[best.j]}`} là tốt nhất: <b>${answer}</b>.`, `${rem ? "Keeping the whole row" : `Removing ${nums[best.j]}`} is best: <b>${answer}</b>.`], { v: best, calc: chip(answer), lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số bị xóa cần hai lần tìm nhị phân: khoảng <b>n · log n</b> lần tính gcd. Bảng thưa tốn O(n log n) bộ nhớ.", "Each removal takes two binary searches: about <b>n · log n</b> gcd computations. The sparse table takes O(n log n) memory."], { v: best });
    push(3, ["Điều nên nhớ", "What to remember"], ["Gcd cộng dồn chỉ đi xuống rồi đứng yên. Hễ một đại lượng <b>chỉ đi một chiều</b>, hãy tìm ranh giới bằng nhị phân thay vì tính lại từ đầu.", "A running gcd only falls, then stays. Whenever something <b>moves one way only</b>, find the border by binary search instead of recomputing."], { v: best });
    return { nums, n, answer, steps };
  },

  draw(st, g, { nums, n }) {
    const { W } = g, side = W >= 640, a = Math.min(side ? 86 : 62, (W - 6) / n), w = a - (a > 45 ? 14 : 8), x0 = W / 2 - n * a / 2, X = (i) => x0 + (i + .5) * a, v = st.v, fs = (t, m) => Math.min(m, (w - 2) * 1.75 / String(t).length), yp = 52, yn = 118, ys = 184, full = v && !st.bare;
    if (full) { g.text("lp", W / 2, yp - 36, ["gcd từ trái sang", "gcd from the left"], { size: side ? 14 : 13, c: "g0" }); g.text("ls", W / 2, ys + 36, ["gcd từ phải sang", "gcd from the right"], { size: side ? 14 : 13, c: "g3" }); }
    nums.forEach((x, i) => {
      const gone = v?.j === i;
      g.box("n" + i, X(i), yn, w, 42, { t: x, size: fs(x, 18), bold: true, r: 8, c: gone ? "red" : "g0", fill: gone ? "none" : "pane", dash: gone, dim: gone && .5, layer: 2 });
      if (!full || gone) return;
      const p = v.pre[i], s = v.suf[i], okp = p === v.G, oks = s === v.G, first = v.keep[v.L] === i, last = v.keep[v.S] === i;
      g.box("p" + i, X(i), yp, w, 32, { t: p, size: fs(p, 16), bold: okp, r: 6, c: okp ? "g2" : "g0", fill: okp ? "tint" : "pane", dash: v.j >= 0 && i > v.j, on: st.edge && first, layer: 2 });
      g.box("s" + i, X(i), ys, w, 32, { t: s, size: fs(s, 16), bold: oks, r: 6, c: oks ? "g2" : "g3", fill: oks ? "tint" : "pane", dash: v.j >= 0 && i < v.j, on: st.edge && last, layer: 2 });
    });
    v?.cuts.forEach(([l]) => { const x = X(l) + a / 2; g.line("k" + l, x, full ? yp - 18 : yn - 34, x, full ? ys + 18 : yn + 34, { c: "g2", w: 3.5, layer: 1 }); });
    if (v) g.text("cap", W / 2, 246, v.cuts.length ? ["vạch xanh: chỗ cắt hợp lệ", "green bar: a valid cut"] : ["không có chỗ cắt hợp lệ", "no valid cut"], { size: side ? 14 : 13, c: v.cuts.length ? "g2" : "red" });
    g.text("floor", 0, 250, "");
  },
};
