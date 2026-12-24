const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1298, Maximum Candies You Can Get from Boxes. Every box has two ticks, held and key, and it opens at the moment both are on. Viewers play, pause, step or scrub, switch language, change speed and try random boxes. It reads like a queue simulation visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[1, 0, 1, 0, 0], [7, 5, 4, 8, 9], [[], [], [1, 3], [], []], [[1, 2], [3], [4], [], []], [0]] },
    two: { name: ["Hai hộp ban đầu", "Two starting boxes"], input: [[0, 1, 0], [10, 3, 6], [[2], [0], []], [[], [], []], [0, 1]] },
    stuck: { name: ["Hộp khóa, không chìa", "Locked with no key"], input: [[0, 1], [5, 3], [[], [0]], [[1], []], [0]] },
  },
  random() { const R = (a) => Math.floor(Math.random() * a), n = 4 + R(2), keys = Array.from({ length: n }, () => []), box = Array.from({ length: n }, () => []), st = Array.from({ length: n }, (_, i) => (i ? R(2) : 1)), init = [0]; for (let i = 1; i < n; i++) { if (Math.random() < 0.85) box[R(i)].push(i); else if (Math.random() < 0.5) init.push(i); if (!st[i] && Math.random() < 0.8) { let k = R(n); if (k === i) k = 0; keys[k].push(i); } } return [st, Array.from({ length: n }, () => 1 + R(9)), keys, box, init]; },
  code: [
    ["def try_open(b):", "def try_open(b):"],
    ["    if có hộp b and mở được b and chưa mở: queue.append(b)", "    if held[b] and can_open[b] and not opened[b]: queue.append(b)"],
    ["for b in hộp ban đầu: có hộp b; try_open(b)", "for b in initial: held[b] = True; try_open(b)"],
    "while queue:",
    "    b = queue.popleft(); total += candies[b]",
    ["    for k in keys[b]:   mở được k; try_open(k)", "    for k in keys[b]:   can_open[k] = True; try_open(k)"],
    ["    for i in boxes[b]:  có hộp i;  try_open(i)", "    for i in boxes[b]:  held[i] = True; try_open(i)"],
    "return total",
  ],

  record([status, candies, keys, inside, init]) {
    const n = status.length, steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra }), s = (x, one, many) => `${x} ${x === 1 ? one : many}`, vi = (z) => z.join(", "), en = (z) => (z.length > 1 ? `boxes ${z.join(", ")}` : `box ${z[0]}`);
    const held = Array(n).fill(false), can = status.map((x) => x === 1), opened = Array(n).fill(false), q = []; let total = 0; const tr = (b) => { if (held[b] && can[b] && !opened[b]) { opened[b] = true; q.push(b); return true; } return false; }, snap = (x) => ({ held: held.slice(), can: can.slice(), opened: opened.slice(), q: q.slice(), total, ...x });
    // what you get when a locked box is thrown away the moment it is found
    const naive = (() => { const c = status.map((x) => x === 1), z = init.filter((b) => c[b]), did = new Set(); let t = 0; for (const b of z) { if (did.has(b)) continue; did.add(b); t += candies[b]; keys[b].forEach((k) => (c[k] = true)); inside[b].forEach((i) => { if (c[i]) z.push(i); }); } return [t, did]; })();
    const best = (() => { const h = new Set(init), c = new Set(status.flatMap((x, i) => (x ? [i] : []))), o = new Set(); for (let go = true; go; ) { go = false; for (let b = 0; b < n; b++) if (h.has(b) && c.has(b) && !o.has(b)) { o.add(b); keys[b].forEach((k) => c.add(k)); inside[b].forEach((i) => h.add(i)); go = true; } } return [...o].reduce((t, b) => t + candies[b], 0); })();
    const zero = snap({}), h0 = status.map((_, i) => init.includes(i));

    push(0, ["Mở hộp lấy kẹo", "Open boxes for candies"], [`Trong hộp có kẹo, <b>hộp khác</b> (mũi tên xanh) và <b>chìa khóa</b> (mũi tên tím). Bắt đầu với ${init.length ? `hộp ${vi(init)}` : "tay không"}, lấy được nhiều nhất bao nhiêu kẹo?`, `A box holds candies, <b>other boxes</b> (blue arrows) and <b>keys</b> (purple arrows). Starting with ${init.length ? en(init) : "no box"}, how many candies can you get?`], { ...zero, held: h0, arcs: status.flatMap((_, b) => [...inside[b].map((i) => [b, i, 0]), ...keys[b].map((i) => [b, i, 1])]) });
    push(1, ["Gặp hộp khóa thì bỏ qua?", "Skip a locked box?"], naive[0] < best ? [`Bỏ hẳn hộp đang khóa thì chỉ được <b>${naive[0]}</b>, trong khi có thể lấy <b>${best}</b>. <b>Chìa có thể đến sau hộp</b>.`, `Dropping boxes that are locked when found gives only <b>${naive[0]}</b>, but <b>${best}</b> is possible. <b>The key may come after the box</b>.`] : [`Ở đây vẫn được ${best}, nhưng <b>không phải lúc nào cũng vậy</b>: chìa có thể đến sau hộp.`, `Here it still gives ${best}, but <b>not always</b>: the key may come after the box.`], { ...zero, held: h0.map((x, i) => x || naive[1].has(i) || [...naive[1]].some((b) => inside[b].includes(i))), opened: status.map((_, i) => naive[1].has(i)), total: naive[0], bad: naive[0] < best });
    init.forEach((b) => { held[b] = true; tr(b); });
    push(2, ["Hai dấu ✓ thì mở", "Two ticks open a box"], ["Hộp mở được khi <b>đã cầm hộp</b> và <b>có chìa</b> (hoặc vốn không khóa). Đủ cả hai thì vào hàng đợi.", "A box opens when you <b>hold it</b> and <b>have its key</b> (or it was never locked). With both, it joins the queue."], snap({ fresh: q.slice(), lines: [0, 1, 2] }));
    let c = 0; while (q.length) { const b = q.shift(); total += candies[b]; const nk = keys[b].filter((k) => !can[k]), nb = inside[b].filter((i) => !held[i]), go = []; keys[b].forEach((k) => { can[k] = true; if (tr(k)) go.push(k); }); inside[b].forEach((i) => { held[i] = true; if (tr(i)) go.push(i); }); if (++c > 12) continue;
      const waitK = nk.filter((k) => !held[k]), waitB = nb.filter((i) => !can[i]), late = go.filter((x) => nk.includes(x)), early = go.filter((x) => !nk.includes(x) && !status[x]);
      const get = [[nb.length && `hộp ${vi(nb)}`, nk.length && `chìa ${vi(nk)}`], [nb.length && en(nb), nk.length && `the key${nk.length > 1 ? "s" : ""} to ${vi(nk)}`]].map((z, l) => z.filter(Boolean).join(l ? " and " : " và "));
      const why = late.length ? [`Hộp ${vi(late)} <b>đang cầm sẵn, giờ có chìa</b>.`, `${en(late).replace("b", "B")} <b>${late.length > 1 ? "were" : "was"} already held and now ${late.length > 1 ? "have keys" : "has a key"}</b>.`] : early.length ? [`Hộp ${vi(early)} <b>có chìa từ trước</b>, mở được ngay.`, `The key to ${en(early)} <b>came earlier</b>, so ${early.length > 1 ? "they open" : "it opens"} at once.`] : waitB.length ? [`Hộp ${vi(waitB)} còn khóa, <b>giữ lại chờ chìa</b>.`, `${en(waitB).replace("b", "B")} ${waitB.length > 1 ? "are" : "is"} locked, so <b>keep ${waitB.length > 1 ? "them" : "it"} and wait</b>.`] : waitK.length ? [`<b>Giữ chìa</b> chờ gặp hộp.`, `<b>Keep the key</b> until the box turns up.`] : go.length ? ["Không khóa nên <b>vào hàng đợi</b>.", "Nothing is locked, so <b>it joins the queue</b>."] : ["", ""];
      push(2, [`Mở hộp ${b}: thêm ${candies[b]} kẹo`, `Open box ${b}: ${candies[b]} more`], [get[0] ? `Được ${get[0]}. ${why[0]}` : "Trong hộp <b>không có gì mới</b> ngoài kẹo.", get[1] ? `You get ${get[1]}. ${why[1]}` : "It holds <b>nothing new</b> besides candies."], snap({ now: b, fresh: go, arcs: [...inside[b].map((i) => [b, i, 0]), ...keys[b].map((i) => [b, i, 1])], calc: [{ t: `${total - candies[b]} + ${candies[b]} = ${total}`, c: "g1" }], lines: [3, 4, ...(keys[b].length ? [5] : []), ...(inside[b].length ? [6] : [])] })); }
    if (total !== best) throw new Error(`repeated scanning gives ${best}, not ${total}`);
    const left = held.flatMap((h, i) => (h && !opened[i] ? [i] : [])), E = snap({ end: true });
    push(3, [`Kết quả: ${total}`, `Result: ${total}`], [`Hàng đợi rỗng, lấy được <b>${total} kẹo</b>.${left.length ? ` Hộp ${vi(left)} vẫn khóa vì <b>không tìm thấy chìa</b>.` : ""}`, `The queue is empty with <b>${s(total, "candy", "candies")}</b>.${left.length ? ` ${en(left).replace("b", "B")} ${left.length > 1 ? "stay" : "stays"} locked, since <b>no key was found</b>.` : ""}`], { ...E, lines: [7] });
    push(3, ["Chi phí", "Cost"], ["Mỗi hộp mở <b>một lần</b>, mỗi chìa và mỗi hộp bên trong xem một lần. Thời gian <b>tỉ lệ với dữ liệu</b>.", "Each box is opened <b>once</b>, and each key and inner box is read once. The time is <b>linear in the data</b>."], E);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi một việc cần <b>hai điều kiện</b> đến theo thứ tự bất kỳ, mỗi lần một điều kiện vừa đủ thì <b>kiểm tra điều kiện kia</b>.", "When something needs <b>two conditions</b> that arrive in any order, <b>check the other one</b> each time one becomes true."], E);
    return { answer: total, steps, n, status, candies };
  },

  draw(st, g, { n, candies }) {
    const { W } = g, N = Math.min(n, 6), cw = Math.min(W > 640 ? 120 : 84, (W - 4) / N), X = (i) => W / 2 + (i - (N - 1) / 2) * cw, bw = cw - 8, top = 8, H = 136;
    for (let i = 0; i < N; i++) { const op = st.opened[i] && !st.q.includes(i), inq = st.q.includes(i), now = st.now === i, c = now ? "g1" : st.fresh?.includes(i) ? "g2" : inq ? "g2" : op ? "g1" : "soft";
      g.box("c" + i, X(i), top + H / 2, bw, H, { t: "", c, fill: now || op || inq ? "tint" : "pane", on: now || !!st.fresh?.includes(i), r: 6, layer: 0 });
      g.text("n" + i, X(i), top + 20, String(i), { size: 20, bold: true, c: "ink", layer: 2 }); g.text("k" + i, X(i), top + 44, [`${candies[i]} kẹo`, `${candies[i]} candy`], { size: 14, c: "ink", layer: 2 });
      const chip = (key, y, on, t) => g.box(key + i, X(i), y, bw - 8, 26, { t: t.map((x) => `${x} ${on ? "✓" : "–"}`), size: 14, bold: on, c: on ? "g2" : "soft", fill: on ? "tint" : "pane", r: 4, layer: 1 });
      chip("h", top + 78, st.held[i], ["hộp", "box"]); chip("u", top + 110, st.can[i], ["chìa", "key"]); }
    (st.arcs || []).forEach(([a, b, k]) => { if (a < N && b < N && a !== b) { const d = Math.sign(b - a), o = k ? 7 : -7; g.line(`a${a}_${b}_${k}`, X(a) + d * 6 + o, top + H + 2, X(b) + o, top + H + 4, { c: k ? "g3" : "g0", w: 3, arrow: true, dash: !!k, bend: -d * (14 + Math.abs(b - a) * 9 + k * 5) }); } });
    const y = top + H + 88, l = W > 640 ? W / 2 - 200 : 4; g.text("ql", l, y, ["hàng đợi:", "queue:"], { size: 15, a: "start" }); for (let i = 0; i < Math.min(st.q.length, 5); i++) g.box("q" + st.q[i], l + 92 + i * 36, y, 30, 30, { t: String(st.q[i]), size: 16, bold: true, c: "g2", fill: "tint", r: 4 }); if (!st.q.length) g.text("qe", l + 78, y, ["trống", "empty"], { size: 15, a: "start", dim: true });
    g.text("tt", W > 640 ? W / 2 + 200 : W - 4, y, [`${st.total} kẹo`, `${st.total} candies`], { size: 18, bold: true, a: "end", c: st.bad ? "red" : "g1" }); g.text("floor", 0, y + 14, "");
  },
};
