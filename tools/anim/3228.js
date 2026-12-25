const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 3228, Maximum Number of Operations to Move Ones to the End. A move carries a one across exactly one block of zeros. Handle the blocks from the left and every one seen so far can cross each of them on its own, so add up the ones before each block. Viewers play, pause, step or scrub, switch language, change speed and try random short binary words.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["1101001010"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["1001101"] },
    ex1: { name: ["Không có thao tác nào", "No move at all"], input: ["00111"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(5, 11), () => r(0, 1)).join("")];
  },
  code: [
    ["đếm = 0,     tổng = 0", "ones = 0,     total = 0"],
    ["đi từ trái sang phải:", "go from left to right:"],
    ["    gặp chữ 1:   đếm += 1", "    a 1:   ones += 1"],
    ["    gặp chữ 0 ngay sau chữ 1   (đầu một khối 0):", "    a 0 right after a 1   (a block of zeros starts):"],
    ["        tổng += đếm", "        total += ones"],
    ["trả về tổng", "return total"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, sm = n <= 12, T = []; let answer = 0, c = 0, a = [...s]; for (let i = 0; i < n; i++) { if (s[i] === "1") c++; else if (i && s[i - 1] === "1") { answer += c; let q = i; while (q < n && s[q] === "0") q++; if (sm) { const b = [...a]; for (let j = 0; j < i; j++) b[j] = j < i - c ? "0" : "1"; const F = Array.from({ length: c }, (_, j) => i - c + j), h = [...b]; for (const f of F) h[f] = "0"; for (let j = 0; j < c; j++) h[q - c + j] = "1"; T.push({ w: b, p: i, q, F, c, tot: answer }); a = h; } } }
    push(0, ["Trượt chữ 1 qua các chữ 0", "Slide ones across the zeros"], ["Chọn một chữ 1 đứng ngay trước chữ 0, trượt nó tới khi <b>chạm chữ 1 khác</b> hoặc hết chuỗi.", "Pick a 1 right before a 0 and slide it until it <b>hits another 1</b> or the end."], {});
    push(0, [`Nhiều nhất ${num(answer)} thao tác`, `At most ${numE(answer)} move${es(answer)}`], answer ? ["Muốn được nhiều, hãy cho các chữ 1 <b>đi từng chặng ngắn</b>.", "For many moves, make the ones <b>travel in short hops</b>."] : ["Không có chữ 1 nào đứng trước chữ 0.", "No 1 stands before a 0."], {});
    push(1, ["Mô phỏng từng thao tác?", "Play out every move?"], ["Có thể tới hơn <b>hai tỉ</b> thao tác, lại phải chọn đúng thứ tự.", "There can be over <b>two billion</b> moves, and the order matters too."], {});
    push(2, ["Một thao tác vượt đúng một khối 0", "One move crosses exactly one block"], ["Mỗi chữ 1 vượt mỗi khối 0 bên phải nó <b>nhiều nhất một lần</b>. Đó là giới hạn trên.", "Each 1 crosses each block to its right <b>at most once</b>. That is the upper limit."], { bl: true, tot: 0, lines: [0] });
    T.forEach((t, k) => push(2, [`Khối 0 thứ ${k + 1}: ${num(t.c)} chữ 1 nhảy qua`, `Block ${k + 1}: ${numE(t.c)} one${es(t.c)} hop${t.c === 1 ? "s" : ""} over`], [t.c > 1 ? `Chữ 1 gần nhất nhảy trước, rồi tới chữ kế. Thêm <b>${num(t.c)}</b> thao tác.` : "Chữ 1 nhảy qua trong <b>1</b> thao tác.", t.c > 1 ? `The nearest one jumps first, then the next. That adds <b>${numE(t.c)}</b> moves.` : "It crosses in <b>1</b> move."], { ...t, lines: [1, 2, 3, 4] })); if (!sm) push(2, ["Cộng số chữ 1 trước mỗi khối 0", "Add the ones before each block"], ["Chỉ một lượt duyệt.", "A single pass."], { lines: [1, 2, 3, 4] });
    end([answer ? `Tổng cộng <b>${num(answer)}</b> thao tác.` : "Không làm được thao tác nào.", answer ? `<b>${numE(answer)}</b> move${es(answer)} in total.` : "No move is possible."], ["Duyệt chuỗi một lần: <b>O(n)</b>.", "One pass over the word: <b>O(n)</b>."], ["Đừng mô phỏng. Hãy đếm <b>ai vượt qua ai</b>, mỗi cặp một lần.", "Do not simulate. Count <b>who crosses what</b>, once per pair."], { w: sm ? a : undefined, lines: [5] });
    return { answer, steps, s, n, sm };
  },

  draw(st, g, { s, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const chips = (k, list, f = () => "", o = {}) => { const h = o.h || 30, size = o.size || 15, wide = list.map((v) => Math.min(W - 6, Math.max(o.min || 30, String(g.t(v)).length * size * .57 + 16))), rows = [[]]; let x = 0; list.forEach((v, i) => { if (x && x + wide[i] > (o.w || W - 6)) { rows.push([]); x = 0; } rows.at(-1).push(i); x += wide[i] + 6; }); for (const r of rows) { let a = (o.x || W / 2) - r.reduce((s, i) => s + wide[i] + 6, -6) / 2; for (const i of r) { g.box(k + i, a + wide[i] / 2, y + h / 2 + 2, wide[i], h, { t: list[i], size: Math.min(size, sizeOf([list[i]], wide[i] - 8, size)), bold: true, r: 8, ...look(f(list[i], i)) }); a += wide[i] + 6; } y += h + 6; } y += 4; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("b", ["(chuỗi quá dài để vẽ)", "(word too long to draw)"]); else { let mx = 0, k = 0; for (const c of s) { k = c === "0" ? k + 1 : 0; mx = Math.max(mx, k); } y += 26 + 7 * mx; const w = st.w || [...s], F = st.F || [], blk = (i) => s[i] === "0" && s.slice(0, i).includes("1"), X = cells("s", w, (c, i) => (st.F ? (F.includes(i) ? "g0!" : i >= st.p && i < st.q ? "g1!" : i < st.p ? "-" : c === "1" ? "g0" : "") : c === "1" ? (st.done ? "g2" : "g0") : st.bl && blk(i) ? "g1" : ""), { max: 40, h: 34 }); F.forEach((f, j) => g.line("a" + j, X.X(f), X.y - 19, X.X(st.q - F.length + j), X.y - 19, { c: "g1", w: 2.4, arrow: true, bend: 14 + 7 * (st.q - st.p), layer: 2 })); if (st.tot != null) chips("t", [...(st.c ? [[`+ ${st.c}`, `+ ${st.c}`]] : []), [`tổng: ${st.tot}`, `total: ${st.tot}`]], (_, i, z) => (st.c && !i ? "g1!" : "g4")); }
    if (st.done) ans([`${answer} thao tác`, `${answer} move${answer === 1 ? "" : "s"}`]);
    g.text("floor", 0, y, "");
  },
};
