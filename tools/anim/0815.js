const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 815, Bus Routes. Buses are drawn as coloured lines on a transit map whose columns are stops, and a breadth-first search rides one more bus per level until the target stop is reached. Viewers play, pause, step or scrub, switch language, change speed and try random maps. It reads like a metro route planner.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[1, 2, 3, 4, 5], [1, 6], [6, 7], [7, 8], [5, 8]], 1, 8] },
    chain: { name: ["Phải đổi ba xe", "Three buses in a row"], input: [[[1, 2, 3], [2, 4], [3, 5, 6], [4, 5], [6, 7]], 1, 7] },
    none: { name: ["Không tới được", "Out of reach"], input: [[[1, 3, 5], [2, 4], [3, 6], [4, 7]], 1, 7] },
  },
  random() {
    const n = 6 + Math.floor(Math.random() * 3), pick = (k) => { const all = Array.from({ length: n }, (_, i) => i + 1); while (all.length > k) all.splice(Math.floor(Math.random() * all.length), 1); return all; };
    const routes = Array.from({ length: 3 + Math.floor(Math.random() * 3) }, () => pick(2 + Math.floor(Math.random() * 2))), ends = pick(2);
    return [routes, ...(Math.random() < .5 ? ends : ends.reverse())];
  },
  code: [
    "if source == target: return 0",
    ["buses_at = {stop: buses serving it}   # trạm -> các xe", "buses_at = {stop: buses serving it}   # stop -> buses"],
    "used, seen = set(), {source}",
    "queue, rides = deque([source]), 0",
    "while queue:",
    ["    rides += 1                        # lên thêm một xe", "    rides += 1                        # board one more bus"],
    "    for stop in this level of queue:",
    "        for bus in buses_at[stop]:",
    "            if bus in used: continue",
    ["            used.add(bus)             # mỗi xe chỉ đi một lần", "            used.add(bus)             # ride each bus only once"],
    "            for nxt in routes[bus]:",
    "                if nxt == target: return rides",
    "                if nxt not in seen: seen.add(nxt); queue.append(nxt)",
    "return -1",
  ],

  record([routes, source, target]) {
    const steps = [], stops = [...new Set([...routes.flat(), source, target])].sort((a, b) => a - b), at = {}, name = (b) => String.fromCharCode(65 + b % 26), S = (k, w) => `${k} ${w}${k === 1 ? "" : w === "bus" ? "es" : "s"}`;
    routes.forEach((r, b) => r.forEach((s) => (at[s] ||= []).push(b)));
    const dist = { [source]: 0 }, used = [], from = {};
    let queue = [], answer = -1, rides = 0;
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dist: { ...dist }, used: [...used], queue: [...queue], ...extra });
    // The answer, worked out first so that the trap can use real numbers.
    const plan = BUSES(routes, source, target);

    push(0, ["Mỗi xe chạy vòng mãi", "Every bus loops forever"], [`Mỗi đường màu là một xe, chấm tròn là <b>trạm nó dừng</b>. Đi hết đường, xe quay lại đầu. Cột là số hiệu trạm.`, "Each coloured line is a bus, and a dot is a <b>stop it serves</b>. At the end of its line the bus starts over. Columns are stop numbers."]);
    push(0, [`Từ trạm ${source} tới trạm ${target}`, `From stop ${source} to stop ${target}`], source === target ? ["Điểm đầu và điểm cuối là một. Hỏi phải lên <b>ít nhất bao nhiêu xe</b>?", "Start and target are the same stop. What is the <b>fewest buses</b> to board?"] : ["Chỉ được đi bằng xe buýt. Hỏi phải lên <b>ít nhất bao nhiêu xe</b>? Không tới được thì trả về −1.", "You may travel by bus only. What is the <b>fewest buses</b> you must board? If it cannot be done, return −1."], { ends: true });
    const shared = stops.filter((s) => at[s]?.length > 1);
    push(0, ["Đổi xe ở trạm chung", "Change at a shared stop"], shared.length ? [`Hai chấm cùng cột là cùng một trạm, nên xuống xe này lên xe kia được. Ở đây có ${shared.length} trạm như vậy: ${shared.join(", ")}.`, `Two dots in one column are the same stop, so you can step from one bus to the other. There ${shared.length === 1 ? "is 1 such stop" : `are ${shared.length} such stops`} here: ${shared.join(", ")}.`] : ["Hai chấm cùng cột là cùng một trạm, đổi xe được ở đó. Ở đây không trạm nào có hai xe.", "Two dots in one column are the same stop, where you can change buses. Here no stop has two buses."], { ends: true, link: true });

    const hop = plan.short;
    if (hop && hop.legs.length > plan.answer) push(1, ["Đi qua ít trạm nhất?", "Pass the fewest stops?"], [`Đường ngắn nhất tính theo trạm chỉ có ${hop.hops} chặng, nhưng phải lên <b>${hop.legs.length} xe</b>. Trong khi có cách chỉ cần <b>${plan.answer} xe</b>. Ta đang đếm nhầm thứ.`, `The shortest trip by stops has only ${S(hop.hops, "hop")}, but it needs <b>${S(hop.legs.length, "bus")}</b>. Another trip needs just <b>${plan.answer}</b>. We would be counting the wrong thing.`], { ends: true, legs: hop.legs, lines: [] });
    else push(1, ["Đi qua ít trạm nhất?", "Pass the fewest stops?"], hop ? [`Đường ít chặng nhất (${hop.hops} chặng) ở đây cũng cần ít xe nhất, nhưng chỉ là may. Một xe đi qua 100 trạm vẫn chỉ tính <b>một xe</b>.`, `The trip with the fewest hops (${hop.hops}) also needs the fewest buses here, but that is luck. Riding past 100 stops on one bus still counts as <b>one bus</b>.`] : ["Đếm số trạm đi qua là đếm nhầm thứ: ngồi một xe qua 100 trạm vẫn chỉ tính <b>một xe</b>.", "Counting the stops you pass is counting the wrong thing: riding past 100 stops on one bus is still <b>one bus</b>."], { ends: true, legs: hop?.legs });
    const long = routes.reduce((b, r, i) => r.length > routes[b].length ? i : b, 0), pairs = routes.reduce((s, r) => s + r.length * (r.length - 1) / 2, 0), k = routes[long].length;
    push(1, ["Nối mọi cặp trạm cùng xe?", "Join every pair on a bus?"], [`Nối từng cặp thì mỗi cạnh đúng là một xe. Riêng xe ${name(long)} đã có ${k * (k - 1) / 2} cặp, cả bản đồ ${pairs}. Nhưng một xe có 100 000 trạm sẽ sinh ra khoảng <b>5 tỉ</b> cặp.`, `Then each edge really is one bus. Bus ${name(long)} alone has ${S(k * (k - 1) / 2, "pair")}, the whole map ${pairs}. But one bus with 100,000 stops would make about <b>5 billion</b> pairs.`], { ends: true, web: long });

    push(2, ["Mỗi tầng là thêm một xe", "One level is one more bus"], ["Ngồi yên trên xe thì <b>miễn phí</b>, lên xe mới thì tốn 1. Vậy hãy loang theo tầng: tầng 1 là mọi trạm tới được bằng một xe, tầng 2 bằng hai xe.", "Staying on a bus is <b>free</b>, boarding a new one costs 1. So spread in levels: level 1 is every stop reachable with one bus, level 2 with two."], { ends: true, lines: [] });
    if (source === target) {
      answer = 0;
      push(2, ["Đã đứng ở đích", "Already there"], [`Trạm ${source} vừa là điểm đầu vừa là đích. Không cần lên xe nào, kể cả khi không xe nào dừng ở đây.`, `Stop ${source} is both start and target. No bus is needed, even if no bus serves this stop.`], { ends: true, now: source, lines: [0] });
    } else {
      push(2, ["Lập bảng trạm và xe", "List the buses at each stop"], [at[source] ? `Với mỗi trạm, ghi sẵn các xe dừng ở đó: đọc dọc một cột là biết. Trạm ${source} có xe ${at[source].map(name).join(", ")}.` : `Với mỗi trạm, ghi sẵn các xe dừng ở đó: đọc dọc một cột là biết. Trạm ${source} không có xe nào.`, at[source] ? `For each stop, note the buses that serve it: just read down its column. Stop ${source} has bus${at[source].length === 1 ? "" : "es"} ${at[source].map(name).join(", ")}.` : `For each stop, note the buses that serve it: just read down its column. Stop ${source} has none.`], { ends: true, link: true, now: source, lines: [1] });
      queue = [source];
      const chips = () => [{ t: [`Tầng, tức số xe: <strong>${rides}</strong>`, `Level = buses: <strong>${rides}</strong>`], c: "red" }];
      push(2, [`Bắt đầu ở trạm ${source}`, `Start at stop ${source}`], [`Hàng đợi chỉ có trạm ${source}, tới được với 0 xe. Số dưới mỗi cột là số xe ít nhất để tới trạm đó.`, `The queue holds only stop ${source}, reached with 0 buses. The number under a column is the fewest buses to reach that stop.`], { ends: true, calc: chips(), lines: [2, 3] });
      outer: while (queue.length) {
        rides++;
        const level = [...queue];
        let idle = [];
        const flush = () => {
          if (!idle.length) return;
          const one = idle.length === 1, w = idle.join(", ");
          push(2, [`Trạm ${w}: không có xe mới`, `Stop${one ? "" : "s"} ${w}: no new bus`], idle.some((s) => at[s]) ? [`Mọi xe dừng ở đây đều đã đi rồi. Đi lại cũng chỉ gặp các trạm cũ, nên <b>bỏ qua</b>.`, `Every bus here has been ridden already. Riding again only finds known stops, so <b>skip</b>.`] : ["Không xe nào dừng ở trạm này, nên không đi đâu được.", "No bus serves this stop, so there is nowhere to go."], { ends: true, now: idle, calc: chips(), lines: [6, 7, 8] });
          idle = [];
        };
        for (const stop of level) {
          const fresh = (at[stop] || []).filter((b) => !used.includes(b));
          if (!fresh.length) { queue.shift(); idle.push(stop); continue; }
          flush();
          queue.shift();
          for (const bus of new Set(fresh)) {
            used.push(bus);
            const found = [];
            for (const x of routes[bus]) {
              if (x === target) { from[x] = [stop, bus]; dist[x] = rides; answer = rides; break; }
              if (dist[x] === undefined) { dist[x] = rides; from[x] = [stop, bus]; found.push(x); queue.push(x); }
            }
            if (answer > 0) {
              push(2, [`Xe ${name(bus)} dừng ở trạm ${target}!`, `Bus ${name(bus)} serves stop ${target}!`], [`Từ trạm ${stop} lên xe ${name(bus)} là tới đích. Các tầng trước không gặp đích, nên <b>${rides}</b> là ít nhất, dừng luôn.`, `Board bus ${name(bus)} at stop ${stop} and we are there. No earlier level met the target, so <b>${rides}</b> is the fewest. Stop.`], { ends: true, now: stop, bus, found: [target], calc: chips(), lines: [9, 10, 11] });
              break outer;
            }
            push(2, [`Tầng ${rides}: từ trạm ${stop} lên xe ${name(bus)}`, `Level ${rides}: bus ${name(bus)} from stop ${stop}`], found.length ? [`Đi hết một vòng xe ${name(bus)}: gặp trạm mới <b>${found.join(", ")}</b>, đều tới được với ${rides} xe. Cho vào hàng đợi.`, `Ride bus ${name(bus)} all the way round: new stop${found.length === 1 ? "" : "s"} <b>${found.join(", ")}</b>, reached with ${S(rides, "bus")}. Add to the queue.`] : [`Đi hết một vòng xe ${name(bus)} mà không gặp trạm mới nào. Đánh dấu đã đi để khỏi xét lại.`, `The whole loop of bus ${name(bus)} shows no new stop. Mark it as ridden, so it is never scanned again.`], { ends: true, now: stop, bus, found, calc: chips(), lines: [5, 6, 7, 9, 10, 12] });
          }
        }
        flush();
      }
      if (answer < 0) push(2, ["Hàng đợi rỗng", "The queue is empty"], [`Đã đi hết những xe có thể lên mà không gặp trạm ${target}. Các trạm không có số thì không bao giờ tới được.`, `Every bus we could board has been ridden, and stop ${target} never came up. Stops without a number can never be reached.`], { ends: true, lines: [4, 13] });
    }
    if (answer !== plan.answer) throw new Error("two searches disagree");
    const legs = [];
    if (answer > 0) for (let s = target; s !== source; s = from[s][0]) legs.unshift([from[s][1], from[s][0], s]);
    queue = [];
    const end = { ends: true, legs, end: true };
    push(3, [`Kết quả: ${answer < 0 ? "−1" : `${answer} xe`}`, `Result: ${answer < 0 ? "−1" : S(answer, "bus")}`], answer < 0 ? [`Không có chuỗi đổi xe nào nối trạm ${source} với trạm ${target}, nên trả về <b>−1</b>.`, `No chain of changes joins stop ${source} to stop ${target}, so we return <b>−1</b>.`] : answer ? [`Đi ${legs.map(([b, a, c]) => `xe ${name(b)} từ ${a} tới ${c}`).join(", rồi ")}. Tổng cộng lên <b>${answer} xe</b>.`, `${legs.map(([b, a, c], i) => `${i ? "bus" : "Bus"} ${name(b)} from ${a} to ${c}`).join(", then ")}. That is <b>${S(answer, "bus")}</b> in all.`] : ["Không phải lên xe nào, nên đáp án là <b>0</b>.", "There is no bus to board, so the answer is <b>0</b>."], { ...end, lines: [answer < 0 ? 13 : answer ? 11 : 0] });
    const total = routes.reduce((s, r) => s + r.length, 0);
    push(3, ["Chi phí", "Cost"], [`Mỗi xe quét nhiều nhất một lần, mỗi trạm đọc danh sách xe một lần. Thời gian và bộ nhớ đều <b>O(S)</b>, với S là tổng số chấm trên bản đồ (ở đây ${total}).`, `Each bus is scanned at most once, and each stop reads its bus list once. Time and memory are both <b>O(S)</b>, where S is the number of dots on the map (${total} here).`], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Trước khi loang, hỏi: <b>cái gì tốn 1?</b> Ở đây là lên xe, không phải qua trạm. Đánh dấu cả xe chứ không chỉ trạm, để không quét lại đường dài.", "Before a BFS, ask <b>what costs 1</b>. Here it is boarding a bus, not passing a stop. Mark buses as used, not only stops, so a long line is never rescanned."], end);
    return { answer, steps, routes, stops, source, target };
  },

  draw(st, g, { routes, stops, source, target }) {
    const { W } = g, side = W > 640, n = stops.length, m = routes.length, gut = side ? 96 : 54, u = Math.min(side ? 92 : 62, (W - gut - 2) / n), x0 = (W - gut - n * u) / 2 + gut, lx = x0 - gut / 2 - 2;
    const top = 40, rh = side ? 48 : 40, X = (s) => x0 + (stops.indexOf(s) + .5) * u, Y = (b) => top + 46 + b * rh, foot = Y(m - 1) + 42, d = Math.min(30, u - 4), shade = (b) => "g" + b % 5, name = (b) => String.fromCharCode(65 + b % 26);
    const now = [].concat(st.now ?? []);
    for (const s of stops) {
      const hot = now.includes(s), end = st.ends && (s === source || s === target);
      if (hot) g.box("strip" + s, X(s), (top - 17 + foot - 19) / 2, d + 6, foot - top - 2, { c: "red", fill: "tint", edge: 1, layer: 0, r: 10 });
      g.box("h" + s, X(s), top, d, 28, { t: String(s), size: 16, c: hot ? "red" : end ? "ink" : "line", on: end || hot, bold: end });
      if (end) g.text("e" + s, X(s), 11, source === target ? ["đi và đến", "from and to"] : s === source ? ["đi", "from"] : ["đến", "to"], { size: 14, c: "ink", bold: true });
      const v = st.dist[s];
      if (st.part > 1 && (v !== undefined || st.end)) g.text("v" + s, X(s), foot, v === undefined ? "–" : String(v), { size: 18, c: st.found?.includes(s) ? "red" : "ink", bold: true });
    }
    routes.forEach((r, b) => {
      const xs = r.map(X), used = st.used.includes(b), cur = st.bus === b, leg = st.legs?.some((l) => l[0] === b), faint = st.end && st.legs.length && !leg || st.web !== undefined && st.web !== b;
      g.line("r" + b, Math.min(...xs), Y(b), Math.max(...xs), Y(b), { c: shade(b), w: cur ? 9 : used && !st.end ? 6 : 3, dim: faint });
      g.box("b" + b, lx, Y(b), side ? 66 : 28, 28, { t: side ? [`xe ${name(b)}`, `bus ${name(b)}`] : name(b), size: 16, c: shade(b), fill: "solid", dim: faint });
      for (const s of new Set(r)) g.box(`d${b},${s}`, X(s), Y(b), 18, 18, { c: st.found?.includes(s) && cur ? "red" : shade(b), fill: st.found?.includes(s) && cur ? "solid" : "pane", on: true, r: 9, dim: faint });
      if (st.web === b) r.forEach((p, i) => r.slice(i + 1).forEach((q) => { const far = Math.abs(stops.indexOf(p) - stops.indexOf(q)), [l, h] = p < q ? [p, q] : [q, p]; g.line(`w${p},${q}`, X(l), Y(b) + 9, X(h), Y(b) + 9, { c: "red", w: 2, bend: -Math.min(34, 6 + far * 7), layer: 2 }); }));
    });
    // Dotted ties mark one stop served by several buses.
    if (st.link) for (const s of stops) { const on = routes.map((r, b) => r.includes(s) ? b : -1).filter((b) => b >= 0); on.slice(1).forEach((b, k) => g.line(`k${s},${b}`, X(s), Y(on[k]) + 10, X(s), Y(b) - 10, { c: "ink", w: 2, dash: true })); }
    (st.legs || []).forEach(([b, a, c], i, all) => {
      const dir = Math.sign(X(c) - X(a)) || 1;
      g.line("leg" + i, X(a) + dir * 11, Y(b), X(c) - dir * 12, Y(b), { c: "red", w: 5, arrow: true, layer: 2 });
      if (i) { const p = all[i - 1][0], down = Math.sign(Y(b) - Y(p)); g.line("sw" + i, X(a), Y(p) + down * 11, X(a), Y(b) - down * 12, { c: "red", w: 3, dash: true, arrow: true, layer: 2 }); }
    });
    if (st.part > 1) g.text("vn", lx, foot, ["số xe", "buses"], { size: 14 });
    const qy = foot + 40;
    if (st.part === 2 && st.calc) {
      g.text("qn", lx, qy, side ? ["hàng đợi", "queue"] : ["đợi", "queue"], { size: 14 });
      st.queue.forEach((s, i) => g.box("q" + s, x0 + (i + .5) * u, qy, d, 28, { t: String(s), size: 16, c: "ink", from: [X(s), foot] }));
      if (!st.queue.length) g.text("qe", x0 + 4, qy, ["(rỗng)", "(empty)"], { size: 14, a: "start" });
    }
    g.text("floor", 0, qy + 6, "");
  },
};
// The same answer another way: the trip with the fewest hops, and the fewest buses, over (stop, bus) states.
function BUSES(routes, source, target) {
  if (source === target) return { answer: 0 };
  const search = (hopCost, busCost) => {
    const best = {}, open = [];
    routes.forEach((r, b) => { const i = r.indexOf(source); if (i >= 0) open.push([busCost, b, i, 0, [[b, source, source]]]); });
    while (open.length) {
      let k = 0;
      open.forEach((o, i) => { if (o[0] < open[k][0]) k = i; });
      const [cost, b, i, hops, legs] = open.splice(k, 1)[0], key = b + "," + i;
      if (best[key]) continue;
      best[key] = true;
      const s = routes[b][i];
      if (s === target) return { hops, legs };
      const j = (i + 1) % routes[b].length, on = legs.slice(0, -1), [, a] = legs[legs.length - 1];
      open.push([cost + hopCost, b, j, hops + 1, [...on, [b, a, routes[b][j]]]]);
      routes.forEach((r, c) => { const p = r.indexOf(s); if (c !== b && p >= 0) open.push([cost + busCost, c, p, hops, [...legs, [c, s, s]]]); });
    }
    return null;
  };
  const few = search(.0001, 1);
  return { answer: few ? few.legs.length : -1, short: search(1, .0001) };
}
