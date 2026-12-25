const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 134, Gas Station. A car drives a ring road with a fuel gauge in the middle; when it runs dry, every station it passed is ruled out as a start at once. Viewers play, pause, step or scrub, switch language, change speed and try random roads.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[7, 1, 2, 1, 6, 3], [5, 2, 5, 2, 3, 2]] },
    leet: { name: ["Ví dụ của LeetCode", "LeetCode example"], input: [[1, 2, 3, 4, 5], [3, 4, 5, 1, 2]] },
    none: { name: ["Không đủ xăng", "Not enough fuel"], input: [[2, 3, 4], [3, 4, 3]] },
  },
  random() {
    for (;;) {
      const n = 4 + Math.floor(Math.random() * 4), r = () => 1 + Math.floor(Math.random() * 7), gas = Array.from({ length: n }, r), cost = Array.from({ length: n }, r);
      const good = gas.filter((_, s) => { let t = 0; return gas.every((_, k) => (t += gas[(s + k) % n] - cost[(s + k) % n]) >= 0); }).length;
      // An answer must be unique; roads without one come up less often.
      if (good === 1 || (!good && Math.random() < .15)) return [gas, cost];
    }
  },
  code: [
    ["total = 0  # cả vòng lời hay lỗ", "total = 0  # net fuel of the whole loop"],
    ["tank = 0   # xăng từ lúc xuất phát", "tank = 0   # fuel since the start we try"],
    "start = 0",
    "for i in range(len(gas)):",
    "    diff = gas[i] - cost[i]",
    "    total += diff",
    "    tank += diff",
    "    if tank < 0:",
    "        start = i + 1",
    "        tank = 0",
    "return start if total >= 0 else -1",
  ],

  record([gas, cost]) {
    const n = gas.length, net = gas.map((g, k) => g - cost[k]), steps = [], sg = (v) => v < 0 ? "−" + -v : String(v), signed = (v) => v > 0 ? "+" + v : sg(v);
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, dead: 0, ...extra });
    const drive = (s) => { const level = Array(n).fill(null); let t = 0, k = 0; for (; k < n; k++) { const i = (s + k) % n; t += net[i]; level[i] = t; if (t < 0) return { level, dry: i, legs: k + 1, end: t }; } return { level, dry: -1, legs: n, end: t }; };
    const sumG = gas.reduce((a, b) => a + b, 0), sumC = cost.reduce((a, b) => a + b, 0), es = (k, w) => `${k} ${w}${k === 1 ? "" : "s"}`;

    push(0, ["Lái trọn một vòng", "Drive the whole loop"], [`Có ${n} trạm trên đường vòng. Số <b>trong ô tròn</b> là xăng lấy được, số <b>bên cạnh đường</b> là xăng tốn để đi tiếp.`, `${es(n, "station")} on a ring road. The number <b>in a circle</b> is the fuel you get, the number <b>beside the road</b> is what the next leg burns.`]);
    push(0, ["Bắt đầu ở trạm nào?", "Which station to start from?"], ["Bình lúc đầu <b>rỗng</b>. Tìm trạm xuất phát để đi hết vòng mà bình không bao giờ âm. Không có thì trả về −1.", "The tank starts <b>empty</b>. Find the start from which it never drops below zero around the loop. If none works, return −1."]);

    const top = gas.indexOf(Math.max(...gas)), T = drive(top);
    push(1, ["Chọn trạm nhiều xăng nhất?", "Pick the station with most fuel?"], T.dry >= 0 ? [`Trạm ${top} cho ${gas[top]}, nhiều nhất. Nhưng xe <b>hết xăng</b> trên đường rời trạm ${T.dry}. Xăng nhiều chưa chắc đủ cho các chặng sau.`, `Station ${top} gives ${gas[top]}, the most. Yet the car <b>runs dry</b> leaving station ${T.dry}. A lot of fuel here says nothing about the legs ahead.`]
      : [`Ở đây trạm ${top} tình cờ đi được. Nhưng cách này <b>không chắc</b>: chặng rời trạm đó có thể tốn nhiều hơn số xăng lấy được.`, `Here station ${top} happens to work. But this is <b>not safe</b>: the leg out of it could burn more than it gives.`], { from: top, car: T.dry >= 0 ? T.dry + .5 : top, level: T.level, dry: T.dry, tank: T.end });
    let legs = 0, tried = 0;
    for (let s = 0; s < n; s++) { const D = drive(s); legs += D.legs; tried++; if (D.dry < 0) break; }
    push(1, ["Thử từng trạm một?", "Try every start?"], [`Ở đây phải lái thử ${tried} lần, tổng cộng ${legs} chặng. Với n trạm, xấu nhất là <b>n × n chặng</b>: 100 000 trạm thành 10 tỉ.`, `Here that takes ${tried === 1 ? "1 try" : tried + " tries"} and ${es(legs, "leg")} in total. With n stations the worst case is <b>n × n legs</b>: 100,000 stations make 10 billion.`]);

    let total = 0, tank = 0, start = 0;
    const level = Array(n).fill(null), chips = () => [{ c: "g1", t: [`xuất phát <strong>${start < n ? "trạm " + start : "hết trạm"}</strong>`, `start <strong>${start < n ? "station " + start : "none left"}</strong>`] }, { c: "g2", t: [`bình <strong>${sg(tank)}</strong>`, `tank <strong>${sg(tank)}</strong>`] }, { c: "g0", t: [`cả vòng <strong>${sg(total)}</strong>`, `total <strong>${sg(total)}</strong>`] }];
    push(2, ["Chỉ cần nhìn lời lỗ mỗi chặng", "Only the gain of each leg matters"], [`Lấy xăng trừ chi phí. Trạm 0: ${gas[0]} − ${cost[0]} = <b>${signed(net[0])}</b>. Mỗi ô ở hàng "lời/lỗ" là bình xăng thay đổi bao nhiêu sau chặng đó.`, `Take fuel minus cost. Station 0: ${gas[0]} − ${cost[0]} = <b>${signed(net[0])}</b>. Each box in the "gain" row is how much the tank changes over that leg.`], { net: true });
    push(2, ["Xuất phát thử từ trạm 0", "Try starting at station 0"], ["Đi một lượt qua các trạm, cộng dồn vào hai số: <b>bình</b> kể từ trạm xuất phát, và <b>tổng</b> của cả vòng.", "Go through the stations once and keep two sums: the <b>tank</b> since the start, and the <b>total</b> of the whole loop."], { net: true, from: 0, car: 0, tank: 0, calc: chips(), lines: [0, 1, 2] });
    for (let i = 0; i < n; i++) {
      const before = tank;
      total += net[i]; tank += net[i]; level[i] = tank;
      const dry = tank < 0, sum = `${before} + ${gas[i]} − ${cost[i]} = <b>${sg(tank)}</b>`;
      push(2, dry ? [`Rời trạm ${i}: hết xăng!`, `Leaving station ${i}: out of fuel!`] : [`Rời trạm ${i}: còn ${tank}`, `Leaving station ${i}: ${tank} left`], dry ? [`Bình: ${sum}. Xe chết máy giữa đường, nên <b>trạm ${start} không phải đáp án</b>.`, `Tank: ${sum}. The car stops on the road, so <b>station ${start} is not the answer</b>.`] : [`Bình: ${sum}. Chưa âm, đi tiếp.`, `Tank: ${sum}. Not below zero, so drive on.`],
        { net: true, from: start, car: dry ? i + .5 : i + 1, now: i, level: level.slice(), dry: dry ? i : -1, tank, dead: start, calc: chips(), lines: [3, 4, 5, 6, 7] });
      if (!dry) continue;
      const old = start, mid = i - old, names = (a) => a.length > 1 ? [a.slice(0, -1).join(", ") + " hay " + a.at(-1), a.slice(0, -1).join(", ") + " or " + a.at(-1)] : [a[0], a[0]], [vi, en] = names(Array.from({ length: mid }, (_, k) => old + 1 + k));
      start = i + 1; tank = 0;
      push(2, mid ? [`Loại luôn các trạm từ ${old} tới ${i}`, `Rule out stations ${old} to ${i} at once`] : [`Loại trạm ${i}`, `Rule out station ${i}`],
        mid ? [`Từ ${old}, xe tới trạm ${vi} với bình <b>không âm</b> mà vẫn hết xăng. Bắt đầu ở đó với bình rỗng thì chỉ <b>bằng hoặc tệ hơn</b>.${start < n ? ` Thử từ ${start}.` : ""}`, `From ${old} we came to station ${en} with a tank of <b>zero or more</b> and still ran dry. Starting there empty is <b>no better</b>.${start < n ? ` Try ${start} next.` : ""}`]
          : [`Vừa rời trạm ${i} đã hết xăng.${start < n ? ` Đặt bình về 0 và thử từ trạm <b>${start}</b>.` : " Không còn trạm nào để thử."}`, `The very first leg from ${i} runs dry.${start < n ? ` Reset the tank to 0 and try station <b>${start}</b>.` : " No station is left to try."}`],
        { net: true, from: start < n ? start : undefined, car: start < n ? start : undefined, level: level.slice(), tank: 0, dead: start, fresh: old, calc: chips(), lines: [7, 8, 9] });
    }
    const answer = total >= 0 ? start : -1, F = answer >= 0 ? drive(answer) : null;
    const brute = gas.findIndex((_, s) => drive(s).dry < 0);
    if ((brute < 0) !== (answer < 0) || (answer >= 0 && F.dry >= 0)) throw new Error("wrong start");
    push(2, ["Tổng cả vòng có đủ không?", "Is there enough for the whole loop?"], answer >= 0 ? [`Tổng xăng ${sumG}, tổng chi phí ${sumC}: ${total ? "dư <b>" + total + "</b>" : "<b>vừa đủ</b>"}. Đủ xăng thì chắc chắn có trạm đi được. ${start ? `Mọi trạm trước ${start} đã bị loại, vậy đáp án là <b>${start}</b>.` : "Trạm <b>0</b> chưa lần nào hết xăng, vậy đó là đáp án."}`, `Fuel ${sumG}, cost ${sumC}: ${total ? "<b>" + total + "</b> to spare" : "<b>just enough</b>"}. With enough fuel some start must work. ${start ? `All before ${start} are ruled out, so it is <b>${start}</b>.` : "Station <b>0</b> never ran dry, so it is the answer."}`]
      : [`Tổng xăng ${sumG} nhưng cả vòng tốn ${sumC}: <b>thiếu ${-total}</b>. Bắt đầu ở đâu cũng không đi trọn vòng được.`, `There are ${sumG} units of fuel but the loop burns ${sumC}: <b>${-total} short</b>. No start can finish it.`], { net: true, from: answer >= 0 ? start : undefined, car: answer >= 0 ? start : undefined, level: level.slice(), dead: answer >= 0 ? start : n, sum: true, calc: chips(), lines: [10] });

    const last = answer >= 0 ? { net: true, from: answer, car: answer, level: F.level, tank: F.end, done: true } : { net: true, level: level.slice(), dead: n };
    push(3, ["Xong", "Done"], answer >= 0 ? [`Xuất phát từ <b>trạm ${answer}</b>: các cột là bình xăng sau mỗi chặng, đọc từ trạm ${answer} rồi vòng lại. Không cột nào âm.`, `Start from <b>station ${answer}</b>: the bars are the tank after each leg, read from station ${answer} and around. None goes below zero.`] : ["Đáp án là <b>−1</b>: không trạm nào đi được trọn vòng.", "The answer is <b>−1</b>: no station can finish the loop."], last);
    push(3, ["Chi phí", "Cost"], [`Mỗi trạm chỉ xét một lần: ${n} chặng, thời gian <b>O(n)</b>. Chỉ giữ ba con số: bộ nhớ <b>O(1)</b>.`, `Each station is looked at once: ${es(n, "leg")}, <b>O(n)</b> time. Only three numbers are kept: <b>O(1)</b> memory.`], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một đoạn cộng dồn <b>xuống dưới 0</b>, bỏ cả đoạn và bắt đầu lại ngay sau nó. Không điểm nào ở giữa cứu được.", "When a running sum <b>falls below 0</b>, drop the whole stretch and restart right after it. No point inside could have saved it."], last);
    return { gas, cost, net, answer, steps };
  },

  draw(st, g, { gas, cost, net }) {
    const { W } = g, n = gas.length, wide = W >= 700, R = wide ? 112 : 92, d = wide ? 44 : 38, cx = wide ? W * .27 : W / 2, cy = R + 44, sg = (v) => v < 0 ? "−" + -v : String(v);
    const ang = (k) => -Math.PI / 2 + 2 * Math.PI * k / n, P = (k, r) => [cx + r * Math.cos(ang(k)), cy + r * Math.sin(ang(k))];
    const dead = (k) => k < st.dead, gap = (d / 2 + 4) / R * n / (2 * Math.PI);
    for (let k = 0; k < n; k++) {
      // One leg of the road; a single station has its loop drawn in two halves.
      const hot = st.now === k, bad = st.dry === k, c = bad ? "red" : hot ? "g2" : "soft", parts = n === 1 ? [[gap, .5], [.5, 1 - gap]] : [[k + gap, k + 1 - gap]];
      parts.forEach(([a, b], j) => { const [x1, y1] = P(a, R), [x2, y2] = P(b, R); g.line(`leg${k}-${j}`, x1, y1, x2, y2, { bend: R * (1 - Math.cos(Math.PI * (b - a) / n)), arrow: j === parts.length - 1, c, w: bad || hot ? 4 : 2 }); });
      const [tx, ty] = P(k + .5, R + 17);
      g.text("cost" + k, tx, ty, "−" + cost[k], { size: 15, bold: hot, c: hot ? "ink" : "soft" });
      const [x, y] = P(k, R), from = st.from === k;
      g.box("s" + k, x, y, d, d, { t: String(gas[k]), size: 18, r: d / 2, c: from ? "g1" : hot ? "g2" : "line", on: from || hot, fill: from || hot ? "tint" : "pane", dim: dead(k) && !from });
      const [ix, iy] = P(k, R + d / 2 + 11 + 5 * Math.abs(Math.cos(ang(k))));
      g.text("i" + k, ix, iy, "#" + k, { size: 14, bold: from, c: from ? "g1" : dead(k) ? "soft" : "ink" });
    }
    // The gauge in the middle of the ring.
    const all = (st.level || []).filter((v) => v !== null), most = Math.max(1, ...net.map(Math.abs), ...all), has = st.tank !== undefined, tank = Math.max(0, st.tank || 0), gh = 50, fill = Math.min(1, tank / most) * gh;
    if (has) {
      g.box("gauge", cx, cy - 6, 36, gh, { r: 4, c: st.tank < 0 ? "red" : "g2", on: true });
      g.box("fuel", cx, cy - 6 + gh / 2 - fill / 2, 30, fill, { c: "g2", fill: "solid", r: 2, edge: 0 });
      g.text("tank", cx, cy + 30, [`bình ${sg(st.tank)}`, `tank ${sg(st.tank)}`], { c: st.tank < 0 ? "red" : "g2", bold: true });
    }
    if (st.car !== undefined) { const [x, y] = P(st.car % n, st.car % 1 ? R - 14 : R - d / 2 - 17); g.box("car", x, y, 34, 22, { t: ["xe", "car"], size: 14, r: 8, c: "red", fill: "solid", layer: 2 }); }

    // The same road laid out flat: the gain of each leg, and the tank after it as a bar.
    const left = wide ? W * .52 : 0, room = wide ? W * .46 : W, lab = wide ? 74 : 58, step = Math.min(wide ? 62 : 54, (room - lab) / n), x0 = left + lab + (room - lab - step * n) / 2, X = (k) => x0 + step * (k + .5), top = wide ? 34 : 2 * cy + 8;
    if (!st.net && !st.level) { g.text("floor", 0, wide ? 2 * cy : top + 150, ""); return; }
    const name = (key, y, t, c) => g.text(key, x0 - 8, y, t, { c, bold: true, size: 14, a: "end" });
    name("nm", top, ["trạm", "station"], "ink");
    for (let k = 0; k < n; k++) {
      const from = st.from === k;
      g.text("h" + k, X(k), top, "#" + k, { size: 14, bold: from, c: from ? "g1" : dead(k) ? "soft" : "ink" });
      if (st.net) g.box("n" + k, X(k), top + 28, Math.min(44, step - 6), 28, { t: (net[k] > 0 ? "+" : "") + sg(net[k]), size: 16, c: st.now === k ? "g2" : "line", on: st.now === k, dim: dead(k) && st.now !== k });
    }
    if (st.net) name("ng", top + 28, ["lời/lỗ", "gain"], "ink");
    if (st.level) {
      const up = Math.max(0, ...all), down = Math.max(0, ...all.map((v) => -v)), unit = (wide ? 110 : 52) / Math.max(4, up + down), base = top + 71 + up * unit;
      name("lv", base - 1, ["bình", "tank"], "g2");
      g.line("base", x0, base, x0 + n * step, base, { c: "soft", w: 1 });
      st.level.forEach((v, k) => {
        if (v === null) return;
        const h = Math.max(3, Math.abs(v) * unit), y = v < 0 ? base + h / 2 : base - h / 2;
        g.box("b" + k, X(k), y, Math.min(30, step - 10), h, { c: v < 0 ? "red" : "g2", fill: v < 0 ? "solid" : "tint", r: 2, dim: dead(k) && st.now !== k });
        g.text("bv" + k, X(k), v < 0 ? base + h + 9 : base - h - 9, sg(v), { size: 14, bold: true, c: v < 0 ? "red" : "g2", dim: dead(k) && st.now !== k });
      });
    }
    // Stations ruled out so far.
    if (st.dead && st.net) { const a = X(0) - step / 2 + 3, b = X(st.dead - 1) + step / 2 - 3, y = top + 50; g.line("cut", a, y, b, y, { c: "red", w: 3 }); }
    g.text("floor", 0, wide ? 2 * cy : top + 150, "");
  },
};
