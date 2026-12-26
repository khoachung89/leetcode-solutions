const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 146, LRU Cache. A hash map finds a key at once, and a doubly linked list keeps the keys from the most recently used to the least. Together every call takes O(1). Viewers play, pause, step or scrub, switch language, change speed and try random calls on a cache of 1 to 3 keys.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["LRUCache", "put", "put", "get", "put", "get", "put", "get", "get", "get"], [[2], [1, 10], [2, 20], [1], [3, 30], [2], [4, 40], [1], [3], [4]]] },
    ex1: { name: ["Ghi đè khóa đã có", "Writing to a key again"], input: [["LRUCache", "put", "put", "put", "put", "get", "get"], [[2], [2, 1], [1, 1], [2, 3], [4, 1], [1], [2]]] },
    ex2: { name: ["Chỉ chứa một khóa", "Room for one key"], input: [["LRUCache", "get", "put", "get", "put", "get", "get"], [[1], [5], [5, 50], [5], [6, 60], [5], [6]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const ops = ["LRUCache"], args = [[r(1, 3)]]; for (let i = 0; i < 8; i++) { const k = r(1, 4); if (i < 2 || r(0, 1)) { ops.push("put"); args.push([k, r(1, 99)]); } else { ops.push("get"); args.push([k]); } } return [ops, args];
  },
  code: [
    "def get(key):",
    "    if key not in nodes: return -1",
    "    move_to_front(nodes[key])",
    "    return nodes[key].val",
    "def put(key, value):",
    "    if key in nodes: set its val, move_to_front, return",
    "    if len(nodes) == capacity: remove tail.prev from the list and nodes",
    "    nodes[key] = push_front(Node(key, value))",
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const cap = args[0][0], toy = ops.length <= 12 && cap <= 3, answer = [null], S = [];
    let q = [], map = [];                                     // q: nodes [key, value], newest first; map: keys in the order they came in
    const keep = () => ({ q: q.map((z) => [...z]), map: [...map] });
    for (let i = 1; i < ops.length; i++) {
      const [k, v] = args[i], p = q.findIndex((z) => z[0] === k);
      if (ops[i] === "get") { if (p < 0) { answer.push(-1); if (toy) S.push(["miss", i, { ...keep(), k }]); } else { const z = q.splice(p, 1)[0]; q.unshift(z); answer.push(z[1]); if (toy) S.push(["hit", i, { ...keep(), k, v: z[1], p }]); } continue; }
      answer.push(null);
      if (p >= 0) { const z = q.splice(p, 1)[0], old = z[1]; z[1] = v; q.unshift(z); if (toy) S.push(["set", i, { ...keep(), k, v, old, p }]); continue; }
      if (q.length === cap) { const z = q.at(-1); if (toy) S.push(["drop", i, { ...keep(), k: z[0], out: z[0], v }]); q.pop(); map = map.filter((x) => x !== z[0]); }
      q.unshift([k, v]); map.push(k); if (toy) S.push(["add", i, { ...keep(), k, v }]);
    }
    // Independent check: remember when each key was last used and scan for the oldest.
    { const M = new Map(), out = [null]; for (let i = 1; i < ops.length; i++) { const [k, v] = args[i]; if (ops[i] === "get") { out.push(M.has(k) ? M.get(k)[0] : -1); if (M.has(k)) M.get(k)[1] = i; } else { if (!M.has(k) && M.size === cap) { let old = null; for (const [a, b] of M) if (old === null || b[1] < M.get(old)[1]) old = a; M.delete(old); } M.set(k, [v, i]); out.push(null); } } if (out.join() !== answer.join()) throw new Error("differs from scanning for the oldest key"); }
    // The trap: throwing out the key that came in first.
    const fifo = [null], F = new Map(); for (let i = 1; i < ops.length; i++) { const [k, v] = args[i]; if (ops[i] === "get") fifo.push(F.has(k) ? F.get(k) : -1); else { if (!F.has(k) && F.size === cap) F.delete(F.keys().next().value); F.set(k, v); fifo.push(null); } }
    const w = fifo.findIndex((x, i) => x !== answer[i]), calls = toy ? ops.slice(1).map((o, i) => `${o}(${args[i + 1].join(", ")})`) : [], gets = answer.filter((x) => x !== null), shown = gets.slice(0, 12).map(num).join(", "), none = { q: [], map: [], now: -1, got: 0 };
    push(0, [`Bộ nhớ chứa được ${num(cap)} khóa`, `A cache with room for ${numE(cap)} key${es(cap)}`], ["<b>put</b> ghi, <b>get</b> đọc (không có thì −1). Đầy thì bỏ khóa <b>lâu nhất chưa dùng</b>. Mỗi lệnh phải O(1).", "<b>put</b> writes, <b>get</b> reads (−1 if missing). When full, drop the <b>least recently used</b> key. Every call must be O(1)."], none);
    push(0, [`Các lần get trả về ${shown}`, `The get calls return ${shown}`], ["Đọc cũng tính là <b>đã dùng</b>, nên get làm thay đổi khóa nào sẽ bị bỏ.", "Reading counts as <b>using</b>, so get changes which key is dropped."], { ...none, got: ops.length });
    push(1, ["Bỏ khóa vào sớm nhất?", "Drop the key that came in first?"], w > 0 ? [`Sai: lệnh <b>${calls[w - 1] ?? ""}</b> sẽ trả về ${num(fifo[w])} thay vì <b>${num(answer[w])}</b>, vì nó quên các lần dùng sau đó.`, `Wrong: <b>${calls[w - 1] ?? ""}</b> would return ${numE(fifo[w])} instead of <b>${numE(answer[w])}</b>, because later uses are forgotten.`] : ["Ở ví dụ này tình cờ đúng. Nhưng khóa vào sớm mà <b>vẫn hay dùng</b> thì không được bỏ.", "It happens to work here. But an early key that is <b>still in use</b> must not be dropped."], { ...none, now: w > 0 ? w : -1, wrong: w > 0 });
    push(1, ["Ghép bảng băm với danh sách đôi", "Join a hash map with a doubly linked list"], ["Danh sách xếp từ <b>mới dùng</b> tới <b>lâu chưa dùng</b>. Bảng băm chỉ thẳng tới nút, nên gỡ ra và đưa lên đầu chỉ là đổi vài mũi tên.", "The list runs from <b>newest</b> to <b>oldest use</b>. The map points straight at the node, so moving it to the front changes just a few arrows."], none);
    for (const [t, i, x] of S) {
      const e = { ...x, now: i, got: t === "drop" ? i : i + 1 }, call = calls[i - 1];
      if (t === "miss") push(2, [`${call}: không có, trả về −1`, `${call}: missing, return −1`], ["Bảng băm không có khóa này. Danh sách giữ nguyên.", "The map does not have this key. The list stays as it is."], { ...e, k: -1, lines: [0, 1] });
      if (t === "hit") push(2, [`${call}: trả về ${num(x.v)}`, `${call}: return ${numE(x.v)}`], x.p ? [`Khóa ${num(x.k)} vừa được dùng: <b>đưa lên đầu</b>.`, `Key ${numE(x.k)} was just used: <b>move it to the front</b>.`] : [`Khóa ${num(x.k)} vốn đã ở đầu.`, `Key ${numE(x.k)} is already at the front.`], { ...e, lines: [0, 2, 3] });
      if (t === "set") push(2, [`${call}: đổi ${num(x.old)} thành ${num(x.v)}`, `${call}: change ${numE(x.old)} to ${numE(x.v)}`], [`Đã có khóa ${num(x.k)} nên không bỏ ai. Ghi cũng là dùng: nó đứng đầu.`, `Key ${numE(x.k)} exists, so nothing is dropped. Writing is using too: it goes first.`], { ...e, lines: [4, 5] });
      if (t === "drop") push(2, [`${call}: hết chỗ, bỏ khóa ${num(x.out)}`, `${call}: full, drop key ${numE(x.out)}`], ["Nút ở <b>cuối danh sách</b> là khóa lâu nhất chưa dùng. Xóa cả trong bảng băm.", "The node at the <b>end of the list</b> is the least recently used. Delete it from the map too."], { ...e, lines: [4, 6] });
      if (t === "add") push(2, [`${call}: thêm vào đầu`, `${call}: add at the front`], [`Nút mới đứng đầu danh sách, bảng băm nhớ chỗ của khóa ${num(x.k)}.`, `The new node goes first, and the map remembers where key ${numE(x.k)} is.`], { ...e, lines: [4, 7] });
    }
    if (!toy) push(2, ["Chạy hết các lệnh", "Run all the calls"], [`${num(ops.length - 1)} lệnh.`, `${numE(ops.length - 1)} calls.`], { ...none, lines: [0, 1, 2, 3, 4, 5, 6, 7] });
    const last = toy ? { ...keep(), now: -1, got: ops.length } : none;
    end([`Các lần get: <b>${shown || "không có"}</b>.`, `The get calls: <b>${shown || "none"}</b>.`], ["Mỗi lệnh <b>O(1)</b>. Bộ nhớ O(sức chứa).", "<b>O(1)</b> per call. Memory O(capacity)."], ["Cần vừa <b>tìm nhanh</b> vừa <b>giữ thứ tự</b>? Ghép hai cấu trúc, mỗi cái lo một việc. Bài 460 nâng lên thành LFU.", "Need <b>fast lookup</b> and <b>an order</b>? Join two structures, one job each. Problem 460 takes this on to LFU."], last);
    return { answer, steps, cap, calls, toy };
  },

  draw(st, g, { cap, calls, toy, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    if (!toy) note("b", ["(nhiều lệnh quá, không vẽ)", "(too many calls to draw)"]); else {
      chips("c", calls.map((t, i) => t + (i + 1 < st.got && answer[i + 1] !== null ? " → " + String(answer[i + 1]).replace("-", "−") : "")), (v, i) => (i + 1 === st.now ? (st.wrong ? "red#" : "g1#") : i + 1 < st.now ? "line" : "soft"), { size: 12.5, h: 26, min: 84 });
      y += 4;
      const n = cap + 2, p = Math.min(104, (W - 8) / n), w0 = p - 22, X = (i) => W / 2 + (i - (n - 1) / 2) * p, yl = y + 38, ym = yl + 82, m = st.q.length;
      g.text("new", X(0) - w0 / 2, y + 7, ["mới dùng", "newest"], { size: 13, a: "start", c: "g2", bold: true }); g.text("old", X(n - 1) + w0 / 2, y + 7, ["lâu chưa dùng", "oldest"], { size: 13, a: "end", c: "red", bold: true });
      g.box("H", X(0), yl, w0, 32, { t: "head", size: 13, c: "line", r: 6, dash: true }); g.box("T", X(n - 1), yl, w0, 32, { t: "tail", size: 13, c: "line", r: 6, dash: true });
      const pos = st.q.map((_, i) => X(i + 1)), all = [X(0), ...pos, X(n - 1)], ids = ["H", ...st.q.map((z) => z[0])];
      all.slice(1).forEach((b, i) => { const a = all[i], u = w0 / 2 + 2; g.line("f" + ids[i], a + u, yl - 5, b - u, yl - 5, { arrow: true, c: "soft" }); g.line("b" + ids[i], b - u, yl + 6, a + u, yl + 6, { arrow: true, c: "soft" }); });
      st.q.forEach(([k, v], i) => { const c = st.out === k ? "red" : st.k === k ? "g1" : "g0", t = k + ": " + v; g.box("k" + k, X(i + 1), yl, w0, 32, { t, size: Math.min(15, w0 / t.length * 1.7), bold: true, r: 6, c, ink: "ink", fill: "tint", on: st.k === k }); });
      g.text("mp", W / 2, ym + 27, ["bảng băm: khóa → nút", "hash map: key → node"], { size: 13 });
      st.map.forEach((k, i) => { const x = W / 2 + (i - (st.map.length - 1) / 2) * Math.min(64, p), j = st.q.findIndex((z) => z[0] === k), c = st.out === k ? "red" : st.k === k ? "g1" : "g3"; g.box("m" + k, x, ym, 32, 28, { t: String(k), size: 15, bold: true, r: 14, c, ink: "ink", fill: "tint" }); g.line("ml" + k, x, ym - 15, X(j + 1), yl + 19, { arrow: true, c, w: 1.8, dash: true }); });
      y = ym + 40;
    }
    g.text("floor", 0, y, "");
  },
};
