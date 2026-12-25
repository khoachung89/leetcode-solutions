const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2424, Longest Uploaded Prefix. The answer never goes down, so one pointer that only moves forward is enough. Early videos just wait; when the missing one arrives, the pointer runs past everything that was waiting. Viewers play, pause, step or scrub, switch language, change speed and try random calls.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: [["LUPrefix", "upload", "longest", "upload", "upload", "longest", "upload", "upload", "longest", "upload", "longest"], [[7], [4], [], [1], [2], [], [6], [5], [], [3], []]] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: [["LUPrefix", "upload", "longest", "upload", "longest", "upload", "longest"], [[4], [3], [], [1], [], [2], []]] },
    ex1: { name: ["Video 1 tới sau cùng", "Video 1 comes last"], input: [["LUPrefix", "upload", "upload", "longest", "upload", "longest"], [[3], [3], [2], [], [1], []]] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const n = r(3, 9), v = Array.from({ length: n }, (_, i) => i + 1); for (let i = n - 1; i > 0; i--) { const j = r(0, i); [v[i], v[j]] = [v[j], v[i]]; } const o = ["LUPrefix"], a = [[n]], c = r(Math.ceil(n / 2), n); for (let i = 0; i < c; i++) { o.push("upload"); a.push([v[i]]); if (r(0, 9) < 5 || i === c - 1) { o.push("longest"); a.push([]); } } return [o, a];
  },
  code: [
    ["khởi tạo:   chưa có video nào,     dài = 0", "start:   no video yet,     len = 0"],
    ["upload(v):", "upload(v):"],
    ["    đánh dấu v đã có", "    mark v as present"],
    ["    chừng nào video dài + 1 đã có:   dài += 1", "    while video len + 1 is present:   len += 1"],
    ["longest():   trả về dài", "longest():   return len"],
  ],

  record([ops, args]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = args[0][0], U = Array(n + 2).fill(false), answer = [null], T = []; let len = 0; for (let q = 1; q < ops.length; q++) { if (ops[q] === "upload") { const v = args[q][0], o = len; U[v] = true; while (U[len + 1]) len++; answer.push(null); if (T.length < 16) T.push({ v, o, len, U: n <= 12 ? [...U] : [] }); } else { answer.push(len); if (T.length < 16) T.push({ ask: true, len, U: n <= 12 ? [...U] : [] }); } } const sm = n <= 12, E0 = Array(n + 2).fill(false), last = sm ? [...U] : [], first = answer.find((v) => v !== null);
    push(0, ["Đã có liền mạch tới video nào?", "Which videos are there without a gap?"], [`Video 1 tới ${num(n)} được tải lên <b>theo thứ tự lộn xộn</b>. Hỏi i lớn nhất mà 1, 2, …, i đều đã có.`, `Videos 1 to ${numE(n)} arrive <b>in any order</b>. Find the largest i such that 1, 2, …, i are all there.`], { U: E0, len: 0 });
    push(0, ["Thiếu video 1 thì là 0", "Without video 1 the answer is 0"], [`Ở đây lần hỏi đầu tiên cho <b>${num(first)}</b>.`, `Here the first question gives <b>${numE(first)}</b>.`], { U: last, len });
    push(1, ["Mỗi lần hỏi đếm lại từ 1?", "Count from 1 at every question?"], ["Mỗi câu hỏi có thể mất n bước: tổng cộng <b>O(n²)</b>.", "Each question may take n steps: <b>O(n²)</b> in total."], { U: last, len, bad: true });
    push(2, ["Kết quả không bao giờ giảm", "The answer never goes down"], ["Video đã có thì <b>không mất đi</b>. Nên chỉ cần một con trỏ luôn đi tới.", "A video never <b>disappears</b>. So one pointer that only moves forward will do."], { U: E0, len: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, t.ask ? [`Hỏi: trả lời ${t.len}`, `Ask: the answer is ${t.len}`] : t.len > t.o ? [`Video ${t.v} tới: con trỏ lên ${t.len}`, `Video ${t.v} arrives: pointer to ${t.len}`] : [`Video ${t.v} tới sớm, nằm chờ`, `Video ${t.v} is early and waits`], t.ask ? ["Đã có sẵn, không phải tính gì.", "It is ready; nothing to compute."] : t.len > t.o + 1 ? [`Lấp đúng chỗ trống, chạy một mạch <b>${t.len - t.o}</b> bước.`, `It fills the gap; the pointer runs <b>${t.len - t.o}</b> steps.`] : t.len > t.o ? [t.len === n ? "Đã đủ hết." : `Video ${t.len + 1} chưa có nên dừng.`, t.len === n ? "Everything is there." : `Video ${t.len + 1} is missing, so stop.`] : [`Video <b>${t.o + 1}</b> vẫn chưa có.`, `Video <b>${t.o + 1}</b> is still missing.`], { U: t.U, len: t.len, o: t.ask ? null : t.o, v: t.ask ? null : t.v, ask: !!t.ask, lines: t.ask ? [4] : [1, 2, 3] })); else push(2, ["Đánh dấu rồi đẩy con trỏ", "Mark, then advance the pointer"], ["Mỗi vị trí chỉ bị bước qua một lần.", "Each position is passed only once."], { lines: [1, 2, 3, 4] });
    end([`Cuối cùng có liền mạch tới video <b>${num(len)}</b>.`, `In the end everything up to video <b>${numE(len)}</b> is there.`], ["Con trỏ chỉ đi tới, tổng cộng n bước: trung bình <b>O(1)</b> mỗi lệnh.", "The pointer only moves forward, n steps in all: <b>O(1)</b> per call on average."], ["Đại lượng <b>chỉ tăng</b>? Một con trỏ là đủ, khỏi cần cây.", "A quantity that <b>only grows</b>? One pointer does it, no tree needed."], { U: last, len, lines: [] });
    return { answer, steps, n, sm, out: num(len), outE: numE(len) };
  },

  draw(st, g, { n, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(quá nhiều video để vẽ)", "(too many videos to draw)"]); else { const V = Array.from({ length: n }, (_, i) => String(i + 1)), C = cells("v", V, (_, i) => { const k = i + 1, on = k === st.v ? "!" : ""; return !st.U[k] ? "~" : k <= st.len ? (st.bad ? "red" : "g2") + (st.o != null && k > st.o ? "!" : on) : "g3" + on; }, { max: 40, idx: false }), h = C.c / 2 - 3; if (st.len) g.line("p", C.X(0) - h, y + 3, C.X(st.len - 1) + h, y + 3, { c: st.bad ? "red" : "g2", w: 4 }); y += 12; chips("z", [[`liền mạch tới: ${st.len}`, `no gap up to: ${st.len}`]], () => "g2" + (st.ask ? "!" : ""), { size: 13.5 }); note("lg", ["tím: đang chờ, nét đứt: chưa có", "purple: waiting, dashed: missing"], { size: 12.5 }); }
    if (st.done) ans([out, outE]);
    g.text("floor", 0, y, "");
  },
};
