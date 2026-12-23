const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 757, Set Intersection Size At Least Two. Intervals lie on a number line, sorted by right end, and each one asks for the points it still misses, placed as far right as possible. Viewers play, pause, step or scrub, switch language, change speed and try random intervals. It reads like a greedy interval visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[3, 7], [1, 3], [7, 8], [5, 7], [2, 4]]] },
    apart: { name: ["Đoạn tách rời", "Far apart"], input: [[[1, 3], [3, 7], [8, 9]]] },
    share: { name: ["Chồng nhau nhiều", "Heavy overlap"], input: [[[1, 3], [1, 4], [2, 5], [3, 5]]] },
  },
  random() {
    const R = (n) => Math.floor(Math.random() * n);
    return [Array.from({ length: 4 + R(3) }, () => { const s = R(9); return [s, s + 1 + R(4)]; })];
  },
  code: [
    ["intervals.sort(key=lambda iv: (iv[1], -iv[0]))  # đầu phải tăng dần", "intervals.sort(key=lambda iv: (iv[1], -iv[0]))  # by right end"],
    "count = 0",
    ["a = b = -1              # hai điểm lớn nhất đã chọn, a < b", "a = b = -1              # the two largest chosen points, a < b"],
    "for s, e in intervals:",
    ["    if s > b:           # chưa có điểm nào bên trong", "    if s > b:           # no point inside yet"],
    "        count += 2",
    "        a, b = e - 1, e",
    ["    elif s > a:         # mới có một điểm", "    elif s > a:         # just one point inside"],
    "        count += 1",
    "        a, b = b, e",
    "return count",
  ],

  record([list]) {
    const n = list.length, items = list.map(([s, e], id) => ({ s, e, id })), sorted = [...items].sort((x, y) => x.e - y.e || y.s - x.s), steps = [], lo = Math.min(...items.map((x) => x.s)), hi = Math.max(...items.map((x) => x.e));
    let order = items.map((x) => x.id), points = [];
    const push = (part, title, text, extra = {}) => steps.push({ part, title, text, order: [...order], points: [...points], done: [], ...extra });
    const seg = ({ s, e }) => `[${s}, ${e}]`, inside = (x, pts) => pts.filter((p) => p >= x.s && p <= x.e), many = (k) => [`${k} điểm`, `${k} point${k === 1 ? "" : "s"}`];
    // The same scan, but taking the leftmost missing points instead.
    const leftish = new Set();
    for (const x of sorted) for (let p = x.s; inside(x, [...leftish]).length < 2; p++) leftish.add(p);
    const own = new Set(items.flatMap(({ e }) => [e - 1, e]));
    let a = -1, b = -1;
    const run = [], done = [], take = (extra) => run.push({ part: 2, order: sorted.map((x) => x.id), points: [...points], done: [...done], ab: b >= 0 ? [a, b] : null, ...extra });
    sorted.forEach((x, i) => {
      const got = inside(x, points), k = got.length;
      if (x.s > a) {
        take({ now: x.id, title: [`Đoạn ${seg(x)}: ${k ? "mới có 1 điểm" : "chưa có điểm nào"}`, `Interval ${seg(x)}: ${k ? "only 1 point" : "no point yet"}`], text: k ? [`Trong các điểm đã chọn chỉ có <b>${b}</b> nằm bên trong. Còn thiếu <b>một</b> điểm.`, `Of the chosen points only <b>${b}</b> lies inside. <b>One</b> more is needed.`] : [i ? `Điểm lớn nhất đã chọn là ${b}, vẫn nằm bên trái ${x.s}. Còn thiếu <b>cả hai</b> điểm.` : "Đây là đoạn kết thúc sớm nhất. Còn thiếu <b>cả hai</b> điểm.", i ? `The largest chosen point is ${b}, still left of ${x.s}. <b>Both</b> points are missing.` : "This interval ends first. <b>Both</b> points are missing."], lines: k ? [3, 4, 7] : [3, 4] });
        const add = k ? [x.e] : [x.e - 1, x.e];
        points.push(...add);
        if (k) [a, b] = [b, x.e]; else [a, b] = [x.e - 1, x.e];
        done.push(x.id);
        const free = sorted.slice(i + 1).filter((y) => inside(y, add).length).length;
        take({ now: x.id, fresh: add, title: k ? [`Thêm điểm ${x.e}`, `Add the point ${x.e}`] : [`Thêm ${x.e - 1} và ${x.e}`, `Add ${x.e - 1} and ${x.e}`], text: [`Lấy <b>sát đầu phải</b> của đoạn.${free ? ` Nhờ vậy, ${free} đoạn phía sau cũng được hưởng điểm vừa thêm.` : " Không đoạn nào phía sau chạm tới, nhưng đặt chỗ khác cũng không hơn."}`, `Place ${k ? "it" : "them"} <b>right at the end</b> of the interval.${free ? ` That way ${free} later interval${free === 1 ? "" : "s"} can use the new point${k ? "" : "s"} too.` : " No later interval reaches here, but no other place would do better."}`], calc: [{ t: [`Đã chọn: <strong>${points.length}</strong>`, `Chosen: <strong>${points.length}</strong>`], c: "g0" }], lines: k ? [7, 8, 9] : [4, 5, 6] });
      } else {
        done.push(x.id);
        take({ now: x.id, title: [`Đoạn ${seg(x)}: đã đủ`, `Interval ${seg(x)}: fine already`], text: [`Hai điểm lớn nhất, <b>${a}</b> và <b>${b}</b>, đều nằm bên trong. Không cần thêm gì.`, `The two largest points, <b>${a}</b> and <b>${b}</b>, both lie inside. Nothing to add.`], lines: [3, 4, 7] });
      }
    });
    const answer = points.length, chosen = [...points], span = hi - lo + 1;
    points = [];

    push(0, ["Mỗi đoạn cần hai điểm", "Every interval needs two points"], [`Có ${n} đoạn trên trục số, tính cả hai đầu. Chọn một tập số nguyên sao cho <b>đoạn nào cũng chứa ít nhất hai</b> số trong tập.`, `There ${n === 1 ? "is 1 interval" : `are ${n} intervals`} on the number line, ends included. Choose a set of integers so that <b>every interval holds at least two</b> of them.`]);
    push(0, ["Càng ít điểm càng tốt", "As few points as possible"], [`Nếu mỗi đoạn tự lấy hai số cuối của mình thì tốn ${many(own.size)[0]}. Một điểm có thể <b>phục vụ nhiều đoạn</b>, vậy ít nhất cần mấy điểm?`, `If every interval takes its own last two numbers, that costs ${many(own.size)[1]}. One point can <b>serve many intervals</b>, so how few are enough?`], { points: [...own], plain: true });
    push(1, ["Thử mọi tập điểm?", "Try every set of points?"], span <= 40 ? [`Có ${span} số từ ${lo} tới ${hi}, tức 2 mũ ${span} = <b>${2 ** span}</b> tập. Đề cho tọa độ tới 100 triệu, nên không thể thử hết.`, `There are ${span} numbers from ${lo} to ${hi}, which makes 2 to the power ${span} = <b>${2 ** span}</b> sets. Coordinates go up to 100 million, so this is hopeless.`] : [`Có ${span} số từ ${lo} tới ${hi}, tức 2 mũ ${span} tập. Không thể thử hết.`, `There are ${span} numbers from ${lo} to ${hi}, which makes 2 to the power ${span} sets. This is hopeless.`]);
    push(1, ["Lấy điểm bên trái trước?", "Take points on the left?"], leftish.size > answer ? [`Đoạn nào thiếu thì lấy số nhỏ nhất của nó: hết <b>${leftish.size}</b> điểm, trong khi chỉ cần <b>${answer}</b>. Điểm nằm bên trái dễ bị đoạn sau bỏ lỡ.`, `If each interval in need takes its smallest numbers, we spend <b>${leftish.size}</b> points, though <b>${answer}</b> are enough. Points on the left are easily missed by later intervals.`] : [`Ở đây lấy số nhỏ nhất cũng ra ${leftish.size} điểm, nhưng đó là may. Với [1, 5] và [4, 9], điểm 1 và 2 không giúp được đoạn sau.`, `Here taking the smallest numbers also gives ${leftish.size}, but by luck. With [1, 5] and [4, 9], the points 1 and 2 do nothing for the second one.`], { points: [...leftish], order: sorted.map((x) => x.id), plain: true, bad: true });

    order = sorted.map((x) => x.id);
    const ties = sorted.some((x, i) => i && sorted[i - 1].e === x.e && sorted[i - 1].s !== x.s);
    push(2, ["Sắp theo đầu phải", "Sort by the right end"], [`Đoạn kết thúc sớm được xét trước.${ties ? " Cùng đầu phải thì <b>đoạn hẹp trước</b>, vì nó khó chiều hơn: thỏa nó rồi thì đoạn rộng cũng được nhờ." : " Nếu trùng đầu phải thì xét đoạn hẹp trước."}`, `Intervals that end early come first.${ties ? " On equal ends the <b>narrower one goes first</b>, as it is harder to please: what helps it also helps the wider one." : " On equal ends the narrower one goes first."}`], { lines: [0, 1, 2] });
    const x0 = sorted[0];
    push(2, ["Vì sao đặt sát bên phải?", "Why place points at the right?"], [`Các đoạn sau đều kết thúc từ ${x0.e} trở đi. Đoạn nào chứa một điểm của ${seg(x0)} thì cũng <b>chứa mọi số từ đó tới ${x0.e}</b>. Vậy càng sát ${x0.e} càng có lợi.`, `All later intervals end at ${x0.e} or after. One that holds some point of ${seg(x0)} also <b>holds everything from there to ${x0.e}</b>. So the closer to ${x0.e}, the better.`], { now: x0.id, lines: [0] });
    push(2, ["Chỉ cần nhớ hai điểm cuối", "Remember only two points"], ["Mọi điểm đã chọn đều không vượt quá đầu phải đang xét. Vậy chỉ cần nhìn <b>hai điểm lớn nhất a và b</b> là biết đoạn đã có mấy điểm.", "No chosen point goes past the right end we are at. So the <b>two largest points a and b</b> are enough to tell how many an interval already has."], { lines: [2, 3] });
    steps.push(...run);
    const end = { points: chosen, order, done: order, end: true };
    push(3, [`Kết quả: ${many(answer)[0]}`, `Result: ${many(answer)[1]}`], [`Tập {${[...chosen].sort((p, q) => p - q).join(", ")}} làm mọi đoạn có ít nhất hai điểm, và không thể ít hơn.`, `The set {${[...chosen].sort((p, q) => p - q).join(", ")}} gives every interval at least two points, and no smaller set does.`], { ...end, lines: [10] });
    push(3, ["Chi phí", "Cost"], ["Sắp xếp tốn <b>O(n log n)</b>, sau đó quét một lượt O(n). Ngoài danh sách đã sắp, chỉ nhớ hai điểm và một biến đếm.", "Sorting takes <b>O(n log n)</b>, then one O(n) pass. Apart from the sorted list, we remember only two points and a counter."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Bài chọn điểm cho các đoạn: <b>sắp theo đầu phải</b>, thiếu bao nhiêu thêm bấy nhiêu, và đặt <b>càng xa bên phải càng tốt</b>.", "When choosing points for intervals: <b>sort by the right end</b>, add only what is missing, and place it <b>as far right as you can</b>."], end);
    if (items.some((x) => inside(x, chosen).length < 2)) throw new Error("an interval has fewer than two points");
    return { answer, steps, items, lo, hi, n };
  },

  draw(st, g, { items, lo, hi, n }) {
    const { W } = g, side = W > 640, span = hi - lo, lw = side ? 80 : 58, rw = side ? 60 : 40, unit = Math.min(side ? 78 : 44, (W - lw - rw - 30) / span), total = lw + span * unit + 30 + rw, x0 = (W - total) / 2 + lw + 15, X = (v) => x0 + (v - lo) * unit;
    const rh = side ? 40 : 36, top = 66, bh = side ? 26 : 23, bottom = top + n * rh - 4, colour = st.bad ? "red" : "g0", pts = [...st.points].sort((a, b) => a - b), fs = side ? 16 : 14;
    // Number line on top, with the chosen points hanging down through the intervals.
    g.line("axis", X(lo) - 12, 40, X(hi) + 12, 40, { c: "soft", w: 1.5 });
    for (let v = lo; v <= hi; v++) {
      const on = pts.includes(v), fresh = st.fresh?.includes(v), d = Math.min(unit - 1, on ? 26 : 22);
      if (on) g.line("p" + v, X(v), 54, X(v), bottom, { c: fresh ? "red" : colour, w: fresh ? 4 : 2, dash: st.plain });
      g.box("t" + v, X(v), 40, d, on ? 26 : 22, { t: String(v), size: 14, c: on ? fresh ? "red" : colour : "line", fill: on ? "solid" : "pane", r: 13, pop: fresh, ink: on ? undefined : "soft" });
    }
    st.order.forEach((id, i) => {
      const { s, e } = items[id], y = top + (i + .5) * rh, now = st.now === id, got = pts.filter((p) => p >= s && p <= e), ok = got.length > 1, done = st.done.includes(id), wait = st.part === 2 && !done && !now, c = now ? "red" : done ? "g2" : "line";
      g.text("l" + id, x0 - 20 - lw / 2 + 4, y, `[${s}, ${e}]`, { size: fs, c: now ? "red" : "ink", bold: now, dim: wait && st.now !== undefined ? .6 : 0 });
      g.box("b" + id, (X(s) + X(e)) / 2, y, (e - s) * unit + 24, bh, { c, fill: now || done ? "tint" : "pane", on: now, edge: 1.5, r: bh / 2 });
      for (const p of got) g.box(`d${id}_${p}`, X(p), y, 13, 13, { c: st.fresh?.includes(p) ? "red" : colour, fill: "solid", r: 7, layer: 2 });
      if (st.points.length || st.part === 2) g.text("k" + id, X(hi) + 20 + rw / 2, y, String(got.length), { size: fs, c: ok ? "g2" : now ? "red" : "soft", bold: ok || now });
    });
    if (st.ab) {
      const [a, b] = st.ab;
      if (a !== b) g.text("ta", X(a), 12, "a", { c: "g0", bold: true, size: 16 });
      g.text("tb", X(b), 12, "b", { c: "g0", bold: true, size: 16 });
    }
    g.text("leg", W / 2, bottom + 18, st.points.length || st.part === 2 ? ["Bên phải: số điểm bên trong đoạn (cần ít nhất 2)", "On the right: points inside (at least 2 needed)"] : ["Mỗi thanh là một đoạn, tính cả hai đầu", "Each bar is an interval, ends included"], { size: 14 });
  },
};
