const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 805, Split Array With Same Average. Numbers stand above or below the average line, become values that must cancel to zero, and the array is cut into two halves whose group sums look for each other. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a meet in the middle visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 10, 2, 11, 6, 12]] },
    leet: { name: ["Ví dụ của đề", "LeetCode example"], input: [[1, 2, 3, 4, 5, 6, 7, 8]] },
    no: { name: ["Không chia được", "No split"], input: [[3, 1, 9, 4, 6]] },
  },
  random() {
    return [Array.from({ length: 4 + Math.floor(Math.random() * 4) }, () => Math.floor(Math.random() * 13))];
  },
  code: [
    "vals = [x * n - total for x in nums]",
    "left, right = vals[:n // 2], vals[n // 2:]",
    "seen = set()",
    ["for group in groups(left):        # mọi nhóm khác rỗng", "for group in groups(left):        # every non-empty group"],
    "    if sum(group) == 0: return True",
    ["    if len(group) < len(left):    # không lấy trọn nửa trái", "    if len(group) < len(left):    # not the whole left half"],
    "        seen.add(sum(group))",
    "for group in groups(right):",
    "    if sum(group) == 0: return True",
    "    if len(group) < len(right) and -sum(group) in seen:",
    "        return True",
    "return False",
  ],

  record([a]) {
    const n = a.length, T = a.reduce((x, y) => x + y, 0), half = n >> 1, v = a.map((x) => x * n - T), steps = [], all = a.map((_, i) => i);
    const num = (p, q) => { const x = p / q, s = String(Math.round(x * 100) / 100), e = Number.isInteger(p * 100 / q) ? "" : "≈ "; return [e + s.replace(".", ","), e + s]; }, avg = num(T, n);
    const neg = (x) => x < 0 ? `−${-x}` : String(x), sum = (g, w = v) => g.reduce((s, i) => s + w[i], 0), plus = (g, w = v) => g.map((i, k) => k ? w[i] < 0 ? ` − ${-w[i]}` : ` + ${w[i]}` : neg(w[i])).join("");
    const set = (g) => `{${g.map((i) => a[i]).join(", ")}}`;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, pick: [], side: null, vals: false, cut: false, sums: null, hot: null, need: null, targets: false, calc: [], ...extra });

    // The real run. Only the steps worth watching are kept; found = the winning group.
    const seen = new Map(), run = [];
    let found = null, from = "";
    const members = (m, o, len) => all.slice(o, o + len).filter((_, i) => m >> i & 1), full = (len) => (1 << len) - 1, rl = n - half;
    if (n > 1) {
      for (let m = 1; m <= full(half) && !found; m++) {
        const g = members(m, 0, half), s = sum(g);
        if (s === 0) { found = g; from = "left"; } else if (m !== full(half) && !seen.has(s)) { seen.set(s, g); run.push({ L: true, m, g, s, fresh: true }); continue; }
        run.push({ L: true, m, g, s, fresh: false });
      }
      for (let m = 1; m <= full(rl) && !found; m++) {
        const g = members(m, half, rl), s = sum(g), mate = m !== full(rl) && s ? seen.get(-s) : null;
        run.push({ L: false, m, g, s, mate });
        if (s === 0) { found = g; from = "right"; } else if (mate) { found = [...mate, ...g]; from = "both"; }
      }
    }
    const ans = !!found, rest = found ? all.filter((i) => !found.includes(i)) : [];
    if (found && (!rest.length || sum(found, a) * rest.length !== sum(rest, a) * found.length)) throw new Error("the two groups do not have the same average");
    if (n <= 12) { let any = false; for (let m = 1; m < full(n); m++) if (sum(members(m, 0, n)) === 0) any = true; if (any !== ans) throw new Error("differs from trying every group"); }

    push(0, ["Chia thành hai nhóm cùng trung bình", "Two groups with the same average"], [`Mỗi số phải vào đúng một trong hai nhóm, không nhóm nào rỗng, sao cho <b>trung bình hai nhóm bằng nhau</b>.`, `Every number goes into exactly one of two groups, neither of them empty, so that <b>both averages are equal</b>.`]);
    push(0, ["Đường kẻ là trung bình cả mảng", "The line is the overall average"], [`Trung bình là ${T} / ${n} = <b>${avg[0].replace("≈ ", "")}</b>${avg[0][0] === "≈" ? " (làm tròn)" : ""}. Mỗi cột cho thấy số đó cao hơn hay thấp hơn trung bình bao nhiêu.`, `The average is ${T} / ${n} = <b>${avg[1].replace("≈ ", "")}</b>${avg[1][0] === "≈" ? " (rounded)" : ""}. Each bar shows how far that number is above or below it.`], { line: true });
    if (ans) push(0, ["Ở đây chia được", "Here it can be done"], [`Nhóm A = ${set(found)} và nhóm B = ${set(rest)} đều có trung bình bằng <b>trung bình cả mảng</b>. Đáp án: <b>true</b>.`, `Group A = ${set(found)} and group B = ${set(rest)} both have the <b>overall average</b>. The answer is <b>true</b>.`], { line: true, A: found, B: rest });
    else push(0, ["Ở đây không chia được", "Here it cannot be done"], n < 2 ? ["Chỉ có một số nên một nhóm sẽ bị rỗng. Đáp án: <b>false</b>.", "There is only one number, so one group would be empty. The answer is <b>false</b>."] : ["Không có cách chia nào cho hai trung bình bằng nhau. Đáp án: <b>false</b>. Nhưng làm sao biết chắc?", "No split gives two equal averages. The answer is <b>false</b>. But how can we be sure?"], { line: true });

    const ways = n < 31 ? 2 ** n : 0;
    push(1, ["Thử mọi nhóm?", "Try every group?"], [`Mỗi số vào hoặc không vào nhóm A: ${n} số có 2^${n} = <b>${ways.toLocaleString("en").replace(/,/g, ".")}</b> cách. Đề cho tới 30 số: hơn <b>1 tỉ</b> cách.`, `Each number is in group A or not: ${n} number${n === 1 ? " has" : "s have"} 2^${n} = <b>${ways.toLocaleString("en")}</b> choices. The problem allows 30 numbers: over <b>1 billion</b>.`], { line: true });
    push(1, ["Mỗi cỡ nhóm một đích khác nhau", "Every group size has its own target"], n > 1 ? [`Nhóm có k số thì tổng phải bằng k × trung bình. Đích <b>đổi theo k</b>, lại hay bị lẻ, nên phải lo cả tổng lẫn số lượng.`, `A group of k numbers must add up to k × average. The target <b>changes with k</b> and is often a fraction, so we must track both sum and size.`] : ["Nhóm có k số thì tổng phải bằng k × trung bình. Đích <b>đổi theo k</b>, nên phải lo cả tổng lẫn số lượng.", "A group of k numbers must add up to k × average. The target <b>changes with k</b>, so we must track both sum and size."], { line: true, targets: true });

    push(2, ["Đổi thước đo: đích luôn là 0", "New scale: the target is always 0"], [`Thay x bằng <b>x × ${n} − ${T}</b>. Đó là độ lệch so với trung bình, nhân ${n} để không bị lẻ. Nhóm đúng trung bình khi các độ lệch <b>triệt tiêu về 0</b>.`, `Replace x by <b>x × ${n} − ${T}</b>: its distance from the average, times ${n} to avoid fractions. A group has the right average when these <b>cancel to 0</b>.`], { line: true, vals: true, lines: [0] });
    if (n < 2) push(2, ["Một số thì không chia được", "One number cannot be split"], ["Cần hai nhóm khác rỗng mà chỉ có một số, nên trả về false ngay.", "Two non-empty groups are needed but there is only one number, so return false at once."], { line: true, vals: true });
    else {
      push(2, ["Cắt đôi mảng", "Cut the array in half"], [`Nửa trái ${half} số, nửa phải ${rl} số. Mỗi nửa chỉ có <b>${full(half)}</b> và <b>${full(rl)}</b> nhóm khác rỗng, ít hơn nhiều so với xét cả mảng.`, `The left half has ${half}, the right half ${rl}. They have only <b>${full(half)}</b> and <b>${full(rl)}</b> non-empty group${full(rl) === 1 ? "" : "s"}, far fewer than the whole array.`], { line: true, vals: true, cut: true, sums: [], lines: [1, 2] });
      const bag = [], base = () => ({ line: true, vals: true, cut: true, sums: [...bag] });
      for (const L of [true, false]) {
        const turn = run.filter((x) => x.L === L), long = turn.length > 7;
        let skip = 0;
        turn.forEach((x, q) => {
          const { g, s, m } = x, last = q === turn.length - 1, whole = m === full(L ? half : rl), eq = `${plus(g)}${g.length > 1 ? ` = ${neg(s)}` : ""}`;
          if (L && x.fresh) bag.push(s);
          const win = s === 0 || x.mate, boring = L ? !whole : true;
          if (long && q > 1 && !win && boring && !(L ? false : last)) { skip++; const nx = turn[q + 1], stop = !nx || nx.s === 0 || nx.mate || (L ? nx.m === full(half) : q + 1 === turn.length - 1); if (!stop) return; }
          if (skip) {
            push(2, L ? [`Tua nhanh ${skip} nhóm bên trái`, `Fast-forward: ${skip} left group${skip === 1 ? "" : "s"}`] : [`Tua nhanh ${skip} nhóm bên phải`, `Fast-forward: ${skip} right group${skip === 1 ? "" : "s"}`], L ? ["Làm y như vậy: tổng nào khác 0 thì cất vào set. Tổng trùng nhau chỉ cần giữ <b>một lần</b>.", "Same routine: every sum that is not 0 goes into the set. Equal sums are kept only <b>once</b>."] : ["Không tổng nào bằng 0, và không tổng nào có <b>số đối</b> nằm trong set.", "None of the sums is 0, and none has its <b>opposite</b> in the set."], { ...base(), lines: L ? [3, 4, 5, 6] : [7, 8, 9] });
            skip = 0;
            return;
          }
          const o = { ...base(), pick: g, side: L ? "L" : "R", hot: L ? s : null, need: L ? null : { s, whole: whole && s !== 0, hit: !!x.mate } };
          if (s === 0) push(2, [`${set(g)} có tổng 0: xong!`, `${set(g)} sums to 0: done!`], [`Các độ lệch <b>triệt tiêu hết</b> ngay trong một nửa. Nhóm này đúng trung bình, phần còn lại cũng vậy.`, `The distances <b>cancel out</b> inside one half. This group has the right average, and so do the numbers left over.`], { ...o, hot: null, lines: L ? [3, 4] : [7, 8] });
          else if (L && whole) push(2, ["Trọn nửa trái: không cất", "The whole left half: not stored"], [`Tổng cả mảng luôn là 0, nên trọn nửa trái luôn “khớp” trọn nửa phải. Khi đó nhóm kia <b>rỗng</b>, không được tính.`, `The whole array always sums to 0, so the full left half always “matches” the full right half. That leaves the other group <b>empty</b>, so it does not count.`], { ...o, hot: null, lines: [3, 4, 5] });
          else if (L) push(2, [`Nhóm ${set(g)}: tổng ${neg(s)}`, `Group ${set(g)}: sum ${neg(s)}`], x.fresh ? [`${eq}, khác 0. Cất <b>${neg(s)}</b> vào set để nửa phải tìm tới.`, `${eq}, not 0. Put <b>${neg(s)}</b> into the set, so the right half can look for it.`] : [`${eq}, khác 0. Set <b>đã có</b> ${neg(s)} nên không thêm gì.`, `${eq}, not 0. The set <b>already has</b> ${neg(s)}, so nothing is added.`], { ...o, lines: [3, 4, 5, 6] });
          else if (x.mate) push(2, [`Gặp nhau: ${neg(s)} và ${neg(-s)}`, `They meet: ${neg(s)} and ${neg(-s)}`], [`${set(g)} bên phải có tổng ${neg(s)}, cần <b>${neg(-s)}</b>. Set có sẵn, từ ${set(x.mate)}. Gộp lại đúng bằng 0: <b>true</b>.`, `${set(g)} on the right sums to ${neg(s)} and needs <b>${neg(-s)}</b>. The set has it, from ${set(x.mate)}. Together they make 0: <b>true</b>.`], { ...o, pick: [...x.mate, ...g], hot: -s, lines: [7, 8, 9, 10] });
          else if (whole) push(2, ["Trọn nửa phải: cũng bỏ", "The whole right half: skipped too"], [`Tổng là ${neg(s)}. Ghép trọn nửa phải với một phần nửa trái thì phần trái còn lại phải có tổng 0, mà việc đó <b>đã xét rồi</b>.`, `It sums to ${neg(s)}. Joining the full right half with part of the left would need the rest of the left to sum to 0, and that was <b>already checked</b>.`], { ...o, lines: [7, 8, 9] });
          else push(2, [`Nhóm ${set(g)}: tổng ${neg(s)}`, `Group ${set(g)}: sum ${neg(s)}`], [`${eq}. Muốn về 0 cần <b>${neg(-s)}</b> từ nửa trái, nhưng set không có.`, `${eq}. To reach 0 we need <b>${neg(-s)}</b> from the left half, but the set does not have it.`], { ...o, lines: [7, 8, 9] });
        });
      }
      if (!ans) push(2, ["Hết nhóm để thử", "No groups left"], ["Không nửa nào tự về 0, và không cặp trái phải nào triệt tiêu nhau. Vậy chắc chắn <b>không chia được</b>.", "Neither half reaches 0 alone, and no left and right pair cancels. So a split is certainly <b>impossible</b>."], { ...base(), lines: [11] });
    }

    const end = ans ? { line: true, vals: true, A: found, B: rest } : { line: true, vals: true };
    push(3, ans ? ["Kết quả: true", "Result: true"] : ["Kết quả: false", "Result: false"], ans ? [`A = ${set(found)}: tổng ${sum(found, a)}, có ${found.length} số. B = ${set(rest)}: tổng ${sum(rest, a)}, có ${rest.length} số. Cả hai trung bình <b>${avg[0]}</b>.`, `A = ${set(found)}: sum ${sum(found, a)}, count ${found.length}. B = ${set(rest)}: sum ${sum(rest, a)}, count ${rest.length}. Both average <b>${avg[1]}</b>.`] : n < 2 ? ["Một số không thể chia thành hai nhóm khác rỗng.", "One number cannot fill two groups."] : ["Không nhóm nào, trừ cả mảng, có tổng độ lệch bằng 0.", "No group, apart from the whole array, has distances that sum to 0."], { ...end, lines: ans ? [from === "both" ? 10 : from === "left" ? 4 : 8] : [11] });
    push(3, ["Chi phí", "Cost"], ["Hai nửa, mỗi nửa cỡ 2^(n/2) nhóm: thời gian và bộ nhớ <b>O(2^(n/2))</b>. Với n = 30 là 32.768 nhóm mỗi nửa, thay vì hơn 1 tỉ.", "Two halves with about 2^(n/2) groups each: <b>O(2^(n/2))</b> time and memory. For n = 30 that is 32,768 per half instead of over 1 billion."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trừ đi trung bình để đích thành <b>0</b>. Khi 2^n quá lớn mà n chỉ vài chục, hãy <b>cắt đôi</b> rồi cho hai nửa tìm nhau qua một set.", "Subtract the average so the target becomes <b>0</b>. When 2^n is too big but n is only a few dozen, <b>cut in half</b> and let the halves find each other through a set."], end);
    return { a, v, n, T, half, avg, answer: ans, steps };
  },

  draw(st, g, { a, v, n, T, half, avg }) {
    const { W } = g, side = W >= 640, lab = 26, area = side ? W * .5 : W, pitch = Math.min(side ? 72 : 48, (area - lab - 22) / n), panel = side ? W - area - 10 : W, showP = st.sums || st.targets;
    const gap = st.cut ? 14 : 0, wide = pitch * n + gap, cw = pitch - 6, x0 = (side && showP ? area / 2 : W / 2) - wide / 2 + lab / 2, X = (i) => x0 + (i + .5) * pitch + (i >= half ? gap : 0);
    const neg = (x) => x < 0 ? `−${-x}` : String(x), big = Math.max(1, ...v.map(Math.abs)), h = side ? 100 : 50, mid = h + 26, yx = mid + h + 24, yv = yx + (side ? 40 : 33), ch = side ? 34 : 28, size = Math.min(side ? 19 : 16, cw * .46);
    const team = (i) => st.A?.includes(i) ? "A" : st.B?.includes(i) ? "B" : "", hue = (i) => team(i) === "A" ? "g0" : team(i) === "B" ? "g1" : st.pick.includes(i) ? i < half ? "g2" : "g3" : "line";
    if (st.line) {
      g.line("avg", x0 - 6, mid, x0 + wide + 6, mid, { c: "ink", w: 2, dash: true, layer: 2 });
      g.text("al", x0 + wide / 2, 9, [`đường kẻ: trung bình ${avg[0]}`, `line: average ${avg[1]}`], { size: 14, c: "ink" });
      a.forEach((_, i) => { const t = Math.abs(v[i]) / big * h, c = hue(i); if (t) g.box("b" + i, X(i), mid - Math.sign(v[i]) * t / 2, cw * .62, t, { r: 2, c: c === "line" ? "soft" : c, fill: "tint", on: c !== "line", from: [X(i), mid] }); });
    }
    g.text("lx", x0 - 16, yx, "x", { size: 16, bold: true, c: "ink" });
    a.forEach((x, i) => {
      const c = hue(i), on = c !== "line";
      g.box("x" + i, X(i), yx, cw, ch, { t: String(x), size: side ? 19 : 17, c, on, fill: on ? "tint" : "pane" });
      if (st.vals) g.box("v" + i, X(i), yv, cw, ch - 2, { t: neg(v[i]), size, c, on, fill: "none", dash: !on, from: [X(i), yx] });
      if (team(i)) g.text("t" + i, X(i), (st.vals ? yv : yx) + ch / 2 + 13, team(i), { size: 16, bold: true, c });
    });
    if (st.vals) g.text("lv", x0 - 16, yv, ["lệch", "gap"], { size: 13, bold: true, c: "ink" });
    const yh = yv + ch / 2 + 14;
    if (st.cut) {
      const lx = (X(0) + X(half - 1)) / 2, rx = (X(half) + X(n - 1)) / 2, cx = x0 + half * pitch + gap / 2;
      g.line("cut", cx, 22, cx, yh + 6, { c: "ink", w: 2 });
      g.text("hl", lx, yh, ["nửa trái", "left half"], { size: 14, c: "g2", bold: true });
      g.text("hr", rx, yh, ["nửa phải", "right half"], { size: 14, c: "g3", bold: true });
    }
    // Beside the bars on a wide screen, under them on a phone.
    const px = side ? area + 10 + panel / 2 : W / 2, py = side ? 66 : yh + 26, per = 7, bw = Math.min(side ? 62 : 47, panel / per), bh = side ? 32 : 26;
    if (st.targets) {
      g.text("ph", px, py, ["tổng cần có của nhóm k số", "sum needed by a group of k"], { size: 14 });
      const ks = a.slice(1).slice(0, 14);
      ks.forEach((_, q) => {
        const k = q + 1, x = T * k / n, whole = Number.isInteger(x), s = String(Math.round(x * 10) / 10), row = q / per | 0, len = Math.min(per, ks.length - row * per), bx = px + (q % per - (len - 1) / 2) * bw, y = py + 24 + row * (bh + 28);
        g.text("tk" + k, bx, y, "k=" + k, { size: 14, c: "ink" });
        g.box("tv" + k, bx, y + bh / 2 + 12, bw - 5, bh, { t: [s.replace(".", ","), s], size: 15, c: whole ? "g0" : "red", fill: whole ? "tint" : "none", dash: !whole });
      });
    }
    if (st.sums) {
      g.text("ph", px, py, ["set: các tổng bên trái", "set: sums from the left"], { size: 14, c: "g2", bold: true });
      if (!st.sums.length) g.text("empty", px, py + 32, ["(đang trống)", "(empty)"], { size: 14 });
      const list = st.sums.slice(0, 21), rows = Math.max(1, Math.ceil(list.length / per));
      list.forEach((s, q) => { const row = q / per | 0, len = Math.min(per, list.length - row * per), on = st.hot === s; g.box("s" + s, px + (q % per - (len - 1) / 2) * bw, py + (side ? 32 : 26) + row * (bh + 4), bw - 5, bh, { t: neg(s), size: side ? 17 : 15, c: on ? "red" : "g2", fill: "tint", on, from: [px, yv] }); });
      if (st.need) {
        const { s, whole, hit } = st.need, y = py + (side ? 48 : 32) + rows * (bh + 4);
        g.box("need", px, y, side ? 330 : 318, side ? 40 : 30, { t: s === 0 ? ["bên phải: 0, đủ rồi", "right side: 0, enough by itself"] : whole ? [`bên phải: ${neg(s)}, trọn nửa nên bỏ`, `right side: ${neg(s)}, full half, skip`] : hit ? [`bên phải: ${neg(s)}, cần ${neg(-s)}: có!`, `right side: ${neg(s)}, needs ${neg(-s)}: found!`] : [`bên phải: ${neg(s)}, cần ${neg(-s)}: không có`, `right side: ${neg(s)}, needs ${neg(-s)}: missing`], size: side ? 17 : 15, c: hit || s === 0 ? "red" : "g3", on: hit || s === 0, fill: "tint" });
      }
    }
    g.text("floor", 0, yh, "");
  },
};
