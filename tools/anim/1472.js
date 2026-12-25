const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1472, Design Browser History. The history is one straight list with a finger on the current page. Going back or forward just moves the finger, clamped at both ends; a visit writes right after the finger and declares that spot the new end. Viewers play, pause, step or scrub, switch language, change speed and try random browsing calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["BrowserHistory", "visit", "visit", "visit", "back", "visit", "forward", "back"], [["home"], ["news"], ["maps"], ["shop"], [2], ["mail"], [5], [9]]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["BrowserHistory", "visit", "visit", "visit", "back", "back", "forward", "visit", "forward", "back", "back"], [["leetcode.com"], ["google.com"], ["facebook.com"], ["youtube.com"], [1], [1], [1], ["linkedin.com"], [2], [2], [7]]] },
    ex1: { name: ["Chỉ lùi và tiến", "Only back and forward"], input: [["BrowserHistory", "back", "visit", "back", "forward"], [["home"], [3], ["news"], [1], [1]]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const w = ["news", "maps", "shop", "mail", "music", "games"], o = ["BrowserHistory"], a = [["home"]]; for (let q = r(2, 9); q--;) { const z = r(0, 3); if (z < 2) { o.push("visit"); a.push([w[r(0, 5)]]); } else { o.push(z === 2 ? "back" : "forward"); a.push([r(1, 4)]); } } return [o, a];
  },
  code: [
    ["trang = [trang chủ],     đang = 0,     cuối = 0", "pages = [homepage],     cur = 0,     last = 0"],
    ["visit(url):     đang + 1,     trang[đang] = url,     cuối = đang", "visit(url):     cur + 1,     pages[cur] = url,     last = cur"],
    ["back(s):     đang = max(0,   đang − s),     trả về trang[đang]", "back(s):     cur = max(0,   cur − s),     return pages[cur]"],
    ["forward(s):     đang = min(cuối,   đang + s),     trả về trang[đang]", "forward(s):     cur = min(last,   cur + s),     return pages[cur]"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const P = [args[0][0]], answer = [null], T = []; let c = 0, e = 0; for (let q = 1; q < ops.length; q++) { const x = args[q][0], c0 = c, e0 = e; if (ops[q] === "visit") { c++; P[c] = x; e = c; answer.push(null); T.push({ op: "visit", x, c0, c, e, e0, P: [...P] }); } else { c = ops[q] === "back" ? Math.max(0, c - x) : Math.min(e, c + x); answer.push(P[c]); T.push({ op: ops[q], x, c0, c, e, e0, P: [...P] }); } } const mx = P.length, sm = mx <= 7 && T.length <= 12 && [args[0][0], ...T.filter((t) => t.op === "visit").map((t) => t.x)].every((v) => v.length <= 15), rs = answer.filter((v) => v !== null), L = T.length ? T[T.length - 1] : { P, c, e }, txt = rs.join(", "), sh = sm && rs.length && txt.length < 60;
    push(0, ["Lịch sử của một tab trình duyệt", "The history of one browser tab"], ["<b>visit</b> mở trang mới và <b>xoá mọi trang phía trước</b>. <b>back</b>, <b>forward</b> đi lùi, đi tới nhiều nhất chừng đó bước rồi cho biết đang ở trang nào.", "<b>visit</b> opens a page and <b>wipes all forward pages</b>. <b>back</b> and <b>forward</b> move at most that many steps and tell which page you are on."], { P: [args[0][0]], c: 0, e: 0 });
    push(0, [sh ? "Các câu trả lời" : `Có ${num(rs.length)} câu trả lời`, sh ? "The answers" : `${numE(rs.length)} answer${es(rs.length)}`], [sh ? `<b>${txt}</b>` : "Mỗi lần lùi hoặc tới cho một câu trả lời.", sh ? `<b>${txt}</b>` : "One for each back or forward."], { P: [args[0][0]], c: 0, e: 0 });
    push(1, ["Đi từng bước một?", "Walk one step at a time?"], ["Dùng hai ngăn xếp hay danh sách liên kết thì lùi 100 bước phải <b>chuyển 100 trang</b>.", "With two stacks or a linked list, going back 100 steps <b>moves 100 pages</b>."], { P: [args[0][0]], c: 0, e: 0 });
    push(2, ["Một dãy thẳng và một con trỏ", "A straight list and a finger"], ["Để các trang trong mảng thì đi s bước chỉ là <b>cộng trừ chỉ số</b>. Nhớ thêm chỗ <b>cuối</b> còn hiệu lực.", "With the pages in an array, moving s steps is just <b>adding to an index</b>. Also keep where the valid part <b>ends</b>."], { P: [args[0][0]], c: 0, e: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.op === "visit" ? [`visit("${t.x}")`, `visit("${t.x}")`] : [`${t.op}(${t.x}) → ${t.P[t.c]}`, `${t.op}(${t.x}) → ${t.P[t.c]}`], t.op === "visit" ? (t.e0 > t.c0 ? ["Ghi ngay sau trang đang xem. Các trang phía trước <b>không cần xoá thật</b>, chỉ dời chỗ cuối về đây.", "Write right after the current page. Forward pages <b>need no real deleting</b>: just move the end here."] : ["Ghi ngay sau trang đang xem, đó cũng là chỗ cuối mới.", "Write right after the current page; that is the new end too."]) : Math.abs(t.c - t.c0) < t.x ? [`Chỉ đi được ${Math.abs(t.c - t.c0)} bước thì đã tới ${t.op === "back" ? "trang đầu" : "chỗ cuối"}, dừng ở đó.`, `Only ${Math.abs(t.c - t.c0)} step${es(Math.abs(t.c - t.c0))} until the ${t.op === "back" ? "first page" : "end"}, so stop there.`] : [`Con trỏ nhảy thẳng ${t.x} chỗ.`, `The finger jumps ${t.x} place${es(t.x)} at once.`], { P: t.P, c: t.c, c0: t.c0, e: t.e, v: t.op === "visit", lines: [t.op === "visit" ? 1 : t.op === "back" ? 2 : 3] })); else push(2, ["Lần lượt từng lệnh", "Call by call"], ["Mỗi lệnh chỉ sửa một hai con số.", "Each call changes one or two numbers."], { P: [args[0][0]], c: 0, e: 0, lines: [1, 2, 3] });
    end([sh ? `<b>${txt}</b>` : `Đã trả lời ${num(rs.length)} lần.`, sh ? `<b>${txt}</b>` : `${numE(rs.length)} answer${es(rs.length)} given.`], ["Mỗi lệnh: <b>O(1)</b>.", "Each call: <b>O(1)</b>."], ["Muốn bỏ phần đuôi của một dãy? <b>Dời chỗ cuối</b> là đủ, dữ liệu cũ cứ để đó cho bị ghi đè.", "Dropping the tail of a list? <b>Moving the end</b> is enough; old data can stay until overwritten."], sm ? { P: L.P, c: L.c, e: L.e } : { P: [], c: 0, e: 0 });
    return { answer, steps, mx, sm, lastR: rs.length && sm ? rs[rs.length - 1] : "✓", answer };
  },

  draw(st, g, { mx, sm, lastR }) {
    const { W } = g;
    let y = 0;
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều lệnh để vẽ)", "(too many calls to draw)"]); else { const h = 36, bw = Math.min(170, W - 190), xc = W / 2 + 4, y0 = y + 4, Y = (i) => y0 + (i + 0.5) * h; for (let i = 0; i < mx; i++) { const has = i < st.P.length, old = has && i > st.e, cur = i === st.c; g.text("n" + i, xc - bw / 2 - 14, Y(i), String(i), { size: 13, c: "soft" }); g.box("p" + i, xc, Y(i), bw, h - 7, { t: has ? st.P[i] : "", size: 15, bold: cur, r: 7, c: !has ? "line" : cur ? "g1" : old ? "line" : "g0", fill: has && !old ? "tint" : "pane", dash: !has || old, dim: old, on: cur }); } g.text("cu", xc - bw / 2 - 30, Y(st.c), ["đang ▶", "cur ▶"], { size: 14, bold: true, c: "g1", a: "end" }); g.text("en", xc + bw / 2 + 8, Y(st.e), ["◀ cuối", "◀ last"], { size: 14, bold: true, c: "g2", a: "start" }); if (st.c0 != null && st.c0 !== st.c && !st.v) g.line("mv", xc + bw / 2 - 12, Y(st.c0), xc + bw / 2 - 12, Y(st.c) + (st.c > st.c0 ? -8 : 8), { c: "g1", w: 2.6, arrow: true, layer: 2 }); y = y0 + mx * h + 8; }
    if (st.done) ans(lastR);
    g.text("floor", 0, y, "");
  },
};
