const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 871, Minimum Number of Refueling Stops. A car drives as far as its fuel goes, collects the cans of every station it passes in a max-heap, and uses the biggest can only when it would run dry. Viewers play, pause, step or scrub, switch language, change speed and try random roads. It reads like a greedy and heap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [115, 30, [[10, 40], [25, 10], [38, 12], [50, 20], [70, 30]]] },
    two: { name: ["Hai lần dừng", "Two stops"], input: [100, 10, [[10, 60], [20, 30], [30, 30], [60, 40]]] },
    stuck: { name: ["Không tới được", "Out of reach"], input: [100, 20, [[10, 20], [30, 25], [80, 50]]] },
  },
  random() {
    const pick = (a, b) => a + Math.floor(Math.random() * (b - a + 1)), target = pick(8, 12) * 10, n = pick(4, 6), gap = Math.ceil(target * .11), out = [];
    let at = pick(4, 9);
    for (let i = 0; i < n && at < target * .88; i++) { out.push([at, pick(10, 40)]); at += gap + pick(0, 8); }
    return [target, pick(12, 40), out];
  },
  code: [
    ["heap = []            # xăng ở các trạm đã đi qua, chưa dùng", "heap = []            # fuel of passed, unused stations"],
    "reach, stops, i = startFuel, 0, 0",
    "while reach < target:",
    "    while i < len(stations) and stations[i][0] <= reach:",
    "        heappush(heap, -stations[i][1])",
    "        i += 1",
    "    if not heap: return -1",
    ["    reach += -heappop(heap)   # lấy can lớn nhất", "    reach += -heappop(heap)   # take the biggest can"],
    "    stops += 1",
    "return stops",
  ],

  record([target, startFuel, stations]) {
    const n = stations.length, steps = [], fuel = (i) => stations[i][1], pos = (i) => stations[i][0];
    const list = (xs, w) => xs.length > 1 ? xs.slice(0, -1).join(", ") + ` ${w} ` + xs.at(-1) : String(xs[0]), stopsEn = (k) => `${k} stop${k === 1 ? "" : "s"}`;
    // The run, kept as events.
    const events = [], order = (h) => [...h].sort((a, b) => fuel(b) - fuel(a) || a - b);
    let heap = [], used = [], reach = startFuel, i = 0, answer = 0;
    while (reach < target) {
      const fresh = [];
      while (i < n && pos(i) <= reach) { fresh.push(i); heap.push(i++); }
      heap = order(heap);
      events.push({ type: "drive", reach, fresh, heap: [...heap], used: [...used] });
      if (!heap.length) { answer = -1; events.push({ type: "stuck", reach, heap: [], used: [...used] }); break; }
      const take = heap.shift(), before = reach;
      reach += fuel(take); used.push(take); answer++;
      events.push({ type: "take", take, before, reach, heap: [...heap], used: [...used] });
    }
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, used: [], heap: [], passed: [], car: 0, tape: true, ...extra });
    const ok = answer >= 0, upTo = (r) => stations.map((_, k) => k).filter((k) => pos(k) <= r);

    push(0, [`Lái xe tới mốc ${target}`, `Drive to position ${target}`], [`Xe có <b>${startFuel}</b> xăng, mỗi đơn vị xăng đi được 1 đơn vị đường. ${n ? "Mỗi can trên đường là một trạm, số ghi trên can là lượng xăng." : "Trên đường không có trạm nào."}`, `The car has <b>${startFuel}</b> fuel and burns 1 per unit of road. ${n ? "Each can along the road is a station, and the number on it is its fuel." : "There are no stations on the way."}`], { car: 0 });
    push(0, ["Dừng ở trạm thì lấy hết xăng", "A stop takes all the fuel there"], [`Bình xăng <b>không giới hạn</b>. Cần số lần dừng <b>ít nhất</b> để tới đích, hoặc -1 nếu không tới được.`, `The tank has <b>no limit</b>. We want the <b>fewest stops</b> that reach the target, or -1 if it cannot be done.`], { car: 0, focus: true });
    push(0, ok ? answer ? [`Ở đây cần ${answer} lần dừng`, `Here ${stopsEn(answer)} ${answer === 1 ? "is" : "are"} needed`] : ["Ở đây không cần dừng", "Here no stop is needed"] : ["Ở đây không tới được", "Here it cannot be done"], ok ? answer ? [`Dừng ở mốc ${list([...used].sort((a, b) => a - b).map(pos), "và")}: tổng xăng ${[startFuel, ...[...used].sort((a, b) => a - b).map(fuel)].join(" + ")} = <b>${reach}</b> ≥ ${target}.`, `Stop at ${list([...used].sort((a, b) => a - b).map(pos), "and")}: total fuel ${[startFuel, ...[...used].sort((a, b) => a - b).map(fuel)].join(" + ")} = <b>${reach}</b> ≥ ${target}.`] : [`Xăng ban đầu ${startFuel} đã đủ cho ${target}: <b>0</b> lần dừng.`, `The starting fuel ${startFuel} already covers ${target}: <b>0</b> stops.`] : [`Lấy hết mọi can gặp được cũng chỉ tới mốc <b>${reach}</b>, nên trả về <b>-1</b>.`, `Even with every can within reach the car gets only to <b>${reach}</b>, so we return <b>-1</b>.`], { used: [...used].sort((a, b) => a - b), car: reach });

    push(1, ["Thử mọi cách chọn trạm?", "Try every choice of stations?"], [`Mỗi trạm có hai lựa chọn: dừng hoặc bỏ qua. ${n} trạm là 2^${n} = <b>${2 ** n}</b> cách. Đề cho tới 500 trạm thì không thể thử hết.`, `Each station can be used or skipped. ${n} station${n === 1 ? "" : "s"} give${n === 1 ? "s" : ""} 2^${n} = <b>${2 ** n}</b> choice${n === 0 ? "" : "s"}. With up to 500 stations we cannot try them all.`]);
    let at = 0, far = startFuel;
    const tried = [];
    while (far < target) {
      const next = stations.map((_, k) => k).filter((k) => pos(k) > at && pos(k) <= far).at(-1);
      if (next === undefined) break;
      at = pos(next); far += fuel(next); tried.push(next);
    }
    const made = far >= target;
    push(1, ["Cố chạy tới trạm xa nhất rồi mới đổ?", "Always go to the farthest station?"], !answer ? ["Ở đây xăng ban đầu đã đủ nên không thấy vấn đề. Nhưng trạm xa nhất có thể có <b>rất ít xăng</b>, còn trạm nhiều xăng thì đã lỡ chạy qua.", "Here the starting fuel is enough, so nothing goes wrong. But the farthest station may hold <b>very little fuel</b>, while a rich one was already passed."]
      : ok && !made ? [`Cách này dừng ở mốc ${list(tried.map(pos), "và")} rồi <b>hết xăng ở ${far}</b>. Trạm xa nhất có thể ít xăng, còn trạm nhiều xăng thì đã lỡ chạy qua.`, `This stops at ${list(tried.map(pos), "and")}, then <b>runs dry at ${far}</b>. The farthest station may hold little fuel, while a richer one was driven past.`]
      : ok && tried.length > answer ? [`Cách này dừng <b>${tried.length}</b> lần, trong khi chỉ cần ${answer}. Trạm xa nhất có thể ít xăng, còn trạm nhiều xăng thì đã lỡ chạy qua.`, `This makes <b>${stopsEn(tried.length)}</b>, but ${answer} would do. The farthest station may hold little fuel, while a richer one was driven past.`]
      : [`Ở đây kết quả vẫn đúng, nhưng chỉ là may mắn: trạm xa nhất có thể có <b>rất ít xăng</b>, còn trạm nhiều xăng thì đã lỡ chạy qua.`, `Here the result is still right, but only by luck: the farthest station may hold <b>very little fuel</b>, while a rich one was already passed.`], { used: tried, car: far, bad: ok && answer > 0 && (!made || tried.length > answer) });

    push(2, ["Ý chính: đừng quyết định sớm", "Key idea: do not decide early"], ["Đi qua trạm nào thì <b>ghi nhớ can xăng</b> của trạm đó, chưa tính là dừng. Chỉ khi sắp hết xăng mới chọn: đáng lẽ nên đổ ở đâu?", "When passing a station, just <b>remember its can</b> without counting a stop. Only when the fuel runs out do we ask: where should we have stopped?"], { focus: true, lines: [0, 1] });
    push(2, ["Chọn muộn mà vẫn hợp lệ", "Choosing late is still fair"], ["Bình không giới hạn, nên đổ lúc đi qua hay tính lại về sau đều cho <b>cùng một tầm đi</b>. Vậy cứ lấy <b>can lớn nhất</b> đã đi qua: mỗi lần dừng đi được xa nhất.", "With no tank limit, filling up on the way or counting it later gives <b>the same reach</b>. So take the <b>biggest can</b> we passed: each stop then buys the most road."], { focus: true, lines: [0, 7] });
    let place = 0;
    events.forEach((e) => {
      const calc = [{ c: "g2", t: [`tầm đi <strong>${e.reach}</strong>`, `reach <strong>${e.reach}</strong>`] }, { c: "red", t: [`số lần dừng <strong>${e.used.length}</strong>`, `stops <strong>${e.used.length}</strong>`] }], base = { used: e.used, heap: e.heap, calc };
      if (e.type === "drive") {
        const names = e.fresh.map(fuel);
        push(2, [`Chạy tới hết xăng: mốc ${e.reach}`, `Drive until empty: position ${e.reach}`], e.fresh.length ? [`Trên đường đi qua ${e.fresh.length} trạm. Cất ${e.fresh.length === 1 ? "can" : "các can"} <b>${list(names, "và")}</b> vào max-heap, chưa tính lần dừng nào.`, `The car passes ${e.fresh.length} station${e.fresh.length === 1 ? "" : "s"}. Put ${e.fresh.length === 1 ? "can" : "cans"} <b>${list(names, "and")}</b> in the max-heap without counting a stop.`] : ["Đoạn này <b>không có trạm mới</b> nào. Đành trông vào những can còn trong heap.", "There is <b>no new station</b> on this stretch. We depend on the cans left in the heap."], { ...base, passed: upTo(e.reach), fresh: e.fresh, car: e.reach, lines: [2, 3, 4, 5] });
        place = e.reach;
      } else if (e.type === "take") push(2, [`Lấy can lớn nhất: ${fuel(e.take)}`, `Take the biggest can: ${fuel(e.take)}`], [`Coi như đã dừng ở mốc ${pos(e.take)}. Tầm đi: ${e.before} + ${fuel(e.take)} = <b>${e.reach}</b>${e.reach >= target ? `, đủ tới ${target}.` : `, vẫn chưa tới ${target}.`}`, `Count a stop at position ${pos(e.take)}. Reach: ${e.before} + ${fuel(e.take)} = <b>${e.reach}</b>${e.reach >= target ? `, enough for ${target}.` : `, still short of ${target}.`}`], { ...base, passed: upTo(e.before), take: e.take, car: place, lines: [7, 8] });
      else push(2, ["Hết xăng, heap cũng rỗng", "No fuel, and the heap is empty"], [`Mọi can đã đi qua đều dùng hết mà vẫn kẹt ở mốc <b>${e.reach}</b>. Không có cách nào tới đích.`, `Every can we passed is used, and we are stuck at <b>${e.reach}</b>. No plan can reach the target.`], { ...base, passed: upTo(e.reach), car: e.reach, bad: true, lines: [6] });
    });
    if (ok) push(2, ["Chạy thẳng tới đích", "Drive on to the target"], [`Tầm đi ${reach} ≥ ${target}, vòng lặp dừng. ${answer ? "Các can còn lại không cần dùng tới." : "Không cần can nào cả."}`, `Reach ${reach} ≥ ${target}, so the loop ends. ${answer ? "Any other cans are not needed." : "No can is needed."}`], { used, heap, passed: upTo(target), car: target, lines: [2] });

    const end = { used, heap: [], passed: upTo(Math.min(reach, target)), car: Math.min(reach, target), bad: !ok };
    push(3, [`Đáp án: ${answer}`, `Answer: ${answer}`], ok ? answer ? [`Dừng <b>${answer}</b> lần. Mỗi lần ta lấy can lớn nhất có thể lấy, nên không cách nào tới đích với ít lần dừng hơn.`, `<b>${stopsEn(answer)}</b>. Each time we took the biggest can available, so no plan gets there with fewer.`] : ["Không cần dừng lần nào: <b>0</b>.", "No stop is needed: <b>0</b>."] : ["Lấy hết các can đã đi qua vẫn không tới, nên trả về <b>-1</b>.", "Even with every can we passed the target is out of reach, so return <b>-1</b>."], { ...end, lines: [ok ? 9 : 6] });
    push(3, ["Chi phí", "Cost"], ["Mỗi can vào heap một lần và ra nhiều nhất một lần, mỗi lần O(log n): thời gian <b>O(n log n)</b>, bộ nhớ <b>O(n)</b>.", "Each can enters the heap once and leaves at most once, at O(log n) each: <b>O(n log n)</b> time, <b>O(n)</b> memory."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi chưa biết lựa chọn nào tốt, hãy <b>cất các lựa chọn vào heap</b> và chỉ dùng cái tốt nhất <b>khi buộc phải dùng</b>. Tham lam kiểu “hối hận muộn”.", "When you cannot tell which choice is good yet, <b>store the options in a heap</b> and use the best one <b>only when forced to</b>. This is greedy with hindsight."], end);
    return { target, startFuel, stations, answer, steps };
  },

  draw(st, g, { target, startFuel, stations }) {
    const { W } = g, side = W >= 640, x0 = side ? 40 : 20, x1 = W - (side ? 70 : 40), X = (p) => x0 + Math.min(p, target) / target * (x1 - x0), past = x1 + (side ? 40 : 28);
    const cw = side ? 48 : 28, ch = side ? 38 : 30, road = side ? 118 : 92, tape = road + (side ? 82 : 74), store = tape + (side ? 90 : 84);
    // The road, the stations and the car.
    g.line("road", x0 - 8, road, past - 6, road, { c: "ink", w: 4 });
    g.text("p0", x0, road + 16, "0", { size: 14 });
    g.line("goal", x1, road, x1, road - (side ? 78 : 62), { c: "g2", w: 3 });
    g.box("flag", x1 + (side ? 24 : 17), road - (side ? 68 : 53), side ? 48 : 34, 20, { t: ["đích", "goal"], size: side ? 15 : 13, c: "g2", fill: "solid", r: 2 });
    g.text("p1", x1, road + 16, String(target), { size: 14, c: "g2", bold: true });
    stations.forEach(([p, f], i) => {
      const x = X(p), used = st.used.includes(i), kept = st.heap.includes(i), y = side ? 26 : 20;
      g.line("pole" + i, x, y + ch / 2, x, road, { c: used ? "g2" : kept ? "g1" : "line", w: 2 });
      g.box("s" + i, x, y, cw, ch, { t: String(f), size: side ? 18 : 15, bold: used || kept, c: used ? "g2" : kept ? "g1" : "soft", fill: used || kept || st.focus ? "tint" : "pane", on: used || kept, r: 5, pop: st.take === i });
      g.text("sp" + i, x, road + 16, String(p), { size: 13 });
      if (used) g.text("su" + i, x + 9, y + ch / 2 + 9, "✓", { size: 14, c: "g2", bold: true });
    });
    const cx = Math.min(X(st.car), x1), by = road - (side ? 13 : 11), bw = side ? 46 : 32, bh = side ? 14 : 11;
    g.box("cab", cx, by - bh * .8, bw * .5, bh, { c: "red", fill: "solid", r: 4, edge: 0, layer: 2 });
    g.box("body", cx, by, bw, bh, { c: "red", fill: "solid", r: 4, edge: 0, layer: 2 });
    for (const s of [-1, 1]) g.box("wheel" + s, cx + s * bw * .27, road - 5, side ? 11 : 9, side ? 11 : 9, { c: "ink", fill: "solid", r: 6, layer: 2 });
    // The fuel, laid along the road: every can is as long as the road it pays for.
    const th = side ? 32 : 28;
    g.text("tt", x0 - 6, tape - th / 2 - 13, ["Xăng đã dùng, trải dài theo đường:", "Fuel used, laid along the road:"], { a: "start", size: 14 });
    let from = 0;
    const seg = (key, amount, o) => {
      const a = X(from), over = from + amount > target, b = over ? past : X(from + amount), w = Math.max(2, b - a - 2);
      if (from <= target) g.box(key, (a + b) / 2, tape, w, th, { r: 4, ...o });
      // The number stays clear of the goal line.
      const mid = !over ? (a + b) / 2 : x1 - a > 26 ? (a + x1) / 2 : (x1 + past) / 2;
      if (from <= target && w > 21) g.text(key + "n", mid, tape, String(amount), { size: 16, bold: true, c: "ink" });
      from += amount;
    };
    seg("start", startFuel, { c: "g0", fill: "tint" });
    st.used.forEach((i) => seg("f" + i, stations[i][1], { c: "g2", fill: "tint", on: st.take === i }));
    g.line("goal2", x1, tape - th / 2 - 5, x1, tape + th / 2 + 5, { c: "g2", w: 3, layer: 2 });
    const end = Math.min(X(from), past);
    if (from < target) g.text("end", Math.max(x0 + 10, end), tape + th / 2 + 13, st.bad ? [`hết xăng ở ${from}`, `runs dry at ${from}`] : String(from), { size: 14, c: st.bad ? "red" : "ink", bold: true });
    // Cans that were passed but not used yet, biggest first.
    if (st.part === 2) {
      const bw2 = side ? 52 : 40, sh = side ? 44 : 38;
      g.text("ht", x0 - 6, store - sh / 2 - 13, ["Max-heap: can đã đi qua, chưa dùng", "Max-heap: cans passed, not used"], { a: "start", size: 14, c: "g1", bold: true });
      g.box("hb", (x0 - 6 + past) / 2, store, past - x0 + 6, sh, { fill: "none", r: 8, layer: 0 });
      st.heap.forEach((i, k) => { const w = Math.min(bw2, (past - x0) / st.heap.length); g.box("f" + i, x0 + 2 + (k + .5) * w, store, w - 6, sh - 12, { t: String(stations[i][1]), size: 16, bold: true, c: "g1", fill: "tint", on: k === 0, r: 5, from: st.fresh?.includes(i) ? [X(stations[i][0]), side ? 26 : 20] : undefined }); });
      if (!st.heap.length) g.text("he", (x0 + past) / 2, store, ["trống", "empty"], { size: 14 });
      else g.text("hm", x0 + 2, store + sh / 2 + 12, ["lớn nhất ở đầu", "biggest first"], { a: "start", size: 13 });
    }
    g.text("floor", 0, store + 26, "");
  },
};
