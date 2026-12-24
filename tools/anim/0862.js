const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 862, Shortest Subarray with Sum at Least K. Prefix sums become points on a chart, and a line k below the current point shows which starts are good enough while a deque drops useless points. Viewers play, pause, step or scrub, switch language, change speed and try random arrays. It reads like a monotonic queue visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[4, -3, 1, 5, -1, 3, -3], 6] },
    big: { name: ["Số lớn", "Bigger numbers"], input: [[84, -37, 32, 40, 95], 167] },
    none: { name: ["Không có đoạn nào", "No such subarray"], input: [[2, -1, 1, -2, 3], 5] },
  },
  random() {
    const pick = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), nums = Array.from({ length: pick(4, 7) }, () => Math.random() < .35 ? -pick(1, 4) : pick(1, 6));
    return [nums, pick(3, 9)];
  },
  code: [
    ["# prefix[j] = tổng của j số đầu tiên", "# prefix[j] = sum of the first j numbers"],
    "best = n + 1; dq = deque()",
    "for j in range(n + 1):",
    "    while dq and prefix[j] - prefix[dq[0]] >= k:",
    ["        best = min(best, j - dq.popleft())   # xong điểm đầu", "        best = min(best, j - dq.popleft())   # front is done"],
    "    while dq and prefix[dq[-1]] >= prefix[j]:",
    ["        dq.pop()                             # bị điểm j che", "        dq.pop()                             # beaten by j"],
    "    dq.append(j)",
    "return best if best <= n else -1",
  ],

  record([nums, k]) {
    const n = nums.length, P = [0], steps = [], sumOf = (a, b) => P[b] - P[a];
    nums.forEach((x) => P.push(P.at(-1) + x));
    // Plain check of every subarray for short inputs.
    let brute = n + 1;
    if (n <= 50) for (let a = 0; a < n; a++) for (let b = a + 1; b <= n; b++) if (sumOf(a, b) >= k) brute = Math.min(brute, b - a);
    // The run, kept as events.
    let best = n + 1, pair = null;
    const events = [], dq = [];
    for (let j = 0; j <= n; j++) {
      while (dq.length && P[j] - P[dq[0]] >= k) {
        const i = dq.shift(), better = j - i < best, was = best;
        if (better) { best = j - i; pair = [i, j]; }
        events.push({ type: "hit", j, i, better, was, best, dq: [...dq] });
      }
      const gone = [], front = dq[0];
      while (dq.length && P[dq.at(-1)] >= P[j]) gone.push(dq.pop());
      dq.push(j);
      events.push({ type: "push", j, gone, front, best, dq: [...dq] });
    }
    const found = best <= n, answer = found ? best : -1;
    if (n <= 50 && brute !== best) throw new Error("the run differs from trying every subarray");
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dq: [], dead: [], done: [], ...extra });
    const long = (x) => `${x} number${x === 1 ? "" : "s"}`, show = (a, b) => nums.slice(a, b).join(", "), S = (x) => x < 0 ? `(${x})` : x;

    push(0, [`Đoạn ngắn nhất có tổng ít nhất ${k}`, `The shortest run with sum at least ${k}`], [`Tìm một đoạn <b>liền nhau</b> có tổng ≥ <b>${k}</b> và ngắn nhất có thể. Trong mảng có thể có <b>số âm</b>.`, `Find <b>consecutive</b> numbers whose sum is ≥ <b>${k}</b>, using as few as possible. The array may hold <b>negative numbers</b>.`]);
    push(0, found ? [`Ở đây đáp án là ${best}`, `Here the answer is ${best}`] : ["Ở đây không có đoạn nào", "Here there is none"], found ? [`${best === 1 ? `Chỉ cần số ${show(...pair)}` : `Đoạn ${show(...pair)} có tổng <b>${sumOf(...pair)}</b>`}, dài <b>${best}</b>. Không đoạn nào ngắn hơn mà đủ ${k}.`, `${best === 1 ? `The single number ${show(...pair)} is enough` : `The run ${show(...pair)} sums to <b>${sumOf(...pair)}</b>`}: length <b>${best}</b>. Nothing shorter reaches ${k}.`] : [`Không đoạn nào có tổng tới ${k}, nên phải trả về <b>-1</b>.`, `No run reaches ${k}, so we must return <b>-1</b>.`], { span: pair });

    push(1, ["Thử mọi đoạn?", "Try every run?"], [`Mảng dài ${n} có ${n * (n + 1) / 2} đoạn. Nhưng mảng dài 100000 thì có khoảng <b>5 tỉ</b> đoạn: quá chậm.`, `An array of length ${n} has ${n * (n + 1) / 2} run${n === 1 ? "" : "s"}. But with 100000 numbers there are about <b>5 billion</b>: far too slow.`]);
    let l = 0, s = 0, win = n + 1, stuck = null;
    for (let r = 0; r < n; r++) {
      s += nums[r];
      while (l <= r && s >= k) { win = Math.min(win, r - l + 1); s -= nums[l++]; }
      if (pair && r + 1 === pair[1]) stuck = [l, r + 1, s];
    }
    if (win > best) push(1, ["Cửa sổ trượt bị số âm đánh lừa", "Negatives fool a sliding window"], [`Khi cửa sổ co lại còn ${show(stuck[0], stuck[1])}, tổng chỉ là ${stuck[2]} &lt; ${k} nên nó dừng. Nhưng bỏ tiếp tới khi còn ${show(...pair)} thì tổng lại <b>tăng lên ${sumOf(...pair)}</b>.`, `Once the window shrinks to ${show(stuck[0], stuck[1])}, the sum is only ${stuck[2]} &lt; ${k}, so it stops. Yet dropping more, down to ${show(...pair)}, <b>raises the sum to ${sumOf(...pair)}</b>.`], { span: pair, wide: stuck });
    else push(1, ["Cửa sổ trượt có đáng tin?", "Can we trust a sliding window?"], [`Bỏ bớt một số dương thì tổng giảm, nhưng bỏ một <b>số âm</b> thì tổng lại <b>tăng</b>. Cửa sổ không biết lúc nào nên dừng co. Lần này nó không sai, nhưng đó chỉ là may mắn.`, `Dropping a positive number lowers the sum, but dropping a <b>negative</b> one <b>raises</b> it. The window cannot tell when to stop shrinking. It is not wrong here, but only by luck.`]);

    const ex = pair || [0, Math.min(2, n)];
    push(2, ["Biến tổng thành hiệu của hai điểm", "Turn a sum into a gap between points"], [`Điểm j cao bằng tổng của j số đầu. Tổng của một đoạn = <b>độ cao điểm cuối − độ cao điểm đầu</b>. Ví dụ ${show(...ex)}: ${P[ex[1]]} − ${S(P[ex[0]])} = ${sumOf(...ex)}.`, `Point j is as high as the sum of the first j numbers. The sum of a run = <b>height at its end − height at its start</b>. For example ${show(...ex)}: ${P[ex[1]]} − ${S(P[ex[0]])} = ${sumOf(...ex)}.`], { chart: true, span: ex, join: ex, lines: [0] });
    const hj = found ? pair[1] : n;
    push(2, [`Kẻ vạch: độ cao điểm cuối trừ ${k}`, `Draw a line ${k} below the end point`], [`Lấy điểm ${hj} (cao ${P[hj]}) làm điểm cuối. Chỉ điểm đầu nào <b>chạm vạch ${P[hj] - k} hoặc nằm thấp hơn</b> mới cho tổng ≥ ${k}. Ta cần điểm như vậy <b>gần nhất</b>.`, `Take point ${hj} (height ${P[hj]}) as the end. Only a start that is <b>on the line ${P[hj] - k} or below it</b> gives a sum ≥ ${k}. We want the <b>nearest</b> such point.`], { chart: true, j: hj, level: P[hj] - k, lines: [3] });
    let dom = null;
    for (let a = 0; a < n && !dom; a++) if (P[a] >= P[a + 1]) dom = [a, a + 1];
    push(2, ["Bỏ điểm vừa cũ vừa cao", "Drop points that are older and higher"], dom ? [`Điểm ${dom[1]} đến sau mà <b>không cao hơn</b> điểm ${dom[0]}. Bắt đầu từ ${dom[1]} thì tổng không nhỏ hơn mà đoạn lại ngắn hơn, nên điểm ${dom[0]} <b>vô dụng</b> từ đó về sau.`, `Point ${dom[1]} comes later and is <b>no higher</b> than point ${dom[0]}. Starting at ${dom[1]} gives a sum at least as large and a shorter run, so point ${dom[0]} is <b>useless</b> from then on.`]
      : ["Nếu một điểm đến sau mà không cao hơn điểm trước, thì điểm trước <b>vô dụng</b>: nó cho tổng không lớn hơn và đoạn dài hơn. Ở đây các điểm luôn tăng nên không gặp.", "If a later point is no higher than an earlier one, the earlier one is <b>useless</b>: its sum is no larger and its run is longer. Here the points only rise, so it never happens."], { chart: true, dead: dom ? [dom[0]] : [], j: dom ? dom[1] : undefined, lines: [5, 6] });
    push(2, ["Bỏ điểm đã dùng xong", "Drop points that are finished"], ["Điểm đầu nào đã đủ tổng thì ghi độ dài rồi bỏ: điểm cuối đến sau chỉ làm đoạn <b>dài thêm</b>. Các điểm còn lại nằm trong một <b>deque</b>, từ thấp tới cao.", "Once a start reaches the sum, note the length and drop it: later ends only make the run <b>longer</b>. The remaining points wait in a <b>deque</b>, from low to high."], { chart: true, lines: [1, 3, 4] });

    const CAP = 26, dead = [], done = [];
    const list = (xs, w) => xs.length > 1 ? xs.slice(0, -1).join(", ") + ` ${w} ` + xs.at(-1) : String(xs[0]);
    events.forEach((e, t) => {
      const chips = [{ c: "red", t: [`vạch <strong>${P[e.j]} − ${k} = ${P[e.j] - k}</strong>`, `line <strong>${P[e.j]} − ${k} = ${P[e.j] - k}</strong>`] }, { c: "g3", t: [`ngắn nhất <strong>${e.best > n ? "?" : e.best}</strong>`, `shortest <strong>${e.best > n ? "?" : e.best}</strong>`] }];
      const look = { chart: true, j: e.j, level: P[e.j] - k, calc: chips };
      if (e.type === "hit") {
        if (t < CAP) push(2, [`Điểm ${e.i} đủ thấp: dài ${e.j - e.i}`, `Point ${e.i} is low enough: length ${e.j - e.i}`], [`${P[e.j]} − ${S(P[e.i])} = <b>${P[e.j] - P[e.i]}</b> ≥ ${k}. ${e.better ? "Ngắn nhất từ đầu tới giờ, <b>ghi lại</b>." : `Không ngắn hơn ${e.was}.`} Điểm ${e.i} xong việc, rời khỏi <b>đầu</b> deque.`, `${P[e.j]} − ${S(P[e.i])} = <b>${P[e.j] - P[e.i]}</b> ≥ ${k}. ${e.better ? "The shortest so far, so <b>keep it</b>." : `Not shorter than ${e.was}.`} Point ${e.i} is finished and leaves the <b>front</b>.`], { ...look, dq: e.dq, out: e.i, join: [e.i, e.j], span: [e.i, e.j], dead: [...dead], done: [...done], lines: [2, 3, 4] });
        done.push(e.i);
      } else {
        const first = e.front === undefined ? [e.j ? "Deque đang rỗng." : "Điểm 0 cao 0: chưa lấy số nào.", e.j ? "The deque is empty." : "Point 0 has height 0: nothing taken yet."] : [`Đầu deque là điểm ${e.front}, thấp nhất mà vẫn <b>cao hơn vạch</b>.`, `The front, point ${e.front}, is the lowest and still <b>above the line</b>.`];
        const back = e.gone.length ? [`Điểm ${list([...e.gone].reverse(), "và")} không thấp hơn điểm ${e.j}: <b>bỏ khỏi cuối</b>. Rồi thêm ${e.j}.`, `Point${e.gone.length > 1 ? "s" : ""} ${list([...e.gone].reverse(), "and")} ${e.gone.length > 1 ? "are" : "is"} no lower than point ${e.j}: <b>remove from the back</b>. Then add ${e.j}.`] : [`Thêm điểm ${e.j} vào cuối.`, `Add point ${e.j} at the back.`];
        dead.push(...e.gone);
        if (t < CAP) push(2, e.gone.length ? [`Điểm ${e.j} loại ${e.gone.length} điểm`, `Point ${e.j} removes ${e.gone.length} point${e.gone.length > 1 ? "s" : ""}`] : [`Điểm ${e.j} vào deque`, `Point ${e.j} joins the deque`], [`${first[0]} ${back[0]}`, `${first[1]} ${back[1]}`], { ...look, dq: e.dq, gone: e.gone, dead: [...dead], done: [...done], lines: e.gone.length ? [2, 3, 5, 6, 7] : [2, 3, 5, 7] });
        else if (t === events.length - 1) push(2, ["Tua nhanh", "Fast forward"], ["Các điểm còn lại được xử lý y như vậy.", "The remaining points are handled in the same way."], { ...look, dq: e.dq, dead: [...dead], done: [...done], lines: [2] });
      }
    });

    const end = { chart: true, span: pair, join: pair };
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], found ? [`Đoạn ngắn nhất gồm <b>${long(best).replace(/ numbers?/, " số")}</b>: ${show(...pair)}, tổng ${sumOf(...pair)}.`, `The shortest run has <b>${long(best)}</b>: ${show(...pair)}, with sum ${sumOf(...pair)}.`] : [`Không điểm cuối nào tìm được điểm đầu đủ thấp, nên trả về <b>-1</b>.`, `No end point ever found a start that was low enough, so return <b>-1</b>.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi điểm vào deque một lần và ra nhiều nhất một lần: thời gian <b>O(n)</b>. Tổng dồn và deque cần bộ nhớ <b>O(n)</b>.", "Each point enters the deque once and leaves at most once: <b>O(n)</b> time. The prefix sums and the deque take <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Có số âm thì đổi tổng thành <b>hiệu hai tổng dồn</b>. Rồi tự hỏi: ứng viên nào <b>không bao giờ thắng nữa</b>? Bỏ chúng đi, deque sẽ tự sắp thứ tự.", "With negative numbers, turn sums into <b>differences of prefix sums</b>. Then ask which candidates can <b>never win again</b>. Drop them, and the deque stays sorted by itself."], end);
    return { nums, k, n, P, answer, steps };
  },

  draw(st, g, { nums, n, P }) {
    const { W } = g, side = W >= 640, left = side ? 60 : 52, cw = Math.min(side ? 96 : 60, (W - left - 18) / n), x0 = left + (W - left - 18 - cw * n) / 2, X = (p) => x0 + p * cw;
    const ch = side ? 38 : 32, cy = ch / 2 + 4, top = cy + ch / 2 + (side ? 38 : 32), high = side ? 180 : 130, lo = Math.min(...P), hi = Math.max(...P), Y = (v) => top + (hi - v) / Math.max(1, hi - lo) * high, base = top + high + 26;
    // The array: number i sits between point i and point i + 1.
    nums.forEach((v, i) => {
      const on = st.span && i >= st.span[0] && i < st.span[1], wide = st.wide && i >= st.wide[0] && i < st.wide[1];
      g.box("a" + i, X(i + .5), cy, cw - 5, ch, { t: String(v), size: side ? 19 : 16, c: on ? "g1" : wide ? "red" : "line", fill: on ? "tint" : "pane", on: on || wide, dash: wide && !on, bold: on });
    });
    if (st.wide) {
      const bar = (key, [a, b], y, c, words) => { g.line(key, X(a) + 4, y, X(b) - 4, y, { c, w: 5 }); const half = t2(words) * 4 + 6; g.text(key + "t", Math.max(half, Math.min(W - half, (X(a) + X(b)) / 2)), y + 16, words, { c, bold: true, size: 14 }); }, t2 = (w) => g.t(w).length;
      const sum = (a, b) => P[b] - P[a];
      bar("w1", st.wide, cy + ch / 2 + 16, "red", [`cửa sổ dừng ở đây, tổng ${st.wide[2]}`, `the window stops here, sum ${st.wide[2]}`]);
      bar("w2", st.span, cy + ch / 2 + 58, "g1", [`ngắn hơn, tổng ${sum(...st.span)}`, `shorter, sum ${sum(...st.span)}`]);
    }
    if (st.chart) {
      if (st.level !== undefined) {
        // Below every point the line has no use, so it is drawn at the bottom edge.
        const y = Math.min(Y(st.level), top + high + 11);
        g.box("zone", (X(0) + X(n)) / 2, (y + top + high + 12) / 2, cw * n + 24, top + high + 12 - y, { c: "red", fill: "tint", edge: 0, r: 2, layer: 0, dim: .45 });
        g.line("level", X(0) - 12, y, X(n) + 12, y, { c: "red", w: 2, dash: true, layer: 1 });
        g.text("lt", X(0) - 16, y, String(st.level), { a: "end", size: 14, c: "red", bold: true });
      }
      for (let p = 0; p < n; p++) g.line("s" + p, X(p), Y(P[p]), X(p + 1), Y(P[p + 1]), { c: "line", w: 2 });
      if (st.join) g.line("join", X(st.join[0]), Y(P[st.join[0]]), X(st.join[1]), Y(P[st.join[1]]), { c: "g1", w: 4, layer: 1 });
      P.forEach((v, p) => {
        const now = p === st.j, live = st.dq.includes(p), out = st.out === p || st.join?.includes(p), dead = st.dead.includes(p), done = st.done.includes(p), r = side ? 18 : 15;
        g.box("p" + p, X(p), Y(v), r, r, { r: r / 2, c: now ? "red" : out ? "g1" : live ? "g2" : "soft", fill: now || out || live ? "solid" : "pane", edge: 2, dash: dead, dim: (dead || done) && !out && .55, layer: 2 });
        if (dead) g.text("x" + p, X(p), Y(v), "✕", { size: 13, c: "red", bold: true });
        const up = p === 0 ? P[1] <= v : v >= P[p - 1];
        g.text("v" + p, X(p), Y(v) + (up ? -1 : 1) * (r / 2 + 10), String(v), { size: side ? 16 : 14, c: now ? "red" : out ? "g1" : live ? "g2" : "ink", bold: now || out || live, dim: (dead || done) && !out && .6 });
        g.text("i" + p, X(p), base + 12, String(p), { size: 13, c: now ? "red" : "soft", bold: now });
      });
      g.text("il", X(0) - 14, base + 12, ["điểm", "point"], { a: "end", size: 13 });
    }
    // The deque, front on the left.
    const dy = base + (side ? 54 : 48), dw = side ? 46 : 38;
    if (st.calc) {
      const lx = Math.max(76, X(0));
      g.text("dl", lx - 10, dy, ["deque", "deque"], { a: "end", size: 14, bold: true, c: "g2" });
      g.box("dbox", (lx + X(n) + 8) / 2, dy, X(n) + 8 - lx, side ? 38 : 34, { fill: "none", r: 8, layer: 0 });
      st.dq.forEach((p, q) => g.box("d" + p, lx + 6 + (q + .5) * Math.min(dw, (X(n) + 2 - lx) / st.dq.length), dy, Math.min(dw, (X(n) + 2 - lx) / st.dq.length) - 5, 26, { t: String(p), size: 16, c: p === st.j ? "red" : "g2", fill: "tint", bold: true, from: p === st.j ? [X(p), Y(P[p])] : undefined }));
      g.text("dqf", lx + 8, dy + (side ? 30 : 27), ["đầu: thấp nhất", "front: lowest"], { a: "start", size: 13 });
      g.text("dqb", X(n) + 4, dy + (side ? 30 : 27), ["cuối: mới nhất", "back: newest"], { a: "end", size: 13 });
    }
    g.text("floor", 0, dy + 26, "");
  },
};
