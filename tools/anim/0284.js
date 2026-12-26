const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 284, Peeking Iterator. Stay exactly one item ahead of the source and keep that item in a buffer. Peeking reads the buffer, next hands it out and refills it, and hasNext asks whether it is full. Viewers play, pause, step or scrub, switch language, change speed and try random sources of 2 to 6 numbers and up to eight commands.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["PeekingIterator", "peek", "next", "hasNext", "peek", "peek", "next", "next", "hasNext"], [[[4, 7, 2]], [], [], [], [], [], [], [], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["PeekingIterator", "next", "peek", "next", "next", "hasNext"], [[[1, 2, 3]], [], [], [], [], []]] },
    ex1: { name: ["Chỉ một phần tử", "A single item"], input: [["PeekingIterator", "hasNext", "peek", "next", "hasNext"], [[[5]], [], [], [], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    const A = arr(r(2, 6), () => r(1, 20)), o = ["PeekingIterator"], a = [[A]]; let k = A.length; for (let q = r(4, 8); q--;) { const w = k ? ["next", "peek", "next", "hasNext"][r(0, 3)] : "hasNext"; o.push(w); a.push([]); if (w === "next") k--; } return [o, a];
  },
  code: [
    ["khởi tạo:     đọc sẵn phần tử đầu vào ô đệm", "set up:     read the first item into the buffer"],
    ["peek():     trả về ô đệm,     không đụng tới nguồn", "peek():     return the buffer,     do not touch the source"],
    ["hasNext():     ô đệm có gì không?", "hasNext():     is there anything in the buffer?"],
    ["next():     lấy giá trị trong ô đệm ra", "next():     take the value out of the buffer"],
    ["    nguồn còn thì đọc tiếp vào ô đệm,     hết thì để trống", "    refill it from the source,     or leave it empty"],
    ["    trả về giá trị vừa lấy", "    return the value taken out"],
  ],

  record([ops0, args0]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const A = args0[0][0], n = A.length, ops = ops0.slice(1), S = []; let bf = 0, z = 0, bad = null; const answer = [null]; ops.forEach((o, q) => { let v; if (o === "peek") v = A[bf]; else if (o === "next") v = A[bf++]; else if (o === "hasNext") v = bf < n; else v = null; const w = o === "hasNext" ? z < n : A[z++]; if (bad == null && o !== "hasNext" && w !== v) bad = [q, w, v]; answer.push(v); S.push({ o, v, b: bf }); }); const sm = n <= 8 && ops.length <= 10 && ops.every((o) => ["peek", "next", "hasNext"].includes(o)), tx = (v) => String(v), fp = ops.indexOf("peek");
    push(0, ["Thêm lệnh nhìn trước cho một nguồn số", "Add a look-ahead to a source of numbers"], ["Nguồn chỉ cho <b>đọc phần tử kế tiếp</b> hoặc hỏi còn không, đọc rồi thì <b>không trả lại được</b>. Cần thêm <b>peek()</b>: xem phần tử kế tiếp mà không lấy nó đi.", "The source can only <b>read its next item</b> or say whether any are left, and a read <b>cannot be undone</b>. Add <b>peek()</b>: see the next item without taking it."], { b: -1, k: 0 });
    push(0, ["Kết quả của từng lệnh", "The result of each command"], ["Các lệnh chạy từ trái sang phải.", "The commands run from left to right."], { b: -1, k: ops.length });
    push(1, ["peek() cứ đọc thẳng từ nguồn?", "Let peek() read from the source?"], bad ? [`Phần tử bị <b>lấy mất</b>. Lệnh thứ ${num(bad[0] + 1)}, ${ops[bad[0]]}(), sẽ ra ${bad[1] === undefined ? "<b>hết nguồn</b>" : `<b>${num(bad[1])}</b>`} thay vì ${num(bad[2])}.`, `The item is <b>gone</b>. Command ${numE(bad[0] + 1)}, ${ops[bad[0]]}(), would find ${bad[1] === undefined ? "<b>nothing left</b>" : `<b>${numE(bad[1])}</b>`} instead of ${numE(bad[2])}.`] : ["Phần tử sẽ bị <b>lấy mất</b>: lệnh next() ngay sau trả về phần tử khác.", "The item would be <b>gone</b>: the next() right after it returns a different one."], { b: -1, k: 0, bd: bad ? bad[0] : -1 });
    push(2, ["Luôn đọc trước đúng một phần tử", "Always read exactly one item ahead"], [`Ngay lúc khởi tạo, đọc <b>${num(A[0])}</b> vào ô đệm. Từ đó mọi lệnh chỉ nhìn vào ô đệm.`, `Right at the start, read <b>${numE(A[0])}</b> into the buffer. From then on every command looks at the buffer.`], { b: 0, k: 0, lines: [0] });
    if (sm) S.forEach((s, q) => push(2, [`${s.o}() → ${tx(s.v)}`, `${s.o}() → ${tx(s.v)}`], s.o === "peek" ? ["Đọc ô đệm, <b>không thay đổi gì</b>. Gọi bao nhiêu lần cũng vậy.", "Read the buffer, <b>nothing changes</b>, however often it is called."] : s.o === "hasNext" ? [s.v ? "Ô đệm <b>có</b> phần tử." : "Ô đệm <b>trống</b>: đã hết.", s.v ? "The buffer <b>holds</b> an item." : "The buffer is <b>empty</b>: nothing is left."] : [s.b < n ? `Trả ${num(s.v)} ra, rồi đọc tiếp <b>${num(A[s.b])}</b> vào ô đệm.` : `Trả ${num(s.v)} ra. Nguồn đã hết nên ô đệm để trống.`, s.b < n ? `Hand out ${numE(s.v)}, then read <b>${numE(A[s.b])}</b> into the buffer.` : `Hand out ${numE(s.v)}. The source is empty, so the buffer stays empty.`], { b: s.b, k: q + 1, at: q, pk: s.o !== "next", lines: s.o === "peek" ? [1] : s.o === "hasNext" ? [2] : [3, 4, 5] })); else push(2, ["Chạy các lệnh", "Run the commands"], [`${num(ops.length)} lệnh.`, `${numE(ops.length)} commands.`], { b: 0, k: 0, lines: [1, 2, 3, 4, 5] });
    end(["Mọi lệnh đã trả lời.", "Every command is answered."], ["Mỗi lệnh vài bước: <b>O(1)</b>, chỉ nhớ thêm một phần tử.", "Each command takes a few steps: <b>O(1)</b>, remembering one extra item."], ["Chọn một <b>quy ước luôn đúng</b> (luôn đi trước một phần tử) thì mọi lệnh đều đơn giản.", "Choose a <b>rule that always holds</b> (one item ahead) and every command becomes simple."], { b: S.length ? S.at(-1).b : 0, k: ops.length });
    return { answer, steps, A, S, n, sm, as: S.map((s) => tx(s.v)).slice(0, 10).join(", "), answer };
  },

  draw(st, g, { A, S, n, sm, as }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều để vẽ)", "(too much to draw)"]); else { const sw = 66, cw = Math.min(50, (W - sw - 4) / n), x0 = (W - sw - n * cw) / 2 + sw, X = (i) => x0 + (i + 0.5) * cw, y1 = y + 20, y2 = y1 + 56, y3 = y2 + 56, bx = x0 + (n * cw) / 2, B = st.b; [[y1, ["nguồn", "source"]], [y2, ["ô đệm", "buffer"]], [y3, ["đã trả ra", "handed out"]]].forEach(([yy, t], q) => g.text("l" + q, x0 - 6, yy, g.t(t), { size: 12.5, c: "soft", a: "end" })); for (let i = 0; i < n; i++) g.box("s" + i, X(i), y1, cw - 6, 34, { t: "", r: 6, c: "line", fill: "none", dash: true, layer: 0 }); g.box("bf", bx, y2, 56, 42, { t: "", r: 8, c: st.pk ? "g1" : "g0", fill: "none", on: true, layer: 0 }); A.forEach((v, i) => { const wh = B < 0 || i > B ? 0 : i === B ? 1 : 2; g.box("v" + i, wh === 1 ? bx : X(i), wh ? (wh === 1 ? y2 : y3) : y1, wh === 1 ? 44 : cw - 6, wh === 1 ? 32 : 34, { t: String(v), size: 17, bold: true, r: 6, c: wh === 1 ? (st.pk ? "g1" : "g0") : wh ? "g2" : "ink", fill: wh === 1 ? "solid" : "tint" }); }); y = y3 + 34; chips("c", S.map((s, q) => s.o + (q < st.k ? " → " + s.v : "")), (v, i) => (st.at === i ? "g1#" : st.bd === i ? "red" : i < st.k ? "g2" : "soft"), { size: 13, h: 27 }); }
    if (st.done) ans([as || "–", as || "–"]);
    g.text("floor", 0, y, "");
  },
};
