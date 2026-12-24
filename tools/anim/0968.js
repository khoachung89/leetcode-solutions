const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 968, Binary Tree Cameras. The tree is visited from the leaves up, and a camera goes in only when a child is still unseen. Viewers play, pause, step or scrub, switch language, change speed and try random trees. It reads like a greedy post-order tree visualizer.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[0, 0, 0, 0, 0, 0, 0, null, null, null, null, 0, 0, null, 0]] },
    root: { name: ["Gốc bị bỏ sót", "The root is missed"], input: [[0, 0, 0, 0, null, null, 0, 0, 0, 0]] },
    full: { name: ["Cây đầy đủ", "A full tree"], input: [[0, 0, 0, 0, 0, 0, 0]] },
  },
  random() {
    const R = (a) => Math.floor(Math.random() * a), T = [{ d: 0 }], size = 7 + R(4);
    while (T.length < size) { const p = T[R(T.length)], s = R(2) ? "l" : "r"; if (p[s] === undefined && p.d < 3) { p[s] = T.length; T.push({ d: p.d + 1 }); } }
    const out = [], q = [0];
    while (q.length) { const i = q.shift(); if (i === null) { out.push(null); continue; } out.push(0); q.push(T[i].l ?? null, T[i].r ?? null); }
    while (out.at(-1) === null) out.pop();
    return [out];
  },
  code: [
    "def visit(node):",
    ["    if not node: return SEEN      # chỗ trống, khỏi lo", "    if not node: return SEEN      # empty, no worry"],
    "    l, r = visit(node.left), visit(node.right)",
    "    if UNSEEN in (l, r):",
    ["        cams += 1; return CAMERA  # con chưa ai thấy", "        cams += 1; return CAMERA  # a child is unseen"],
    "    if CAMERA in (l, r): return SEEN",
    ["    return UNSEEN                 # để cha lo", "    return UNSEEN                 # leave it to the parent"],
    "if visit(root) == UNSEEN: cams += 1",
    "return cams",
  ],

  record([tree]) {
    const T = [], steps = [], push = (part, title, text, extra = {}) => steps.push({ part, title, text, ...extra });
    const q = [[-1, 0]];
    for (let at = 0; at < tree.length && q.length;) {
      const [p, right] = q.shift(), v = tree[at++];
      if (v === null || v === undefined) continue;
      const i = T.length; T.push({ p, l: -1, r: -1, d: p < 0 ? 0 : T[p].d + 1 });
      if (p >= 0) T[p][right ? "r" : "l"] = i;
      q.push([i, 0], [i, 1]);
    }
    const n = T.length, name = (i) => i < 26 ? String.fromCharCode(65 + i) : `#${i + 1}`, near = (i) => [T[i].p, T[i].l, T[i].r].filter((v) => v >= 0), order = [], stack = [0];
    while (stack.length) { const i = stack.pop(); order.push(i); if (T[i].l >= 0) stack.push(T[i].l); if (T[i].r >= 0) stack.push(T[i].r); }
    order.reverse();
    const line = []; { const s = []; let i = 0; while (s.length || i >= 0) { while (i >= 0) { s.push(i); i = T[i].l; } i = s.pop(); line.push(i); i = T[i].r; } } line.forEach((i, x) => { T[i].x = x; });
    const state = Array(n).fill(-1), cams = [], of = (i) => i < 0 ? 2 : state[i], log = [];
    for (const i of order) {
      const kids = [T[i].l, T[i].r].filter((v) => v >= 0), bare = kids.filter((v) => state[v] === 0), eyes = kids.filter((v) => state[v] === 1);
      state[i] = of(T[i].l) === 0 || of(T[i].r) === 0 ? 1 : eyes.length ? 2 : 0;
      if (state[i] === 1) cams.push(i);
      log.push({ i, kids, bare, eyes, s: state[i], cams: [...cams] });
    }
    const missed = state[0] === 0; if (missed) cams.push(0);
    const answer = cams.length, sees = (c) => { const s = new Set(c); c.forEach((i) => near(i).forEach((v) => s.add(v))); return s; };
    // Check with a table of three prices per node.
    const F = Array(n); for (const i of order) { const a = T[i].l < 0 ? [0, 1e9, 0] : F[T[i].l], b = T[i].r < 0 ? [0, 1e9, 0] : F[T[i].r], ok = (f) => Math.min(f[1], f[2]); F[i] = [a[2] + b[2], 1 + Math.min(...a) + Math.min(...b), Math.min(a[1] + ok(b), b[1] + ok(a))]; }
    if (Math.min(F[0][1], F[0][2]) !== answer || sees(cams).size !== n) throw new Error("the price table disagrees");
    const down = [], got = new Set(); for (let i = 0; i < n; i++) if (!got.has(i)) { down.push(i); got.add(i); near(i).forEach((v) => got.add(v)); }
    const L = (v) => v.map(name), vi = (v) => L(v).join(", "), and = (v) => { const a = L(v); return a.length < 2 ? a[0] : `${a.slice(0, -1).join(", ")} and ${a.at(-1)}`; }, C = (k) => `${k} camera${k === 1 ? "" : "s"}`, ways = n <= 20 ? (2 ** n).toLocaleString("en").replace(/,/g, " ") : `2^${n}`;

    push(0, ["Một cây nhị phân", "A binary tree"], [`Cây có <b>${n} nút</b>. Mỗi nút có thể gắn một máy quay.`, `The tree has <b>${n} node${n === 1 ? "" : "s"}</b>. Any node can hold a camera.`]);
    const show = [...Array(n).keys()].sort((a, b) => near(b).length - near(a).length || a - b)[0];
    push(0, ["Máy quay thấy hàng xóm", "A camera sees its neighbours"], near(show).length ? [`Máy đặt ở ${name(show)} thấy <b>chính nó, cha và các con</b>: ${vi([show, ...near(show)].sort((a, b) => a - b))}.`, `A camera at ${name(show)} sees <b>itself, its parent and its children</b>: ${and([show, ...near(show)].sort((a, b) => a - b))}.`] : ["Máy thấy <b>chính nó, cha và các con</b>. Ở đây chỉ có một nút.", "It sees <b>itself, its parent and its children</b>. Here there is only one node."], { cams: [show] });
    push(0, ["Thấy hết với ít máy nhất", "See everything with the fewest"], ["Mọi nút đều phải được ít nhất một máy thấy. Tìm <b>số máy ít nhất</b>.", "Every node must be seen by at least one camera. Find the <b>fewest cameras</b>."]);
    push(1, ["Thử mọi cách đặt?", "Try every placement?"], [`Mỗi nút có hoặc không có máy: ${n} nút là <b>${ways} cách</b>. Đề cho tới 1000 nút.`, `Each node has a camera or not: ${n} node${n === 1 ? "" : "s"} give <b>${ways} ways</b>. The tree can have 1000 nodes.`]);
    push(1, ["Đặt từ gốc xuống?", "Place from the root down?"], down.length > answer ? [`Gặp nút nào chưa được thấy thì đặt máy ngay ở đó: tốn <b>${down.length} máy</b>. Thật ra chỉ cần ${answer}, vì máy đặt ở lá <b>chỉ thấy được cha</b>.`, `Putting a camera on each unseen node as we meet it takes <b>${down.length}</b>. Only ${answer} ${answer === 1 ? "is" : "are"} needed, because a camera on a leaf <b>sees just its parent</b>.`] : [`Lần này cách đó dùng ${down.length} máy, cũng là ít nhất. Nhưng nó dễ đặt máy <b>ở lá</b>, nơi chỉ thấy được mỗi cha.`, `This time that takes ${C(down.length)}, also the fewest. But it often puts cameras <b>on leaves</b>, which see only their parent.`], { cams: down, bad: down.length > answer });
    push(2, ["Đi từ lá lên", "Go from the leaves up"], ["Lá nào cũng phải được thấy, mà máy đặt ở <b>cha của lá</b> thấy nhiều hơn máy đặt ở lá. Vậy cứ để nút chưa được thấy cho cha nó lo.", "Every leaf must be seen, and a camera on the <b>leaf's parent</b> sees more than one on the leaf. So leave an unseen node to its parent."], { cams: [], seen: [], walk: true, lines: [0, 1, 2] });
    const done = [];
    log.forEach(({ i, kids, bare, eyes, s, cams: c }) => {
      done.push(i);
      push(2, s === 1 ? [`${name(i)}: đặt máy`, `${name(i)}: place a camera`] : s === 2 ? [`${name(i)}: đã được thấy`, `${name(i)}: already seen`] : !i ? [`${name(i)}: chưa ai thấy`, `${name(i)}: unseen`] : [`${name(i)}: để cha lo`, `${name(i)}: left to its parent`],
        s === 1 ? [`Con ${vi(bare)} chưa ai thấy và đây là <b>cơ hội cuối</b>. Đặt máy ở ${name(i)}.`, `${bare.length === 1 ? "Child" : "Children"} ${and(bare)} ${bare.length === 1 ? "is" : "are"} unseen and this is the <b>last chance</b>. Put a camera on ${name(i)}.`]
          : s === 2 ? [`Con ${vi(eyes)} có máy nên ${name(i)} <b>không cần gì thêm</b>.`, `Child${eyes.length === 1 ? "" : "ren"} ${and(eyes)} ${eyes.length === 1 ? "has a camera" : "have cameras"}, so ${name(i)} <b>needs nothing</b>.`]
            : kids.length ? [`Các con đã được thấy nhưng không con nào có máy. ${name(i)} <b>chưa ai thấy</b>${i ? ", chờ cha" : ""}.`, `Its children are seen but none holds a camera. ${name(i)} is <b>unseen</b>${i ? " and waits for its parent" : ""}.`] : !i ? ["Cây chỉ có một nút và <b>chưa ai thấy</b> nó.", "The only node is still <b>unseen</b>."] : [`Lá ${name(i)} <b>chưa ai thấy</b>. Không đặt ở đây, chờ cha.`, `Leaf ${name(i)} is <b>unseen</b>. No camera here; wait for the parent.`],
        { cams: c, at: i, done: [...done], walk: true, count: true, lines: s === 1 ? [2, 3, 4] : s === 2 ? [2, 5] : [2, 6] });
    });
    push(2, ["Kiểm tra gốc", "Check the root"], missed ? ["Gốc A vẫn chưa ai thấy mà <b>không có cha để nhờ</b>. Đặt thêm một máy ngay ở gốc.", "The root A is still unseen and <b>has no parent to rely on</b>. Put one more camera on it."] : ["Gốc A đã được thấy, nên <b>không cần thêm máy</b>.", "The root A is already seen, so <b>no extra camera</b> is needed."], { cams: [...cams], at: 0, done: order, walk: true, count: true, lines: [7] });
    const end = { cams: [...cams], done: order, walk: true, win: true, count: true };
    push(3, [`Kết quả: ${answer}`, `Result: ${answer}`], [`${answer} máy ở <b>${vi([...cams].sort((a, b) => a - b))}</b> thấy hết ${n} nút.`, `${C(answer)} on <b>${and([...cams].sort((a, b) => a - b))}</b> see${answer === 1 ? "s" : ""} all ${n} node${n === 1 ? "" : "s"}.`], { ...end, lines: [8] });
    push(3, ["Chi phí", "Cost"], ["Mỗi nút xét một lần, sau các con của nó: <b>O(n)</b>. Bộ nhớ theo chiều cao cây, nhiều nhất O(n).", "Each node is handled once, after its children: <b>O(n)</b>. Memory follows the tree height, at most O(n)."], end);
    push(3, ["Điều nên nhớ", "What to remember"], ["Khi lá là chỗ khó tính nhất, hãy đi từ lá lên và <b>hoãn quyết định</b> cho tới lúc không hoãn được nữa.", "When leaves are the most demanding spot, work up from them and <b>put off each decision</b> until it cannot wait."], end);
    return { answer, steps, T, name, near };
  },

  draw(st, g, { T, name, near }) {
    const { W } = g, side = W > 640, n = T.length, u = Math.min(side ? 66 : 38, (W - 8) / n), X = (i) => W / 2 + (T[i].x - (n - 1) / 2) * u, H = 62, Y = (i) => 26 + T[i].d * H, deep = Math.max(...T.map((t) => t.d)), r = side ? 38 : Math.min(34, u - 3), foot = 26 + deep * H + 50;
    g.text("floor", 0, foot + 12, "");
    const cam = new Set(st.cams || []), seen = new Set(cam); cam.forEach((i) => near(i).forEach((v) => seen.add(v)));
    const main = st.bad ? "red" : "g1";
    T.forEach((t, i) => {
      if (t.p < 0) return;
      const eye = cam.has(i) || cam.has(t.p);
      g.line("e" + i, X(t.p), Y(t.p), X(i), Y(i), { c: eye ? main : "line", w: eye ? 4 : 2 });
    });
    T.forEach((t, i) => {
      const c = cam.has(i), s = seen.has(i), open = st.walk && st.done?.includes(i) && !s, wait = st.walk && !st.done?.includes(i) && !s;
      g.box("n" + i, X(i), Y(i), r, r, { t: name(i), size: 16, bold: true, r: c ? 7 : r / 2, c: c ? main : s ? "g2" : open ? "red" : wait ? "soft" : "ink", fill: c ? "solid" : s || open ? "tint" : "pane", on: st.at === i, pop: st.at === i, dash: open });
    });
    if (!st.cams) return;
    const key = [["cam", ["máy quay", "camera"], main, "solid", 4], ["seen", ["được thấy", "seen"], "g2", "tint", 9], ...(st.walk ? [["open", ["chưa ai thấy", "unseen"], "red", "tint", 9]] : [])], wide = [92, 100, 112], x0 = W / 2 - wide.slice(0, key.length).reduce((a, b) => a + b) / 2;
    key.forEach(([k, t, c, fill, rr], j) => { const x = x0 + wide.slice(0, j).reduce((a, b) => a + b, 0); g.box("k" + k, x + 9, foot, 18, 18, { t: "", c, fill, r: rr, dash: k === "open" }); g.text("t" + k, x + 23, foot, k === "cam" && st.count ? [`${cam.size} máy`, `${cam.size} camera${cam.size === 1 ? "" : "s"}`] : t, { a: "start", size: 14 }); });
  },
};
