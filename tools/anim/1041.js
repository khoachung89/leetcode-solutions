const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1041, Robot Bounded In Circle. Run the commands once. If the robot no longer faces north, each round turns its shift by the same angle, so after four rounds the shifts cancel and it is home again. Viewers play, pause, step or scrub, switch language, change speed and try random short command strings.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["GGRG"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["GGLLGG"] },
    ex1: { name: ["Trôi đi mãi", "Drifts away for ever"], input: ["GRGL"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(1, 8), () => "GGLR"[r(0, 3)]).join("")];
  },
  code: [
    ["vị trí = (0, 0),     hướng = bắc", "position = (0, 0),     direction = north"],
    ["chạy hết chuỗi lệnh một lượt", "run the whole string once"],
    ["về lại (0, 0):     trả về đúng", "back at (0, 0):     return true"],
    ["không còn quay về hướng bắc:     trả về đúng", "no longer facing north:     return true"],
    ["còn lại:     trả về sai", "otherwise:     return false"],
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      es = (x) => (x === 1 ? "" : "s"),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const n = s.length, V = [[0, 1], [1, 0], [0, -1], [-1, 0]], Pt = [[0, 0]], St = [[0, 0, 0]]; let x = 0, z = 0, d = 0; for (let q = 0; q < 4; q++) for (const c of s) { if (c === "G") { x += V[d][0]; z += V[d][1]; } else d = (d + (c === "R" ? 1 : 3)) % 4; Pt.push([x, z]); St.push([x, z, d]); } const [ex, ez, ed] = St[n], home = !ex && !ez, answer = home || ed !== 0, H = [["bắc", "north"], ["đông", "east"], ["nam", "south"], ["tây", "west"]], xs = Pt.map((p) => p[0]), zs = Pt.map((p) => p[1]), bx = [Math.min(...xs), Math.max(...xs), Math.min(...zs), Math.max(...zs)], sm = bx[1] - bx[0] <= 20 && bx[3] - bx[2] <= 20, fr = home ? 1 : ed === 2 ? 2 : 4, rd = ed === 0 ? (home ? 1 : 4) : fr;
    push(0, ["Robot có đi xa mãi không?", "Will the robot wander off for ever?"], [`Nó lặp mãi chuỗi lệnh <b>${n <= 20 ? s : "đã cho"}</b>: G tiến một bước, L và R quay trái, phải 90 độ. Bắt đầu nhìn về hướng bắc.`, `It repeats the commands <b>${n <= 20 ? s : "given"}</b> for ever: G one step ahead, L and R turn left and right by 90 degrees. It starts facing north.`], { k: 0 });
    push(0, answer ? ["Không, nó ở mãi trong một vùng", "No, it stays in a bounded area"] : ["Có, nó trôi đi vô tận", "Yes, it drifts off without end"], [answer ? `Sau ${fr === 1 ? "một lượt" : fr + " lượt"} nó lại về đúng chỗ cũ.` : "Mỗi lượt nó lại xa thêm một đoạn như nhau.", answer ? `After ${fr === 1 ? "one round" : fr + " rounds"} it is back where it began.` : "Every round takes it the same distance further."], { k: n * rd });
    push(1, ["Chạy thử thật nhiều lượt?", "Just run it many times?"], ["Bao nhiêu lượt thì đủ? Không có con số nào chắc chắn nếu <b>không có lý lẽ</b>. Hãy xem một lượt làm được gì.", "How many are enough? No number is safe <b>without an argument</b>. Look at what one round does."], { k: 0 });
    if (sm && n <= 12) [...s].forEach((c, i) => { const [a, b, e] = St[i + 1]; push(2, c === "G" ? [`G: tới (${num(a)}, ${num(b)})`, `G: to (${numE(a)}, ${numE(b)})`] : [`${c}: quay ${c === "L" ? "trái" : "phải"}, nhìn về ${H[e][0]}`, `${c}: turn ${c === "L" ? "left" : "right"}, facing ${H[e][1]}`], c === "G" ? [`Tiến một bước về hướng ${H[e][0]}.`, `One step ${H[e][1]}.`] : ["Vị trí không đổi.", "The position does not change."], { k: i + 1, u: i, lines: i ? [1] : [0, 1] }); }); else push(2, ["Chạy một lượt", "Run one round"], [`${num(n)} lệnh.`, `${numE(n)} command${es(n)}.`], { k: n, lines: [0, 1] });
    push(2, [`Sau một lượt: ở (${num(ex)}, ${num(ez)}), nhìn về ${H[ed][0]}`, `After one round: at (${numE(ex)}, ${numE(ez)}), facing ${H[ed][1]}`], home ? ["Đã <b>về chỗ cũ</b>. Các lượt sau chỉ lặp lại quanh đây.", "It is <b>home again</b>. Later rounds just repeat nearby."] : ed === 0 ? ["Vẫn nhìn <b>về hướng bắc</b> mà đã rời chỗ cũ: lượt nào cũng dời đi <b>đúng đoạn này</b>.", "Still <b>facing north</b> but away from the start: every round adds <b>exactly this shift</b>."] : [`Hướng đã đổi. Lượt sau lặp lại đoạn dời này, nhưng <b>xoay đi ${ed === 2 ? 180 : 90} độ</b>.`, `The direction changed. The next round repeats this shift, <b>turned by ${ed === 2 ? 180 : 90} degrees</b>.`], { k: n, ar: 1, lines: home ? [2] : ed ? [3] : [4] });
    if (!home) for (let q = 2; q <= rd; q++) { const [a, b] = St[n * q], bk = !a && !b; push(2, [`Lượt ${q}: tới (${num(a)}, ${num(b)})`, `Round ${q}: to (${numE(a)}, ${numE(b)})`], bk ? ["<b>Các đoạn dời triệt tiêu nhau</b>: về đúng chỗ xuất phát, rồi lặp lại y hệt.", "<b>The shifts cancel out</b>: back at the start, and then all repeats."] : ed ? ["Cùng một đoạn dời, chỉ xoay thêm một lần nữa.", "The same shift, turned once more."] : ["Xa thêm đúng bằng lượt trước.", "Further by just as much as before."], { k: n * q, ar: q, lines: ed ? [3] : [4] }); }
    end([answer ? "<b>true</b>: robot ở mãi trong một vùng." : "<b>false</b>: robot đi xa vô tận.", answer ? "<b>true</b>: the robot stays bounded." : "<b>false</b>: the robot goes off without end."], ["Chỉ chạy đúng một lượt: <b>O(n)</b>.", "Just one round is run: <b>O(n)</b>."], ["Việc lặp vô hạn? Tìm xem <b>một vòng thay đổi những gì</b>, rồi suy ra tất cả.", "Something repeats for ever? Find <b>what one round changes</b>, and the rest follows."], { k: n * rd, ar: rd });
    return { answer, steps, ch: sm ? [...s] : [], St: sm ? St : [], bx, n, sm, answer };
  },

  draw(st, g, { ch, St, bx, n, sm, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const sizeOf = (list, room, most) => Math.max(11, Math.min(most, room / Math.max(1, ...list.map((v) => String(g.t(v)).length)) * 1.75));
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const cells = (k, list, f = () => "", o = {}) => { const n = list.length, c = Math.min(o.max || 54, (o.w || W - 14) / Math.max(1, n)), X = (i) => (o.x || W / 2) + (i - (n - 1) / 2) * c, h = o.h || 38, at = y + h / 2 + 2, size = sizeOf(list, c - 7, o.size || 18); list.forEach((v, i) => { g.box(k + i, X(i), at, c - (c > 24 ? 5 : 3), h, { t: v, size, bold: true, r: Math.min(7, c / 4), ...look(f(v, i)) }); if (o.idx !== false) g.text(k + "i" + i, X(i), at + h / 2 + 11, i + (o.base || 0), { size: 12.5 }); }); y += h + (o.idx === false ? 10 : 28); return { X, c, y: at, h }; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!sm) note("bb", ["(đường đi quá dài để vẽ)", "(path too long to draw)"]); else { if (n <= 16) cells("ch", ch, (c, i) => (st.u === i ? "g1!" : st.k > i ? "g1" : ""), { idx: false, max: 34, h: 30, size: 15 }); const w = bx[1] - bx[0], h = bx[3] - bx[2], u = Math.min(38, (W - 70) / Math.max(1, w), 170 / Math.max(1, h)), X = (a) => W / 2 + (a - (bx[0] + bx[1]) / 2) * u, y0 = y + 24, Y = (b) => y0 + (bx[3] - b) * u, C = ["g0", "g1", "g3", "g4"]; if (u >= 14) for (let a = bx[0]; a <= bx[1]; a++) for (let b = bx[2]; b <= bx[3]; b++) g.box("d" + a + "." + b, X(a), Y(b), 5, 5, { r: 2.5, c: "line", fill: "solid", layer: 0 }); for (let i = 0; i < st.k; i++) { const p = St[i], q = St[i + 1]; if (p[0] !== q[0] || p[1] !== q[1]) g.line("p" + i, X(p[0]), Y(p[1]), X(q[0]), Y(q[1]), { c: C[Math.floor(i / n) % 4], w: 4 }); } if (st.ar) for (let q = 1; q <= st.ar; q++) { const p = St[(q - 1) * n], e = St[q * n]; if (p[0] !== e[0] || p[1] !== e[1]) g.line("a" + q, X(p[0]), Y(p[1]), X(e[0]), Y(e[1]), { c: C[q - 1], w: 2, dash: true, bend: 0, layer: 0 }); } const c = St[st.k]; if (Math.hypot(c[0], c[1]) * u > 23) g.box("o", X(0), Y(0), 15, 15, { r: 7.5, c: "g2", fill: "solid" }); g.box("rb", X(c[0]), Y(c[1]), 28, 28, { t: "↑→↓←"[c[2]], size: 18, bold: true, r: 14, c: "g1", fill: "tint", on: true, layer: 2 }); y = Y(bx[2]) + 24; note("lg", [st.k > n ? "mỗi màu là một lượt" : "chấm xanh: chỗ xuất phát", st.k > n ? "each colour is one round" : "green dot: the start"], { size: 12.5, c: "soft" }); }
    if (st.done) ans([String(answer), String(answer)]);
    g.text("floor", 0, y, "");
  },
};
