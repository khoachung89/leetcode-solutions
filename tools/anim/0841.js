const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 841, Keys and Rooms. A key in room r for room k is just an arrow from r to k. So the question is whether every room can be reached from room 0; keys are never used up, so one sweep is enough. Viewers play, pause, step or scrub, switch language, change speed and try random two to eight rooms.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [[[2, 4], [3], [5], [6], [2], [1, 0], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [[[1], [2], [3], []]] },
    ex1: { name: ["Phòng chỉ mở được từ bên trong", "A room opened only from inside"], input: [[[1, 3], [3, 0, 1], [2], [0]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const n = r(2, 8); return [arr(n, () => { const s = new Set(); for (let q = r(0, 3); q--;) s.add(r(0, n - 1)); return [...s]; })];
  },
  code: [
    ["đã mở = { 0 },     chờ vào = [0]", "opened = { 0 },     to visit = [0]"],
    ["chừng nào còn phòng chờ vào:", "while there are rooms to visit:"],
    ["    lấy một phòng ra,     nhặt hết chìa trong đó", "take one out,     pick up all its keys"],
    ["        chìa mở phòng mới:     đánh dấu đã mở,     thêm vào danh sách chờ", "        a key for a new room:     mark it opened,     add it to the list"],
    ["trả về số phòng đã mở = n", "return number opened = n"],
  ],

  record([R]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = R.length, sn = new Set([0]), st = [0], S = [], sm = n <= 9 && R.every((x) => x.length <= 5), sr = []; while (st.length) { const r = st.pop(), nw = [], od = []; for (const k of R[r]) if (sn.has(k)) od.push(k); else { sn.add(k); nw.push(k); st.push(k); } sr.push(r); if (sm) S.push({ r, nw, od, op: [...sn], st: [...st], vs: [...sr] }); } const answer = sn.size === n, o1 = new Set([0]), v1 = []; for (let r = 0; r < n; r++) if (o1.has(r)) { v1.push(r); R[r].forEach((k) => o1.add(k)); } const mis = R.map((_, i) => i).filter((i) => !sn.has(i)), nk = R.reduce((a, x) => a + x.length, 0), id = [...sn];
    push(0, ["Vào được mọi phòng không?", "Can every room be entered?"], [`Có ${num(n)} phòng, chỉ <b>phòng 0</b> mở sẵn. Trong mỗi phòng có vài chìa khóa, mỗi chìa mở đúng một phòng. Có vào được tất cả không?`, `There are ${numE(n)} rooms and only <b>room 0</b> is open. Each room holds some keys, each key opens one room. Can you enter them all?`], { op: [0], vs: [] });
    push(0, answer ? ["Được", "Yes"] : ["Không được", "No"], answer ? ["Mọi phòng cuối cùng đều mở ra.", "Every room opens in the end."] : [`${mis.length === 1 ? "Phòng" : "Các phòng"} ${mis.slice(0, 8).join(", ")}${mis.length > 8 ? ", …" : ""} không bao giờ có chìa.`, `No key ever turns up for room${es(mis.length)} ${mis.slice(0, 8).join(", ")}${mis.length > 8 ? ", …" : ""}.`], { op: id, vs: id, fin: 1 });
    push(1, ["Đi một lượt từ phòng 0, 1, 2, …?", "Go once through rooms 0, 1, 2, …?"], v1.length < sn.size ? [`Gặp phòng còn khóa thì bỏ qua, nên chỉ vào được <b>${num(v1.length)}</b> phòng. Chìa của phòng bị bỏ qua có khi <b>nằm ở phòng sau</b>. Còn lặp lại nhiều lượt thì tốn công.`, `Locked rooms are skipped, so you enter just <b>${numE(v1.length)}</b>. The key of a skipped room may <b>lie in a later one</b>. Repeating the walk is a waste.`] : ["Ở đây thì đủ, nhưng chìa của một phòng bị bỏ qua có khi <b>nằm ở phòng sau</b>. Còn lặp lại nhiều lượt thì tốn công.", "Enough here, but the key of a skipped room may <b>lie in a later one</b>. Repeating the walk is a waste."], { op: v1, vs: v1 });
    push(2, ["Chìa khóa là một mũi tên", "A key is an arrow"], ["Chìa của phòng k nằm trong phòng r: có <b>mũi tên r → k</b>. Câu hỏi thành: <b>từ phòng 0 đi tới được mọi phòng không?</b> Chìa không bao giờ mất, nên thứ tự nào cũng được.", "A key for k lying in r is an <b>arrow r → k</b>. The question becomes: <b>can every room be reached from room 0?</b> Keys are never lost, so any order works."], { op: [0], st: [0], vs: [], lines: [0] });
    if (sm) S.forEach((t) => push(2, t.nw.length ? [`Phòng ${t.r}: mở thêm ${t.nw.join(", ")}`, `Room ${t.r}: opens ${t.nw.join(", ")}`] : [`Phòng ${t.r}: không mở thêm gì`, `Room ${t.r}: opens nothing new`], [`${!R[t.r].length ? "Phòng này không có chìa nào. " : t.od.length ? `Chìa ${t.od.join(", ")} là của phòng đã mở rồi. ` : ""}Đã mở <b>${t.op.length}</b> trên ${n} phòng.`, `${!R[t.r].length ? "This room has no keys. " : t.od.length ? `The key${es(t.od.length)} ${t.od.join(", ")} fit${t.od.length === 1 ? "s" : ""} rooms already open. ` : ""}<b>${t.op.length}</b> of ${n} rooms opened.`], { r: t.r, nw: t.nw, op: t.op, st: t.st, vs: t.vs, lines: t.nw.length ? [1, 2, 3] : [1, 2] })); else push(2, ["Lần theo các chìa", "Follow the keys"], [`${num(nk)} chìa, mở được ${num(sn.size)} phòng.`, `${numE(nk)} keys, ${numE(sn.size)} rooms opened.`], { op: [0], vs: [], lines: [1, 2, 3] });
    end(answer ? [`<b>true</b>: vào được cả ${num(n)} phòng.`, `<b>true</b>: all ${numE(n)} rooms.`] : [`<b>false</b>: chỉ vào được ${num(sn.size)} trên ${num(n)} phòng.`, `<b>false</b>: only ${numE(sn.size)} of ${numE(n)} rooms.`], ["Mỗi phòng vào một lần, mỗi chìa nhìn một lần: <b>O(n + số chìa)</b>.", "Each room is entered once, each key seen once: <b>O(n + keys)</b>."], ["Bỏ câu chuyện đi, tìm <b>đỉnh và mũi tên</b>. \"Tới được hết không\" là một lần duyệt đồ thị.", "Strip the story and find <b>nodes and arrows</b>. \"Can all be reached\" is one graph sweep."], { op: id, vs: id, fin: 1 });
    return { answer, steps, R: sm ? R : [], n, sm, answer };
  },

  draw(st, g, { R, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(quá nhiều phòng để vẽ)", "(too many rooms to draw)"]); else { const per = n <= 4 ? n : Math.ceil(n / 2), rows = Math.ceil(n / per), cw = Math.min(96, (W - 12) / per), ch = 84, op = new Set(st.op), vs = new Set(st.vs), nw = new Set(st.nw || []); R.forEach((ks, i) => { const a = Math.floor(i / per), m = Math.min(per, n - a * per), cx = W / 2 + ((i % per) - (m - 1) / 2) * cw, cy = y + ch / 2 + a * (ch + 8), o = op.has(i), v = vs.has(i), cur = st.r === i, N = nw.has(i), c = cur ? "g1" : N ? "g0" : v ? "g2" : o ? "g0" : st.fin ? "red" : "soft"; g.box("b" + i, cx, cy, cw - 7, ch, { r: 9, c, fill: o ? "tint" : "pane", dash: !o, on: cur || N, layer: 0 }); g.text("r" + i, cx, cy - 26, [`phòng ${i}`, `room ${i}`], { size: 12.5, bold: true, c }); const w = Math.min(24, (cw - 14) / Math.min(3, Math.max(1, ks.length))); ks.forEach((k, j) => { const q = Math.floor(j / 3), mm = Math.min(3, ks.length - q * 3); g.box("k" + i + "_" + j, cx + ((j % 3) - (mm - 1) / 2) * w, cy + (ks.length > 3 ? -2 + q * 25 : 8), w - 3, 22, { t: String(k), size: 13, bold: true, r: 5, c: v ? (cur && N ? "g1" : cur && nw.has(k) ? "g0" : "soft") : "g3", fill: v && !(cur && nw.has(k)) ? "pane" : "tint", on: cur && nw.has(k) }); }); if (!ks.length) g.text("e" + i, cx, cy + 8, ["trống", "empty"], { size: 12, c: "soft" }); }); y += rows * (ch + 8) + 4; note("st", st.st ? (st.st.length ? [`chờ vào: ${st.st.join(", ")}`, `to visit: ${st.st.join(", ")}`] : ["không còn phòng nào chờ vào", "no rooms left to visit"]) : ["ô nhỏ: chìa khóa, viền đứt: còn khóa", "small boxes: keys, dashed: locked"], { size: 13, c: "soft" }); }
    if (st.done) ans(answer ? ["true: vào được hết", "true: all reached"] : ["false: không vào hết được", "false: not all reached"]);
    g.text("floor", 0, y, "");
  },
};
