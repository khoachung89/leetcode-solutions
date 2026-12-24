const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1172, Dinner Plate Stacks. A min heap remembers which stacks still have room, and empty stacks are dropped from the right end. Viewers play, pause, step or scrub, switch language, change speed and try random operations. It reads like a stack and heap visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["DinnerPlates", "push", "push", "push", "push", "push", "popAtStack", "push", "popAtStack", "popAtStack", "pop", "pop"], [[2], [7], [3], [5], [8], [4], [0], [9], [1], [1], [], []]] },
    one: { name: ["Mỗi chồng một đĩa", "One plate per stack"], input: [["DinnerPlates", "push", "push", "push", "popAtStack", "pop", "push", "push"], [[1], [6], [2], [9], [1], [], [4], [8]]] },
    empty: { name: ["Lấy khi trống", "Popping nothing"], input: [["DinnerPlates", "pop", "push", "popAtStack", "popAtStack", "pop"], [[3], [], [5], [2], [0], []]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), ops = ["DinnerPlates"], args = [[1 + R(3)]]; for (let i = 0; i < 11; i++) { const k = i < 4 ? 0 : R(4); if (k < 2) { ops.push("push"); args.push([1 + R(20)]); } else if (k === 2) { ops.push("pop"); args.push([]); } else { ops.push("popAtStack"); args.push([R(3)]); } } return [ops, args]; },
  code: [
    "def push(val):",
    "    while free and stale(free[0]):",
    "        heappop(free)",
    "    if free: stacks[free[0]].append(val)",
    ["    else: stacks.append([val])   # rồi thêm vào free", "    else: stacks.append([val])   # and add it to free"],
    "def popAtStack(i):",
    "    if i >= len(stacks) or not stacks[i]: return -1",
    "    if full(stacks[i]): heappush(free, i)",
    "    val = stacks[i].pop()",
    "    while stacks and not stacks[-1]: stacks.pop()",
    "    return val",
    "def pop():",
    "    return popAtStack(len(stacks) - 1)",
  ],

  record([ops, args]) {
    const cap = args[0][0], steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`;
    const stacks = [], free = [], plain = [], answer = [null], log = []; let most = 1;
    const add = (i) => { free.push(i); free.sort((a, b) => a - b); }, snap = () => ({ stacks: stacks.map((x) => x.slice()), free: free.slice() });
    ops.slice(1).forEach((op, q) => { const a = args[q + 1], e = { op, arg: a[0], old: 0, cut: 0 }; let want = null;
      if (op === "push") { while (free.length && (free[0] >= stacks.length || stacks[free[0]].length === cap)) { free.shift(); e.old++; } if (free.length) { e.at = free[0]; stacks[e.at].push(a[0]); } else { e.fresh = true; e.at = stacks.length; stacks.push([a[0]]); if (cap > 1) add(e.at); } e.res = null; let t = plain.findIndex((x) => x.length < cap); if (t < 0) t = plain.push([]) - 1; plain[t].push(a[0]); }
      else { e.at = op === "pop" ? stacks.length - 1 : a[0]; if (e.at < 0 || e.at >= stacks.length || !stacks[e.at].length) e.res = -1; else { if (stacks[e.at].length === cap) { add(e.at); e.room = true; } e.res = stacks[e.at].pop(); while (stacks.length && !stacks.at(-1).length) { stacks.pop(); e.cut++; } }
        const t = op === "pop" ? plain.findLastIndex((x) => x.length) : a[0]; want = plain[t]?.length ? plain[t].pop() : -1; }
      if (want !== e.res) throw new Error(`a plain scan gives ${want}, not ${e.res}`);
      most = Math.max(most, stacks.length); answer.push(e.res); log.push({ ...e, ...snap() }); });
    const last = log.at(-1) || snap(), end = { stacks: last.stacks, free: last.free }, none = { stacks: [], free: null }, top = log.reduce((b, e) => (e.stacks.length > (b?.stacks.length || 0) ? e : b), null) || end, show = { stacks: top.stacks, free: null };

    push(0, ["Một dãy chồng đĩa", "A row of plate stacks"], [`Mỗi chồng chứa tối đa <b>${cap} đĩa</b>. Đĩa mới luôn đặt vào chồng <b>trái nhất còn chỗ</b>.`, `Each stack holds at most <b>${s(cap, "plate", "plates")}</b>. A new plate goes on the <b>leftmost stack with room</b>.`], show);
    push(0, ["Hai cách lấy đĩa ra", "Two ways to take a plate"], ["<b>pop</b> lấy ở chồng phải nhất có đĩa. <b>popAtStack(i)</b> lấy ở chồng i. Chồng rỗng thì trả về <b>−1</b>.", "<b>pop</b> takes from the rightmost stack that has a plate. <b>popAtStack(i)</b> takes from stack i. An empty stack gives <b>−1</b>."], show);
    push(1, ["Dò từ trái mỗi lần?", "Scan from the left each time?"], ["Có thể có tới 100 000 chồng và 200 000 thao tác. Dò từng chồng để tìm chỗ trống là <b>quá chậm</b>.", "There may be 100,000 stacks and 200,000 operations. Checking stack by stack for room is <b>too slow</b>."], show);
    push(2, ["Nhớ sẵn chồng nào còn chỗ", "Remember which stacks have room"], ["Số thứ tự của các chồng còn chỗ nằm trong một <b>heap</b>, lấy ra là được số <b>nhỏ nhất</b>. Chồng rỗng ở cuối bên phải thì <b>bỏ luôn</b>.", "Keep the numbers of stacks with room in a <b>heap</b>, whose top is the <b>smallest</b>. Empty stacks at the right end are <b>dropped</b>."], { stacks: [], free: [], lines: [0, 5] });
    log.slice(0, 16).forEach((e) => { const st = { stacks: e.stacks, free: e.free };
      if (e.op === "push") { const o = e.old ? [`Bỏ ${e.old} mục cũ khỏi heap. `, `Drop ${s(e.old, "old entry", "old entries")} from the heap. `] : ["", ""]; push(2, [`push(${e.arg}): vào chồng ${e.at}`, `push(${e.arg}): onto stack ${e.at}`], e.fresh ? [`${o[0]}Không chồng nào còn chỗ, nên <b>mở chồng ${e.at}</b> ở bên phải.`, `${o[1]}No stack has room, so <b>open stack ${e.at}</b> on the right.`] : [`${o[0]}Đỉnh heap là <b>${e.at}</b>: chồng trái nhất còn chỗ.`, `${o[1]}The heap's top is <b>${e.at}</b>: the leftmost stack with room.`], { ...st, put: e.at, lines: [0, ...(e.old ? [1, 2] : []), e.fresh ? 4 : 3] }); }
      else { const nm = e.op === "pop" ? "pop()" : `popAtStack(${e.arg})`; if (e.res === -1) push(2, [`${nm}: trả về −1`, `${nm}: return −1`], e.op === "pop" ? ["Không còn đĩa nào.", "There are no plates left."] : [`Chồng ${e.at} <b>không có đĩa</b>.`, `Stack ${e.at} <b>has no plate</b>.`], { ...st, lines: e.op === "pop" ? [11, 12, 6] : [5, 6] });
        else { const t = [[], []]; if (e.op === "pop") { t[0].push(`Chồng cuối là chồng ${e.at}, chắc chắn có đĩa.`); t[1].push(`The last stack is ${e.at}, and it always has a plate.`); } if (e.room) { t[0].push(`Chồng ${e.at} đang đầy nay có chỗ, nên <b>đưa ${e.at} vào heap</b>.`); t[1].push(`Stack ${e.at} was full and now has room, so <b>put ${e.at} in the heap</b>.`); } if (e.cut) { t[0].push(`Cuối dãy rỗng: <b>bỏ ${e.cut} chồng</b>.`); t[1].push(`The right end is empty: <b>drop ${s(e.cut, "stack", "stacks")}</b>.`); } if (!t[0].length) { t[0].push(`Lấy đĩa trên cùng của chồng <b>${e.at}</b>.`); t[1].push(`Take the top plate of stack <b>${e.at}</b>.`); }
          push(2, [`${nm}: lấy đĩa ${e.res}`, `${nm}: take plate ${e.res}`], [t[0].join(" "), t[1].join(" ")], { ...st, out: [e.at, e.res], lines: [...(e.op === "pop" ? [11, 12] : [5]), ...(e.room ? [7] : []), 8, ...(e.cut ? [9] : []), 10] }); } } });
    if (log.length > 16) push(2, ["Làm tiếp các thao tác còn lại", "Do the remaining operations"], ["Phần còn lại làm <b>y như vậy</b>.", "The rest works <b>the same way</b>."], end);
    const got = answer.filter((x) => x !== null), shown = got.slice(0, 10).map((x) => x < 0 ? "−1" : x).join(", ") + (got.length > 10 ? ", …" : "");
    push(3, got.length ? [`Kết quả: ${shown}`, `Result: ${shown}`] : ["Kết quả: chưa lấy đĩa nào", "Result: nothing taken"], [`Đó là giá trị của <b>${got.length} lần lấy</b>, theo đúng thứ tự.`, `These are the values of <b>${s(got.length, "take", "takes")}</b>, in order.`], end);
    push(3, ["Chi phí", "Cost"], ["Mỗi số vào heap một lần và ra một lần, nên mỗi thao tác trung bình <b>O(log n)</b>. Bộ nhớ <b>O(n)</b>.", "Each number enters the heap once and leaves once, so an operation takes <b>O(log n)</b> on average. Memory is <b>O(n)</b>."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Heap được phép chứa <b>mục đã cũ</b> (ô nét đứt). Cứ để đó, chỉ kiểm tra và bỏ đi <b>khi nó lên đỉnh</b>.", "A heap may hold <b>outdated entries</b> (dashed). Leave them there; check and drop them only <b>when they reach the top</b>."], end);
    return { answer, steps, cap, most };
  },

  draw(st, g, { cap, most }) {
    const { W } = g, side = W > 640, cx = W / 2, m = Math.max(most, 3), w = Math.min(side ? 96 : 78, (W - 8) / m), X = (i) => cx + (i - (m - 1) / 2) * w, c = Math.min(cap, 5), H = 36, top = 58, base = top + c * H, y = (k) => base - k * H - H / 2, hy = base + 82;
    g.text("floor", 0, hy + 24, "");
    st.stacks.slice(0, m).forEach((k, i) => { g.box("s" + i, X(i), top + (c * H) / 2, w - 8, c * H + 6, { fill: "none", c: "line", dash: true, layer: 0 }); g.text("n" + i, X(i), base + 18, [`chồng ${i}`, `stack ${i}`], { size: 13, c: st.put === i ? "g2" : "soft", bold: st.put === i });
      k.slice(0, c).forEach((v, q) => { const on = st.put === i && q === k.length - 1; g.box(`p${i}-${q}`, X(i), y(q), w - 18, H - 5, { t: String(v), size: 17, bold: true, c: on ? "g2" : "g0", fill: "tint", on }); }); });
    if (st.out) g.box("out", X(st.out[0]), 28, w - 18, H - 5, { t: String(st.out[1]), size: 17, bold: true, c: "g1", fill: "tint", on: true });
    if (st.free) { const f = st.free.slice(0, side ? 14 : 5), x0 = cx - (side ? 40 : 30); g.text("hl", x0, hy, ["Heap còn chỗ", "Heap with room"], { size: 14, a: "end" }); if (!f.length) g.text("he", x0 + 16, hy, ["trống", "empty"], { size: 14, a: "start" });
      f.forEach((i, q) => { const old = i >= st.stacks.length || st.stacks[i].length === cap; g.box("h" + q, x0 + 36 + q * 42, hy, 36, 32, { t: String(i), size: 16, bold: !old, c: old ? "soft" : "g3", fill: old ? "none" : "tint", dash: old }); }); }
  },
};
