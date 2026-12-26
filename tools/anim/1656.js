const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1656, Design an Ordered Stream. A pointer marks the smallest id not yet released. An insert releases something only when it fills that very slot. Viewers play, pause, step or scrub, switch language, change speed and try random 4 to 6 ids arriving in random order.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["OrderedStream", "insert", "insert", "insert", "insert", "insert"], [[5], [3, "ccccc"], [1, "aaaaa"], [2, "bbbbb"], [5, "eeeee"], [4, "ddddd"]]] },
    ex1: { name: ["Đến ngược thứ tự", "Arriving backwards"], input: [["OrderedStream", "insert", "insert", "insert", "insert"], [[4], [4, "ddddd"], [3, "ccccc"], [2, "bbbbb"], [1, "aaaaa"]]] },
    ex2: { name: ["Chỉ một giá trị", "A single value"], input: [["OrderedStream", "insert"], [[1], [1, "zzzzz"]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(4, 6), p = arr(n, (i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [p[i], p[j]] = [p[j], p[i]]; } return [["OrderedStream", ...p.map(() => "insert")], [[n], ...p.map((i) => [i, "abcdef"[i - 1].repeat(5)])]];
  },
  code: [
    "def __init__(n):",
    "    slots, ptr = [None] * (n + 1), 1",
    "def insert(idKey, value):",
    "    slots[idKey] = value",
    "    chunk = []",
    "    while ptr <= n and slots[ptr]:",
    "        chunk.append(slots[ptr])",
    "        ptr += 1",
    "    return chunk",
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = args[0][0], V = Array(n + 1).fill(null), answer = [null], S = []; let p = 1; for (let q = 1; q < ops.length; q++) { const [id, v] = args[q]; V[id] = v; const a = p, out = []; while (p <= n && V[p]) out.push(V[p++]); answer.push(out); S.push({ id, v, a, p, out, V: [...V] }); }
    { const seen = new Set(); let done = 0; args.slice(1).forEach(([id], q) => { seen.add(id); let m = 0; while (seen.has(m + 1)) m++; if (answer[q + 1].length !== m - done) throw new Error("differs from rescanning from 1"); done = m; }); } const toy = n <= 8, V0 = Array(n + 1).fill(null), Q = (o, s) => o.map((x) => x[0]).join(", "), w = S.find((e) => !e.out.length), big = S.reduce((a, b) => (b.out.length > a.out.length ? b : a), S[0]);
    push(0, ["Trả giá trị theo đúng thứ tự id", "Hand out values in id order"], [`Có ${num(n)} giá trị đến <b>lộn xộn</b>. Mỗi lần nhận, trả về đoạn dài nhất đã sẵn sàng, <b>không bỏ sót id nào</b>.`, `${numE(n)} value${es(n)} arrive <b>out of order</b>. After each one, return the longest run that is ready, <b>skipping no id</b>.`], { V: V0, p: 1, got: 0 });
    push(0, [`Lần nhiều nhất trả ${num(big.out.length)} giá trị`, `The biggest answer has ${numE(big.out.length)} value${es(big.out.length)}`], ["Có lần trả về rỗng, có lần trả nhiều giá trị cùng lúc. Trong hình chỉ ghi chữ đầu.", "Some answers are empty, some hold several values. The picture shows first letters only."], { V: V, p: n + 1, got: S.length });
    push(1, ["Nhận gì trả nấy?", "Return whatever just arrived?"], w ? [`Id <b>${num(w.id)}</b> tới khi id <b>${num(w.a)}</b> chưa có. Trả ngay là <b>sai thứ tự</b>: lần này phải trả về rỗng.`, `Id <b>${numE(w.id)}</b> arrives while id <b>${numE(w.a)}</b> is missing. Returning it now breaks the <b>order</b>: the answer must be empty.`] : ["Ở đây không sao, nhưng nếu một id nhỏ hơn chưa tới thì phải <b>chờ</b>.", "It does no harm here, but if a smaller id is still missing we must <b>wait</b>."], w ? { V: w.V, p: w.a, got: 0, now: w.id, red: true } : { V: V0, p: 1, got: 0 });
    push(1, ["Con trỏ ở id nhỏ nhất chưa trả", "A pointer at the smallest id not yet returned"], ["Chỉ khi <b>ô dưới con trỏ</b> được lấp thì mới có thứ để trả. Con trỏ chỉ <b>đi tới</b>, không quét lại từ 1.", "Something can be returned only when the <b>slot at the pointer</b> is filled. The pointer only <b>moves forward</b>; no rescan from 1."], { V: V0, p: 1, got: 0 });
    if (toy) { push(2, [`Tạo ${num(n)} ô trống`, `Create ${numE(n)} empty slot${es(n)}`], ["Con trỏ ở id 1.", "The pointer is at id 1."], { V: V0, p: 1, got: 0, lines: [0, 1] });
      S.forEach((e, q) => push(2, e.out.length ? [`Nhận id ${num(e.id)}: trả ${Q(e.out)}`, `Id ${numE(e.id)} arrives: return ${Q(e.out)}`] : [`Nhận id ${num(e.id)}: trả rỗng`, `Id ${numE(e.id)} arrives: return nothing`], e.out.length ? (e.p > n ? ["Con trỏ đi hết mảng.", "The pointer passes the end."] : [`Con trỏ đi từ ${num(e.a)} tới ${num(e.p)}, gặp ô trống thì dừng.`, `The pointer moves from ${numE(e.a)} to ${numE(e.p)} and stops at an empty slot.`]) : [`Ô ${num(e.a)} dưới con trỏ vẫn trống.`, `Slot ${numE(e.a)} at the pointer is still empty.`], { V: e.V, p: e.p, a: e.a, now: e.id, got: q + 1, lines: e.out.length ? [2, 3, 4, 5, 6, 7, 8] : [2, 3, 4, 5, 8] })); }
    else push(2, ["Nhận từng giá trị", "Take the values one by one"], [`${num(n)} giá trị.`, `${numE(n)} values.`], { V: V0, p: 1, got: 0, lines: [2, 3, 4, 5, 6, 7, 8] });
    end([`Trả đủ ${num(p - 1)} giá trị theo thứ tự.`, `${p === 2 ? "The value is" : `All ${numE(p - 1)} values are`} returned in order.`], [`Con trỏ đi tối đa n bước cho <b>mọi</b> lần gọi: trung bình <b>O(1)</b> mỗi lần.`, `The pointer takes at most n steps over <b>all</b> calls: <b>O(1)</b> per call on average.`], ["Chờ đủ rồi mới trả theo thứ tự? <b>Mảng theo id + con trỏ chỉ đi tới</b>. Gói tin trên mạng cũng được xếp lại như vậy.", "Must wait to deliver in order? Use an <b>array by id + a pointer that only advances</b>. Network packets are reordered this way too."], { V: V, p: n + 1, got: S.length });
    return { answer, steps, n, toy, outs: S.map((e) => e.out.map((x) => x[0]).join("")), ids: S.map((e) => e.id), total: p - 1 };
  },

  draw(st, g, { n, toy, outs, ids, total }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(nhiều ô quá, không vẽ)", "(too many slots to draw)"]); else {
      const N = Math.max(n, outs.length), c = Math.min(50, (W - 12) / (n + 1)), X = (i) => W / 2 + (i - (n + 2) / 2) * c;
      note("h", ["các ô theo id", "slots by id"], { size: 13 }); const Y = y + 20;
      for (let i = 1; i <= n; i++) { const v = st.V[i], out = i < st.p && v; g.box("s" + i, X(i), Y, c - 6, 38, { t: v ? v[0] : "", size: 18, bold: true, r: 7, ...look(!v ? "line~" : st.red && i === st.now ? "red#" : out ? (st.a !== undefined && i >= st.a ? "g2#" : "g2") : i === st.now ? "g1#" : "g0") }); g.text("i" + i, X(i), Y + 30, i, { size: 13 }); }
      g.line("p", X(st.p), Y + 60, X(st.p), Y + 42, { c: "g1", w: 2.6, arrow: true }); g.text("pt", X(st.p), Y + 70, "ptr", { size: 14, bold: true, c: "g1" }); y = Y + 88;
      note("h2", ["trả về sau mỗi lần nhận", "returned after each arrival"], { size: 13 }); const w = Math.min(58, (W - 6) / outs.length);
      outs.forEach((o, q) => { const x = W / 2 + (q - (outs.length - 1) / 2) * w, on = q < st.got; g.text("d" + q, x, y + 9, "id " + ids[q], { size: 13, bold: true, c: on ? "ink" : "soft" }); g.box("o" + q, x, y + 34, w - 6, 30, { t: on ? (o || "[ ]") : "", size: Math.min(15, (w - 10) / Math.max(2, o.length) * 1.5), bold: true, r: 6, ...look(!on ? "line~" : o ? (q === st.got - 1 && st.now ? "g2#" : "g2") : "g0") }); }); y += 56;
    }
    if (st.done) ans([`${total} giá trị, đúng thứ tự`, `${total} in order`]);
    g.text("floor", 0, y, "");
  },
};
