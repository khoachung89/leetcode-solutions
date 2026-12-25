const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1845, Seat Reservation Manager. Seats never handed out form one run described by a single number. Only returned seats need a heap, and they always come before that run. Viewers play, pause, step or scrub, switch language, change speed and try random calls to a small hall.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["SeatManager", "reserve", "reserve", "reserve", "reserve", "unreserve", "unreserve", "reserve", "reserve", "reserve"], [[6], [], [], [], [], [3], [1], [], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["SeatManager", "reserve", "reserve", "unreserve", "reserve", "reserve", "reserve", "reserve", "unreserve"], [[5], [], [], [2], [], [], [], [], [5]]] },
    ex1: { name: ["Một ghế duy nhất", "A single seat"], input: [["SeatManager", "reserve", "unreserve", "reserve"], [[1], [], [1], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(1, 8), o = ["SeatManager"], a = [[n]], u = new Set(); for (let q = r(2, 9); q--;) { if (u.size && (u.size === n || !r(0, 2))) { const L = [...u], x = L[r(0, L.length - 1)]; u.delete(x); o.push("unreserve"); a.push([x]); } else { let x = 1; while (u.has(x)) x++; u.add(x); o.push("reserve"); a.push([]); } } return [o, a];
  },
  code: [
    ["khởi tạo:     kế = 1,     đã trả = hàng đợi ưu tiên rỗng", "setup:     next = 1,     returned = empty heap"],
    ["reserve():     đã trả còn ghế:     lấy ghế nhỏ nhất trong đó", "reserve():     returned not empty:     take its smallest seat"],
    ["    còn không:     lấy ghế “kế”,     kế + 1", "    otherwise:     take seat “next”,     next + 1"],
    ["unreserve(x):     thêm x vào đã trả", "unreserve(x):     add x to returned"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = args[0][0], sm = n <= 12, answer = [null], log = []; let nx = 1; const fr = [], tk = new Set(); let mxf = 0; for (let q = 1; q < ops.length; q++) { if (ops[q] === "reserve") { let x, bk = false; if (fr.length) { fr.sort((a, b) => a - b); x = fr.shift(); bk = true; } else x = nx++; tk.add(x); answer.push(x); if (log.length < 14) log.push({ op: 0, x, bk, nx, fr: fr.slice(), tk: [...tk] }); } else { const x = args[q][0]; fr.push(x); fr.sort((a, b) => a - b); tk.delete(x); answer.push(null); if (log.length < 14) log.push({ op: 1, x, nx, fr: fr.slice(), tk: [...tk] }); } } const cs = answer.filter((v) => v != null), end0 = { nx, fr: fr.slice(), tk: [...tk] };
    push(0, ["Luôn giao ghế trống nhỏ nhất", "Always give the smallest free seat"], [`Có <b>${num(n)}</b> ghế. <b>reserve()</b> giao ghế trống có số nhỏ nhất, <b>unreserve(x)</b> trả lại ghế x.`, `There are <b>${numE(n)}</b> seat${es(n)}. <b>reserve()</b> hands out the smallest free one, <b>unreserve(x)</b> returns seat x.`], { nx: 1, fr: [], tk: [] });
    push(0, ["Các ghế được giao", "The seats handed out"], [cs.length && cs.length <= 12 ? `Lần lượt: ${cs.join(", ")}.` : `${num(cs.length)} lần đặt chỗ.`, cs.length && cs.length <= 12 ? `In order: ${cs.join(", ")}.` : `${numE(cs.length)} reservation${es(cs.length)}.`], end0);
    push(1, ["Dò từ ghế 1 mỗi lần?", "Scan from seat 1 every time?"], ["Với 10⁵ ghế và 10⁵ lệnh thì có thể tới <b>10 tỉ</b> bước. Cho cả n ghế vào hàng đợi ưu tiên thì nhanh, nhưng <b>tốn công khởi tạo</b>.", "With 10⁵ seats and 10⁵ calls that is up to <b>10 billion</b> steps. A heap of all n seats is quick, but <b>costly to set up</b>."], { nx: 1, fr: [], tk: [] });
    push(2, ["Hai loại ghế trống", "Two kinds of free seats"], ["Ghế <b>chưa từng giao</b> nằm liền nhau từ “kế” tới n: một con số là đủ. Ghế <b>đã trả</b> thì rải rác, cần hàng đợi ưu tiên.", "Seats <b>never given</b> run from “next” to n: one number is enough. <b>Returned</b> seats are scattered and need a heap."], { nx: 1, fr: [], tk: [], lines: [0] });
    if (sm) log.forEach((l) => push(2, l.op ? [`unreserve(${l.x})`, `unreserve(${l.x})`] : [`reserve() → ${l.x}`, `reserve() → ${l.x}`], l.op ? [`Ghế ${l.x} vào nhóm đã trả. Nó <b>luôn nhỏ hơn “kế”</b>.`, `Seat ${l.x} joins the returned ones. It is <b>always below “next”</b>.`] : l.bk ? [`Có ghế đã trả: lấy số nhỏ nhất, <b>${l.x}</b>. Khỏi cần so với “kế”.`, `There are returned seats: take the smallest, <b>${l.x}</b>. No need to compare with “next”.`] : [`Không có ghế nào được trả: lấy ghế mới <b>${l.x}</b>.`, `No returned seat: take the new one, <b>${l.x}</b>.`], { nx: l.nx, fr: l.fr, tk: l.tk, x: l.x, op: l.op, lines: l.op ? [3] : l.bk ? [1] : [1, 2] })); else push(2, ["Mỗi lệnh một thao tác", "One operation per call"], ["Lấy hoặc thêm vào hàng đợi.", "Pop from or push to the heap."], { ...end0, lines: [1, 2, 3] });
    end([cs.length && cs.length <= 12 ? `Các ghế: <b>${cs.join(", ")}</b>.` : "Đã xử lý mọi lệnh.", cs.length && cs.length <= 12 ? `The seats: <b>${cs.join(", ")}</b>.` : "Every call is handled."], ["Khởi tạo <b>O(1)</b>. Mỗi lệnh O(log q), với q là số ghế đã trả.", "Setup <b>O(1)</b>. Each call O(log q), q being the returned seats."], ["Phần <b>chưa đụng tới</b> chỉ cần một con trỏ, phần đã xáo trộn mới cần cấu trúc dữ liệu.", "The <b>untouched part</b> needs just a pointer; only the shuffled part needs a structure."], { ...end0, lines: [3] });
    return { answer, steps, n, sm, cs: cs.length && cs.length <= 12 ? cs.join(", ") : "✓", answer };
  },

  draw(st, g, { n, sm, cs }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều ghế để vẽ)", "(too many seats to draw)"]); else { const u = Math.min(48, (W - 12) / Math.min(n, 6)), per = Math.min(n, W > 600 ? 12 : 6), rows = Math.ceil(n / per), y0 = y + 12; for (let i = 1; i <= n; i++) { const r = Math.floor((i - 1) / per), c = (i - 1) % per, k = Math.min(per, n - r * per), x = W / 2 + (c - (per - 1) / 2) * u, yy = y0 + r * 58 + 24, tk = st.tk.includes(i), fr = st.fr.includes(i), now = st.x === i; g.box("s" + i, x, yy, u - 8, 40, { t: String(i), size: 18, bold: true, r: 8, c: now ? "g1" : tk ? "soft" : fr ? "g2" : i >= st.nx ? "g0" : "line", fill: tk ? (now ? "solid" : "tint") : fr ? "tint" : "pane", on: now }); if (i === st.nx) g.text("nx", x, yy + 30, ["▲ kế", "▲ next"], { size: 13, bold: true, c: "g0" }); } y = y0 + rows * 58 + 8; chips("f", [[`đã trả: ${st.fr.length ? st.fr.join(", ") : "không"}`, `returned: ${st.fr.length ? st.fr.join(", ") : "none"}`], st.nx <= n ? [`kế: ${st.nx}`, `next: ${st.nx}`] : ["hết ghế mới", "no new seats"]], (v, i) => (i ? "g0" : "g2"), { size: 14, h: 28 }); }
    if (st.done) ans(cs);
    g.text("floor", 0, y, "");
  },
};
