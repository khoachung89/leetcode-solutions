const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3739, Count Subarrays With Majority Element II. Walk up for the target and down for anything else; a stretch is good when it ends higher than it started, so count earlier points below the current height, which changes simply because every step is exactly one. Viewers play, pause, step or scrub, switch language, change speed and try random rows. It reads like a mountain path prefix sum visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[2, 1, 2, 2, 3, 1, 2], 2] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[1, 2, 2, 3], 2] },
    absent: { name: ["Không có số cần tìm", "Target never appears"], input: [[1, 2, 3], 4] },
  },
  random() {
    const n = 5 + Math.floor(Math.random() * 4);
    return [Array.from({ length: n }, () => (Math.random() < .55 ? 2 : [1, 3][Math.floor(Math.random() * 2)])), 2];
  },
  code: [
    ["cnt[0] = 1            # mốc xuất phát", "cnt[0] = 1            # the starting point"],
    ["bal = 0, below = 0    # độ cao, số mốc thấp hơn", "bal = 0, below = 0    # height, points below it"],
    ["for x in nums:", "for x in nums:"],
    ["    if x == target:   # đi lên", "    if x == target:   # go up"],
    "        below += cnt[bal]; bal += 1",
    ["    else:             # đi xuống", "    else:             # go down"],
    "        bal -= 1; below -= cnt[bal]",
    ["    ans += below      # đoạn tốt kết thúc ở đây", "    ans += below      # good stretches ending here"],
    "    cnt[bal] += 1",
    "return ans",
  ],

  record([nums, target]) {
    const n = nums.length, steps = [], pic = n <= 9 && Math.max(...nums, target) < 1000, num = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, "."), numE = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ","), es = (x) => (x === 1 ? "" : "s"), push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text, ...extra }); }, sg = (x) => (x < 0 ? `−${-x}` : `${x}`);
    const cnt = Array(2 * n + 2).fill(0), P = [0], log = []; cnt[n] = 1; let bal = 0, below = 0, ans = 0; nums.forEach((x, i) => { const up = x === target, old = below, from = bal; let ch; if (up) { ch = cnt[bal + n]; below += ch; bal++; } else { bal--; ch = cnt[bal + n]; below -= ch; } ans += below; cnt[bal + n]++; P.push(bal); if (pic) log.push({ i, x, up, old, ch, below, bal, from, ans }); }); const answer = ans;
    let lazy = 0; if (n <= 3000) { let c = 0, z = 0; for (let j = 1; j <= n; j++) for (let i = 0; i < j; i++) { c += P[i] < P[j]; z += P[i] === P[j]; } if (c !== answer) throw new Error("the running count differs from comparing every pair"); lazy = c + z; } else lazy = null; const bad = lazy !== null && lazy !== answer; let ex = null, eq = null; for (let j = 1; j <= Math.min(n, 60) && (!ex || !eq); j++) for (let i = 0; i < j; i++) { if (!ex && j - i >= 3 && P[i] < P[j]) ex = [i, j]; if (!eq && P[i] === P[j]) eq = [i, j]; } if (!ex) for (let j = 1; j <= Math.min(n, 60) && !ex; j++) for (let i = 0; i < j; i++) if (P[i] < P[j]) { ex = [i, j]; break; } const sh = ([i, j]) => nums.slice(i, j).join(" "), tc = ([i, j]) => nums.slice(i, j).filter((v) => v === target).length;

    push(0, ["Số chiếm quá nửa", "More than half"], [`Đếm các đoạn liền nhau mà số <b>${num(target)}</b> chiếm <b>hơn một nửa</b>. ${ex ? `Ví dụ đoạn ${sh(ex)} có ${tc(ex)} số ${num(target)} trong ${ex[1] - ex[0]} số.` : `Ở đây không có số ${num(target)} nào nên không có đoạn nào.`}`, `Count the stretches in which <b>${numE(target)}</b> makes up <b>more than half</b>. ${ex ? `For instance ${sh(ex)} has ${tc(ex)} of them among ${ex[1] - ex[0]} number${es(ex[1] - ex[0])}.` : `Here ${numE(target)} never appears, so there are none.`}`], { seg: ex });
    push(0, ["Có bao nhiêu đoạn?", "How many stretches?"], [`Ở đây có <b>${num(answer)}</b> đoạn như vậy.`, `Here there ${answer === 1 ? "is" : "are"} <b>${numE(answer)}</b> such stretch${answer === 1 ? "" : "es"}.`]);
    push(1, ["Đúng một nửa thì sao?", "What about exactly half?"], bad ? [`Nếu tính cả những đoạn chiếm <b>đúng một nửa</b> thì ra <b>${num(lazy)}</b> thay vì <b>${num(answer)}</b>. ${eq && eq[1] - eq[0] <= 8 ? `Đoạn ${sh(eq)} chỉ đạt đúng một nửa nên không được tính.` : ""}`, `Counting those with <b>exactly half</b> as well gives <b>${numE(lazy)}</b> instead of <b>${numE(answer)}</b>. ${eq && eq[1] - eq[0] <= 8 ? `The stretch ${sh(eq)} only reaches half, so it does not count.` : ""}`] : ["Đúng một nửa thì <b>không được tính</b>. Ở đây tình cờ không có đoạn nào như vậy, nhưng rất dễ nhầm khi so sánh.", "Exactly half <b>does not count</b>. Here no stretch happens to hit it, but it is an easy slip when comparing."], { seg: eq, bad: true });
    push(1, ["Thử mọi đoạn?", "Try every stretch?"], ["Với 100.000 số có khoảng <b>5 tỉ</b> đoạn. Quá nhiều.", "With 100,000 numbers there are about <b>5 billion</b> stretches. Far too many."]);
    push(2, ["Đổi thành đường lên xuống", "Turn it into a path"], [`Gặp số ${num(target)} thì đi <b>lên 1</b>, gặp số khác thì đi <b>xuống 1</b>. Số ${num(target)} chiếm quá nửa đoạn chính là <b>điểm cuối cao hơn điểm đầu</b>.`, `On ${numE(target)} go <b>up 1</b>, on anything else go <b>down 1</b>. More than half of a stretch being ${numE(target)} means exactly that it <b>ends higher than it began</b>.`], { path: n, seg: ex, lines: [2, 3, 5] });
    push(2, ["Mỗi bước chỉ lệch đúng 1", "Each step moves by exactly 1"], ["Ở mỗi điểm, cần biết có bao nhiêu điểm trước đó <b>nằm thấp hơn</b>. Vì chỉ lên hay xuống 1, con số này chỉ thay đổi bởi <b>một độ cao duy nhất</b>. Nhớ mỗi độ cao có mấy điểm là đủ.", "At each point we need how many earlier points lie <b>lower</b>. Since we move by 1, that number changes by <b>one single height</b>. Remembering how many points sit at each height is enough."], { path: 0, below: 0, ans: 0, lines: [0, 1] });
    for (const e of log) push(2, e.up ? [`Gặp ${e.x}: lên độ cao ${sg(e.bal)}`, `Meet ${e.x}: up to height ${sg(e.bal)}`] : [`Gặp ${e.x}: xuống độ cao ${sg(e.bal)}`, `Meet ${e.x}: down to height ${sg(e.bal)}`], [(e.up ? `${e.ch} điểm ở độ cao ${sg(e.from)} giờ thành <b>thấp hơn</b>: ${e.old} + ${e.ch} = <b>${e.below}</b>.` : `${e.ch} điểm ở độ cao ${sg(e.bal)} <b>không còn thấp hơn</b>: ${e.old} − ${e.ch} = <b>${e.below}</b>.`) + ` Vậy có ${e.below} đoạn tốt kết thúc ở đây, tổng <b>${e.ans}</b>.`, (e.up ? `${e.ch} point${es(e.ch)} at height ${sg(e.from)} ${e.ch === 1 ? "is" : "are"} now <b>lower</b>: ${e.old} + ${e.ch} = <b>${e.below}</b>.` : `${e.ch} point${es(e.ch)} at height ${sg(e.bal)} ${e.ch === 1 ? "is" : "are"} <b>no longer lower</b>: ${e.old} − ${e.ch} = <b>${e.below}</b>.`) + ` So ${e.below} good stretch${e.below === 1 ? " ends" : "es end"} here, total <b>${e.ans}</b>.`], { path: e.i + 1, cur: true, below: e.below, ans: e.ans, chg: e.up ? e.from : e.bal, up: e.up, lines: e.up ? [3, 4, 7, 8] : [5, 6, 7, 8] });
    const end = { path: n, ans: answer, final: true }; push(3, [`Đáp án: ${num(answer)}`, `Answer: ${numE(answer)}`], [pic ? `Cộng số đoạn tốt kết thúc ở từng chỗ: ${log.map((e) => e.below).join(" + ")} = <b>${num(answer)}</b>.` : `Tổng cộng có <b>${num(answer)}</b> đoạn.`, pic ? `Add the good stretches ending at each place: ${log.map((e) => e.below).join(" + ")} = <b>${numE(answer)}</b>.` : `There are <b>${numE(answer)}</b> stretches in all.`], { ...end, lines: [9] });
    push(3, ["Chi phí", "Cost"], ["Mỗi số vài phép tính: <b>O(n)</b> thời gian, một mảng đếm O(n). Không cần cây hay sắp xếp.", "A few operations per number: <b>O(n)</b> time and one O(n) array of counts. No tree, no sorting."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["“Chiếm quá nửa” thì đổi thành <b>+1 và −1</b>. Khi con số chỉ nhích từng 1 đơn vị, nhiều câu hỏi đếm có thể <b>cập nhật ngay</b> thay vì tính lại.", "For “more than half”, switch to <b>+1 and −1</b>. When a value moves by just 1, many counting questions can be <b>updated at once</b> instead of recomputed."], end);
    return { nums, target, n, pic, P, answer, steps };
  },

  draw(st, g, { nums, target, n, pic, P }) {
    const { W } = g, side = W >= 640; if (!pic) { g.text("big", W / 2, 60, [`${n} số, tìm ${target}`, `${n} numbers, target ${target}`], { size: 16, c: "soft" }); g.text("floor", 0, 120, ""); return; }
    const L = 34, Rr = side ? 90 : 62, a = Math.min(64, (W - L - Rr) / n), x0 = W / 2 - (n * a + L + Rr) / 2 + L, X = (j) => x0 + j * a, hi = Math.max(...P), lo = Math.min(...P), h = Math.max(22, Math.min(34, 170 / (hi - lo + 1))), y0 = 84, Y = (v) => y0 + (hi - v) * h, bot = Y(lo), small = { size: side ? 14 : 12.5, c: "soft" }, sg = (v) => (v < 0 ? `−${-v}` : `${v}`), T = st.path, j = T;
    if (st.seg) g.box("seg", (X(st.seg[0]) + X(st.seg[1])) / 2, 24, (st.seg[1] - st.seg[0]) * a, 42, { c: st.bad ? "red" : "g2", fill: "tint", r: 9, layer: 0 });
    nums.forEach((v, i) => { const t = v === target, cur = st.cur && i === T - 1; g.box("n" + i, X(i) + a / 2, 24, Math.min(40, a - 6), 32, { t: v, size: 17, bold: true, r: 8, c: t ? "g1" : "g0", fill: cur ? "solid" : t ? "tint" : "pane", on: cur, dim: st.cur && i >= T && .45 }); });
    if (T === undefined) { g.text("cap", W / 2, 62, [`cam: số cần tìm (${target})`, `orange: the target (${target})`], { ...small, c: "g1" }); g.text("floor", 0, bot + 62, ""); return; }
    for (let v = lo; v <= hi; v++) { g.line("g" + v, X(0) - 6, Y(v), X(n) + 6, Y(v), { c: "line", w: 1, layer: 0 }); g.text("y" + v, X(0) - 14, Y(v), sg(v), { a: "end", size: 12.5, c: "soft" }); }
    if (st.cur) g.line("lev", X(0) - 6, Y(P[j]), X(n) + 6, Y(P[j]), { c: "g1", w: 1.5, dash: true, layer: 0 });
    for (let i = 1; i <= T; i++) g.line("p" + i, X(i - 1), Y(P[i - 1]), X(i), Y(P[i]), { c: P[i] > P[i - 1] ? "g1" : "g0", w: 3, layer: 0 });
    for (let i = 0; i <= T; i++) { const me = st.cur && i === T, low = st.cur && i < T && P[i] < P[T], e = st.seg && !st.cur && (i === st.seg[0] || i === st.seg[1]); g.box("d" + i, X(i), Y(P[i]), me || e ? 18 : 14, me || e ? 18 : 14, { r: 9, c: me ? "g1" : low || e ? "g2" : "soft", fill: me || low || e ? "solid" : "pane", layer: 1, dim: st.cur && !me && !low && .6 }); }
    if (st.ans !== undefined && !st.final) { const bx = X(n) + (side ? 48 : 36); g.text("ch", bx, y0 - 20, st.cur ? ["trước đó", "earlier"] : ["số điểm", "points"], { ...small, size: 12 }); for (let v = lo; v <= hi; v++) { const c = P.slice(0, st.cur ? T : T + 1).filter((q) => q === v).length, hot = st.cur && v === st.chg, low = st.cur && v < P[T]; g.box("c" + v, bx, Y(v), 30, Math.min(22, h - 3), { t: c, size: 14, bold: hot || low, r: 6, c: low ? "g2" : hot ? "red" : c ? "soft" : "line", fill: hot ? "solid" : low ? "tint" : "pane" }); } }
    const y = bot + 28; g.text("k", W / 2, y, st.cur ? ["xanh lá: các điểm thấp hơn", "green: the points lower than this"] : st.seg ? ["điểm cuối cao hơn điểm đầu", "the end is higher than the start"] : st.final ? ["đường đi hoàn chỉnh", "the whole path"] : ["cam: đi lên · xanh dương: đi xuống", "orange: up · blue: down"], small);
    if (st.ans !== undefined) g.text("s", W / 2, y + 22, st.cur ? [`thấp hơn: ${st.below} · tổng: ${st.ans}`, `lower: ${st.below} · total: ${st.ans}`] : [`tổng: ${st.ans}`, `total: ${st.ans}`], { size: 16, bold: true, c: "g2" });
    g.text("floor", 0, bot + 62, "");
  },
};
