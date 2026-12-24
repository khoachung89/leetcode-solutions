const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1206, Design Skiplist. Coin flips lift some numbers to faster lanes, so searching, adding and erasing skip most of the list. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a skip list visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["Skiplist", "add", "add", "add", "add", "add", "search", "erase", "search"], [[], [3], [7], [5], [12], [9], [12], [7], [7]]] },
    twice: { name: ["Số trùng nhau", "Repeated numbers"], input: [["Skiplist", "add", "add", "erase", "search", "erase", "search"], [[], [4], [4], [4], [4], [4], [4]]] },
    none: { name: ["Tìm số không có", "A missing number"], input: [["Skiplist", "search", "add", "add", "search", "erase"], [[], [8], [2], [6], [4], [5]]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), ops = ["Skiplist"], args = [[]]; for (let i = 0; i < 9; i++) { ops.push(i < 4 ? "add" : ["add", "search", "erase", "search"][R(4)]); args.push([1 + R(12)]); } return [ops, args]; },
  code: [
    ["def before(x):      # nút ngay trước x, từng tầng", "def before(x):      # node just before x, per level"],
    "    for i in reversed(range(levels)):",
    "        while cur.next[i] and cur.next[i].val < x:",
    "            cur = cur.next[i]",
    "        prev[i] = cur",
    "def search(x): return prev[0].next[0] holds x",
    "def add(x):",
    ["    height = 1 + số lần ngửa liên tiếp", "    height = 1 + heads in a row"],
    "    for i in range(height): splice(prev[i], x)",
    "def erase(x):",
    "    if prev[0].next[0] is not x: return False",
    "    for i in range(height): unlink(prev[i], x)",
  ],

  record([ops, args]) {
    const steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, coin = [1, 3, 1, 2, 1, 2, 1, 1, 3, 1, 2, 1];
    let list = [], id = 0, adds = 0, most = 1, top = 1; const plain = [], answer = [null], log = [];
    const levels = () => Math.max(1, ...list.map((o) => o.h));
    const walk = (x) => { let cur = -1, looks = 0; const prev = [], hops = [], per = []; for (let i = levels() - 1; i >= 0; i--) { const from = cur; let nx; for (;;) { nx = list.findIndex((o, q) => q > cur && o.h > i); looks++; if (nx < 0 || list[nx].val >= x) break; hops.push([i, cur < 0 ? "H" : list[cur].id, list[nx].id]); cur = nx; } prev[i] = cur; per.push({ i, from: from < 0 ? null : list[from].val, to: cur < 0 ? null : list[cur].val, next: nx < 0 ? null : list[nx].val, seen: hops.slice(), at: cur < 0 ? "H" : list[cur].id, stops: per.map((p) => [p.i, p.at]) }); per.at(-1).stops.push([i, per.at(-1).at]); } return { prev, hops, per, looks }; };
    ops.slice(1).forEach((op, q) => { const x = args[q + 1][0], w = walk(x), e = { op, x, w, before: list.slice() }, nx = list[w.prev[0] + 1]; let want;
      if (op === "add") { const node = { id: id++, val: x, h: coin[adds++ % coin.length] }; list = [...list.slice(0, w.prev[0] + 1), node, ...list.slice(w.prev[0] + 1)]; e.node = node; e.res = null; plain.push(x); want = null; }
      else { e.res = !!nx && nx.val === x; want = plain.includes(x); if (e.res) e.node = nx; if (op === "erase" && e.res) { list = list.filter((o) => o !== nx); plain.splice(plain.indexOf(x), 1); } }
      if (want !== e.res) throw new Error(`a plain list gives ${want}`); if (list.some((o, i) => i && o.val < list[i - 1].val)) throw new Error("the list is out of order");
      e.after = list.slice(); most = Math.max(most, list.length); top = Math.max(top, levels()); answer.push(e.res); log.push(e); });
    const full = log.reduce((b, e) => (e.after.length > b.length ? e.after : b), []), last = { list }, word = (v) => v ? "true" : "false", got = answer.filter((x) => x !== null), shown = got.slice(0, 8).map(word).join(", ") + (got.length > 8 ? ", …" : "");

    push(0, ["Một danh sách luôn có thứ tự", "A list that stays sorted"], ["Phải tự làm ba thao tác: <b>add</b> thêm, <b>search</b> tìm, <b>erase</b> xóa một số. Số có thể trùng nhau.", "Build three operations yourself: <b>add</b>, <b>search</b> and <b>erase</b> one number. Numbers may repeat."], { list: full, flat: true });
    push(1, ["Danh sách nối thường?", "An ordinary linked list?"], ["Muốn tới một số phải đi qua <b>từng số một</b> từ đầu. Với 50 000 thao tác, có thể mất hơn <b>1 tỷ bước</b>.", "Reaching a number means passing <b>every one before it</b>. With 50,000 operations that may take over <b>1 billion steps</b>."], { list: full, flat: true });
    push(2, ["Thêm các làn nhanh ở trên", "Add faster lanes above"], ["Tầng 1 có đủ mọi số, <b>tầng trên thưa dần</b>. Đi nhanh ở tầng trên, gần tới thì <b>xuống tầng dưới</b>.", "Level 1 holds every number and <b>higher levels hold fewer</b>. Travel fast up high, then <b>step down</b> when close."], { list: full, lines: [0, 1] });
    push(2, ["Tung đồng xu để chọn chiều cao", "Flip a coin for the height"], ["Mỗi lần ra <b>ngửa</b> thì cao thêm một tầng, ra sấp thì dừng. Vậy mỗi tầng còn khoảng <b>một nửa</b> tầng dưới.", "Each <b>heads</b> adds one level, tails stops. So each level keeps about <b>half</b> of the one below."], { list: [], lines: [7] });
    let detailed = false; log.slice(0, 12).forEach((e) => { const x = e.x, { w } = e, path = { hops: w.hops, stops: w.per.map((p) => [p.i, p.at]) };
      if (e.op === "add") { const h = e.node.h, p = e.after[e.after.indexOf(e.node) - 1]; push(2, [`add(${x}): cao ${h} tầng`, `add(${x}): ${s(h, "level", "levels")} tall`], [`${h > 1 ? `Đồng xu ngửa ${h - 1} lần` : "Đồng xu ra sấp ngay"}. ${p ? `Chèn sau <b>${p.val}</b>` : "Chèn vào <b>đầu danh sách</b>"}${h > 1 ? `, nối lại ở cả ${h} tầng` : ""}.`, `${h > 1 ? `The coin shows heads ${h === 2 ? "once" : `${h - 1} times`}` : "Tails at once"}. ${p ? `Insert after <b>${p.val}</b>` : "Insert at the <b>front</b>"}${h > 1 ? `, linking all ${h} levels` : ""}.`], { list: e.after, ...path, mark: e.node.id, lines: [6, 7, 8] }); return; }
      if (e.op === "search" && !detailed && w.per.length > 1) { detailed = true; w.per.forEach((p) => push(2, [`search(${x}): tầng ${p.i + 1}`, `search(${x}): level ${p.i + 1}`], [`${p.to === p.from ? "" : `Đi tới <b>${p.to}</b>. `}${p.next === null ? "Phía sau không còn số nào" : `Số tiếp theo là ${p.next}, không nhỏ hơn ${x}`}, nên <b>${p.i ? "xuống một tầng" : "dừng lại"}</b>.`, `${p.to === p.from ? "" : `Move to <b>${p.to}</b>. `}${p.next === null ? "Nothing follows" : `Next is ${p.next}, not below ${x}`}, so <b>${p.i ? "go down one level" : "stop"}</b>.`], { list: e.before, hops: p.seen, stops: p.stops, lines: [1, 2, 3, 4] })); }
      if (e.op === "search") push(2, [`search(${x}): ${word(e.res)}`, `search(${x}): ${word(e.res)}`], e.res ? [`Số ngay sau chỗ dừng đúng là <b>${x}</b>. Chỉ phải nhìn ${w.looks} lần.`, `The number right after the stop is <b>${x}</b>. It took only ${s(w.looks, "look", "looks")}.`] : [`Số ngay sau chỗ dừng <b>không phải ${x}</b>, nên không có.`, `The number right after the stop is <b>not ${x}</b>, so it is absent.`], { list: e.before, ...path, mark: e.node?.id, lines: [5] });
      else if (!e.res) push(2, [`erase(${x}): false`, `erase(${x}): false`], [`Không có số ${x} để xóa.`, `There is no ${x} to erase.`], { list: e.before, ...path, lines: [9, 10] });
      else { push(2, [`erase(${x}): tìm nút`, `erase(${x}): find the node`], [`Tìm như trên, nhớ <b>nút ngay trước ${x}</b> ở mỗi tầng.`, `Search as before, remembering the <b>node just before ${x}</b> on each level.`], { list: e.before, ...path, mark: e.node.id, gone: true, lines: [9, 0, 4] }); push(2, [`erase(${x}): true`, `erase(${x}): true`], [`Gỡ ${x} khỏi <b>${e.node.h} tầng</b>: nút trước nối thẳng sang nút sau.`, `Unlink ${x} from <b>${s(e.node.h, "level", "levels")}</b>: the node before now points past it.`], { list: e.after, lines: [11] }); } });
    if (log.length > 12) push(2, ["Làm tiếp các thao tác còn lại", "Do the remaining operations"], ["Phần còn lại làm <b>y như vậy</b>.", "The rest works <b>the same way</b>."], last);
    push(3, got.length ? [`Kết quả: ${shown}`, `Result: ${shown}`] : ["Kết quả: chỉ có add", "Result: only adds"], ["<b>search</b> và <b>erase</b> trả về có tìm thấy hay không, add không trả về gì.", "<b>search</b> and <b>erase</b> tell whether the number was found; add returns nothing."], last);
    push(3, ["Chi phí", "Cost"], ["Có khoảng log n tầng, mỗi tầng chỉ đi vài bước: trung bình <b>O(log n)</b> mỗi thao tác. Bộ nhớ <b>O(n)</b>.", "There are about log n levels with a few steps on each: <b>O(log n)</b> per operation on average. Memory is <b>O(n)</b>."], last);
    push(3, ["Điều nên nhớ", "What to remember"], ["Đồng xu thay cho việc <b>cân bằng cây</b>. Không cần xoay hay sửa gì, danh sách vẫn nhanh <b>gần như chắc chắn</b>.", "The coin replaces <b>balancing a tree</b>. With no rotations or repairs, the list is still fast <b>almost surely</b>."], last);
    return { answer, steps, most, top };
  },

  draw(st, g, { most, top }) {
    const { W } = g, side = W > 640, cx = W / 2, m = most + 1, w = Math.min(side ? 96 : 66, (W - 24) / m), x0 = cx - (m * w) / 2, X = (i) => x0 + (i + 0.5) * w, T = Math.min(top, 5), Y = (l) => 40 + (T - 1 - l) * 50, L = st.list, bw = Math.min(46, w - 14), hop = new Set((st.hops || []).map((h) => h.join("|"))), stop = new Set((st.stops || []).map((h) => h.join("|"))), use = st.flat ? 1 : Math.max(1, ...L.map((o) => o.h));
    g.text("floor", 0, Y(0) + 56, "");
    const cols = [{ id: "H", h: use }, ...L];
    for (let l = 0; l < Math.min(use, T); l++) { let p = 0; for (let i = 1; i <= cols.length; i++) { const o = cols[i]; if (o && !st.flat && o.h <= l) continue; if (o && st.flat && l) continue; const on = o && hop.has([l, cols[p].id, o.id].join("|")); if (o) g.line(`e${l}-${cols[p].id}`, X(p) + bw / 2 + 2, Y(l), X(i) - bw / 2 - 4, Y(l), { arrow: true, c: on ? "g1" : "ink", w: on ? 3.5 : 1.8, dim: !!(st.hops && !on) }); if (o) p = i; } }
    cols.forEach((o, i) => { for (let l = 0; l < Math.min(st.flat ? 1 : o.h, T); l++) { const mk = st.mark === o.id && i > 0, at = stop.has(`${l}|${o.id}`), c = mk ? (st.gone ? "red" : "g2") : at ? "g1" : i ? "g0" : "soft"; g.box(`n${o.id}-${l}`, X(i), Y(l), bw, 36, { t: i ? String(o.val) : ["đầu", "head"], size: i ? 17 : 14, bold: !!i, c, fill: i || at ? "tint" : "pane", on: mk || at }); } });
    if (st.hops) g.text("lg", cx, Y(0) + 42, ["Cam: đường đi và chỗ dừng ở mỗi tầng", "Orange: the path and the stop on each level"], { size: 14 });
  },
};
