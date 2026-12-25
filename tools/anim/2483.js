const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 2483, Minimum Penalty for a Shop. Staying open one more hour changes the penalty by exactly one: down if a customer comes, up if nobody does. Follow that running line and close at its first highest point. Viewers play, pause, step or scrub, switch language, change speed and try random strings of Y and N.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["NYYNYYNNY"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["YYNY"] },
    ex1: { name: ["Không có ai đến", "Nobody comes"], input: ["NNNNN"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(2, 11), () => (r(0, 1) ? "Y" : "N")).join("")];
  },
  code: [
    ["lợi = 0,     tốt nhất = 0,     giờ = 0          (so với đóng cửa ngay từ đầu)", "gain = 0,     best = 0,     hour = 0          (compared with never opening)"],
    ["với mỗi giờ i:          (mở thêm giờ này)", "for each hour i:          (stay open for it)"],
    ["    có khách:   lợi += 1", "    a customer comes:   gain += 1"],
    ["    vắng:   lợi −= 1", "    nobody:   gain −= 1"],
    ["    lợi > tốt nhất:   tốt nhất = lợi,     giờ = i + 1", "    gain > best:   best = gain,     hour = i + 1"],
    ["trả về giờ", "return hour"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, G = [0], T = []; let b = 0, answer = 0; for (let i = 0; i < n; i++) { const v = G[i] + (s[i] === "Y" ? 1 : -1); G.push(v); const up = v > b; if (up) { b = v; answer = i + 1; } T.push({ i, v, up, h: answer }); } const tY = [...s].filter((c) => c === "Y").length, pen = (j) => tY - G[j], sm = n <= 13, ly = s.lastIndexOf("Y") + 1;
    push(0, ["Nên đóng cửa lúc nào?", "When should the shop close?"], ["Phạt 1 cho mỗi giờ <b>mở mà vắng</b> và mỗi giờ <b>đóng mà có khách</b>. Tìm giờ sớm nhất có phạt ít nhất.", "One penalty for each hour <b>open but empty</b> and each hour <b>closed with a customer</b>. Find the earliest best hour."], {});
    push(0, [`Đóng cửa từ giờ ${num(answer)}`, `Close at hour ${numE(answer)}`], [`Chỉ bị phạt <b>${num(pen(answer))}</b>.`, `The penalty is just <b>${numE(pen(answer))}</b>.`], { j: answer });
    push(1, ["Mở tới khi hết khách?", "Stay open until the last customer?"], pen(ly) > pen(answer) ? [`Đóng ở giờ ${num(ly)} bị phạt <b>${num(pen(ly))}</b> vì có nhiều giờ vắng.`, `Closing at hour ${numE(ly)} costs <b>${numE(pen(ly))}</b>, with too many empty hours.`] : ["Không phải lúc nào cũng tốt: có thể có nhiều giờ vắng ở giữa. Còn đếm lại cho mỗi giờ thì <b>O(n²)</b>.", "Not always good: there may be many empty hours in between. And recounting for each hour is <b>O(n²)</b>."], { j: ly, bad: pen(ly) > pen(answer) });
    push(2, ["Mở thêm một giờ thì sao?", "What does one more hour change?"], ["Có khách: phạt <b>giảm 1</b>. Vắng: phạt <b>tăng 1</b>. Mọi giờ khác giữ nguyên.", "A customer: penalty <b>down 1</b>. Nobody: penalty <b>up 1</b>. All other hours stay the same."], { u: 0, lines: [0] });
    if (sm) T.forEach((t) => push(2, s[t.i] === "Y" ? [`Giờ ${t.i} có khách: lợi ${t.v}`, `Hour ${t.i}, a customer: gain ${t.v}`] : [`Giờ ${t.i} vắng: lợi ${String(t.v).replace("-", "−")}`, `Hour ${t.i}, nobody: gain ${String(t.v).replace("-", "−")}`], t.up ? [`<b>Cao nhất</b> từ trước tới giờ: đóng ở giờ ${t.h}.`, `<b>Highest</b> so far: close at hour ${t.h}.`] : [`Không cao hơn hẳn, vẫn chọn giờ <b>${t.h}</b>.`, `Not strictly higher, so keep hour <b>${t.h}</b>.`], { u: t.i + 1, h: t.h, cur: t.i, lines: [1, s[t.i] === "Y" ? 2 : 3, 4] })); else push(2, ["Cộng dồn +1 và −1", "Add up +1 and −1"], ["Nhớ nơi cao nhất đầu tiên.", "Remember the first highest point."], { lines: [1, 2, 3, 4] });
    end([`Đóng cửa từ giờ <b>${num(answer)}</b>.`, `Close at hour <b>${numE(answer)}</b>.`], ["Một lượt: <b>O(n)</b>, không cần tính số phạt thật.", "One pass: <b>O(n)</b>, never needing the real penalty."], ["Thay vì tính lại từng phương án, xem <b>phương án kế khác đi bao nhiêu</b>.", "Rather than recompute each option, see <b>how the next one differs</b>."], { u: n, h: answer, j: answer, lines: [5] });
    return { answer, steps, s, n, G: sm ? G : [], sm, out: num(answer), outE: numE(answer) };
  },

  draw(st, g, { s, n, G, sm, out, outE }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(string too long to draw)"]); else { const jj = st.j, C = cells("s", [...s].map((c) => (c === "Y" ? "●" : "")), (_, i) => { const y0 = s[i] === "Y"; if (jj != null) { const pn = i < jj ? !y0 : y0; return pn ? "red" : i < jj ? "g2" : ""; } return (y0 ? "g0" : "") + (st.cur === i ? "!" : ""); }, { max: Math.min(38, (W - 44) / n), size: 15 }); note("k", jj != null ? ["●: có khách, đỏ: giờ bị phạt", "●: a customer, red: penalised hours"] : ["●: giờ có khách, trống: vắng", "●: a customer comes, blank: nobody"], { size: 12.5 }); if (jj != null) { const xd = jj < n ? C.X(jj) - C.c / 2 - 1.5 : C.X(n - 1) + C.c / 2 + 1.5; g.line("dr", xd, C.y - C.h / 2 - 6, xd, C.y + C.h / 2 + 6, { c: st.bad ? "red" : "g1", w: 3.6, layer: 2 }); } if (st.u != null) { const lo = Math.min(...G), hi = Math.max(...G), H = 74, top = y + 16, PY = (v) => top + ((hi - v) / Math.max(1, hi - lo)) * H, PX = (i) => (i < n ? C.X(i) - C.c / 2 : C.X(n - 1) + C.c / 2); g.line("z", PX(0) - 4, PY(0), PX(n) + 4, PY(0), { c: "line", w: 1.4 }); g.text("z0", PX(0) - 12, PY(0), "0", { size: 12, c: "soft" }); for (let i = 1; i <= st.u; i++) g.line("l" + i, PX(i - 1), PY(G[i - 1]), PX(i), PY(G[i]), { c: s[i - 1] === "Y" ? "g2" : "red", w: 2.6 }); for (let i = 0; i <= st.u; i++) { const hh = st.h != null && i === st.h; g.box("d" + i, PX(i), PY(G[i]), hh ? 14 : 7, hh ? 14 : 7, { r: 7, c: hh ? "g1" : "soft", fill: "solid" }); } y = top + H + 16; note("gn", ["đường lợi, chấm cam: cao nhất đầu tiên", "the gain line, orange dot: first highest point"], { size: 12.5 }); } }
    if (st.done) ans([`giờ ${out}`, `hour ${outE}`]);
    g.text("floor", 0, y, "");
  },
};
