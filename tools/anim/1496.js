const PROBLEM = {
  search: "A step-by-step animation, in Vietnamese and English, of LeetCode 1496, Path Crossing. The path crosses itself as soon as it reaches a point it has stood on before. A set answers that in one step. Viewers play, pause, step or scrub, switch language, change speed and try random paths of 4 to 9 moves.",
  samples: {
    main: { name: ["Ví dụ chính", "Main example"], input: ["NEENWS"] },
    leet: { name: ["Ví dụ LeetCode", "LeetCode example"], input: ["NES"] },
    ex1: { name: ["Quay về gốc", "Back to the origin"], input: ["NESWW"] },
  },
  random() {
    const r = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
    const arr = (n, f) => Array.from({ length: n }, (_, i) => f(i));
    return [arr(r(4, 9), (i) => "NNEEWS"[r(0, 5)]).join("")];
  },
  code: [
    "x = y = 0; seen = {(0, 0)}",
    "for c in path:",
    "    dx, dy = moves[c]",
    "    x, y = x + dx, y + dy",
    "    if (x, y) in seen: return True",
    "    seen.add((x, y))",
    "return False",
  ],

  record([s]) {
    const steps = [],
      num = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, "."),
      numE = (x) => String(x).replace("-", "−").replace(/\B(?=(\d{3})+(?!\d))/g, ","),
      push = (part, title, text, extra = {}) => { if (part !== 2 || steps.length < 60) steps.push({ part, title, text: text.map((s) => s.replace(/<(?!\/?b>)/g, "&lt;")), ...extra }); },
      end = (result, cost, tip, extra = {}) => { push(3, ["Đáp án", "Answer"], result, { done: true, ...extra }); push(3, ["Chi phí", "Cost"], cost, { done: true, ...extra }); push(3, ["Điều nên nhớ", "What to remember"], tip, { done: true, ...extra }); };
    const D = { N: [0, 1], S: [0, -1], E: [1, 0], W: [-1, 0] }, P = [[0, 0]], seen = new Set(["0,0"]); let hit = -1; for (let i = 0; i < s.length; i++) { const [a, b] = P[i], [c, d] = D[s[i]], q = [a + c, b + d]; P.push(q); if (seen.has(q + "")) { hit = i + 1; break; } seen.add(q + ""); }
    const answer = hit > 0, n = s.length, toy = n <= 12; { const Q = [[0, 0]]; for (const c of s) { const [a, b] = Q[Q.length - 1]; Q.push([a + D[c][0], b + D[c][1]]); } if (Q.length < 2000 && Q.some((p, i) => Q.slice(0, i).some((q) => q[0] === p[0] && q[1] === p[1])) !== answer) throw new Error("differs from comparing all points"); }
    const T = (p) => `(${p.join(", ")})`.replace(/-/g, "−"), last = P[P.length - 1], home = answer && !last[0] && !last[1], first = answer ? P.findIndex((p) => p + "" === last + "") : -1, way = { N: ["lên trên", "up"], S: ["xuống dưới", "down"], E: ["sang phải", "right"], W: ["sang trái", "left"] };
    push(0, ["Đường đi có tự cắt không?", "Does the path cross itself?"], ["Mỗi chữ là một bước: <b>N</b> lên, <b>S</b> xuống, <b>E</b> phải, <b>W</b> trái. Có lúc nào đứng lại vào một điểm cũ không?", "Each letter is one step: <b>N</b> up, <b>S</b> down, <b>E</b> right, <b>W</b> left. Does it ever stand on an old point again?"], { k: 0 });
    push(0, answer ? [`Có, tại ${T(last)}`, `Yes, at ${T(last)}`] : ["Không", "No"], answer ? [`Bước thứ ${num(hit)} quay lại một điểm đã đứng.`, `Step ${numE(hit)} returns to a point already visited.`] : ["Mọi điểm trên đường đều khác nhau.", "All points on the path are different."], { k: P.length - 1, hit: answer });
    push(1, home ? ["So với mọi điểm đã đi?", "Compare with every earlier point?"] : ["Chỉ xem có về gốc không?", "Only check for a return to the origin?"], home ? ["Với 10.000 bước là gần <b>50 triệu</b> lần so. Quá phí.", "For 10,000 steps that is nearly <b>50 million</b> comparisons. Too much."] : answer ? [`Đường này <b>không hề về (0, 0)</b>, nhưng vẫn tự cắt tại ${T(last)}. Phải nhớ <b>mọi</b> điểm.`, `This path <b>never returns to (0, 0)</b>, yet it crosses at ${T(last)}. <b>Every</b> point must be remembered.`] : ["Ở đây không sao, nhưng đường có thể cắt ở điểm khác gốc. Phải nhớ <b>mọi</b> điểm.", "It does no harm here, but a path can cross elsewhere. <b>Every</b> point must be remembered."], answer && !home ? { k: P.length - 1, home: true } : { k: 0 });
    push(1, ["Cất mọi điểm đã đứng vào một tập", "Keep all visited points in a set"], ["Mỗi bước chỉ hỏi: điểm này <b>đã có trong tập chưa</b>? Nhớ bỏ sẵn điểm gốc vào.", "At each step ask: is this point <b>already in the set</b>? Put the origin in first."], { k: 0 });
    if (toy) { push(2, ["Tập ban đầu chỉ có gốc", "The set starts with the origin"], ["Đứng ở (0, 0).", "Standing at (0, 0)."], { k: 0, set: 1, lines: [0] });
      for (let i = 1; i < P.length; i++) { const w = way[s[i - 1]], h = i === hit; push(2, h ? [`${s[i - 1]}: tới ${T(P[i])}, đã có trong tập`, `${s[i - 1]}: reach ${T(P[i])}, already in the set`] : [`${s[i - 1]}: tới ${T(P[i])}, điểm mới`, `${s[i - 1]}: reach ${T(P[i])}, a new point`], h ? ["Đường đi <b>tự cắt</b>. Dừng luôn.", "The path <b>crosses itself</b>. Stop."] : [`Đi ${w[0]} một ô rồi thêm điểm này vào tập.`, `Go ${w[1]} one cell and add the point.`], { k: i, hit: h, set: h ? i : i + 1, lines: h ? [1, 2, 3, 4] : [1, 2, 3, 4, 5] }); }
      if (!answer) push(2, ["Hết đường, không điểm nào trùng", "The path ends with no repeat"], ["Trả về sai.", "Return false."], { k: P.length - 1, set: P.length, lines: [6] }); }
    else push(2, ["Đi từng bước, hỏi tập", "Walk and ask the set"], [`${num(n)} bước.`, `${numE(n)} steps.`], { lines: [1, 2, 3, 4, 5] });
    end(answer ? ["<b>Đúng</b>, có tự cắt.", "<b>True</b>, it crosses."] : ["<b>Sai</b>, không tự cắt.", "<b>False</b>, it does not."], ["Mỗi bước tra tập một lần: <b>O(n)</b> thời gian và bộ nhớ.", "One set lookup per step: <b>O(n)</b> time and memory."], ["“Đã từng tới đây chưa?” là việc của <b>tập băm</b>. Trong JavaScript phải đổi điểm thành chuỗi mới tra được.", "“Have I been here before?” is a job for a <b>hash set</b>. In JavaScript the point must become a string first."], { k: P.length - 1, hit: answer });
    return { answer, steps, s, P, toy, first };
  },

  draw(st, g, { s, P, toy, first, answer }) {
    const { W } = g;
    let y = 0;
    const look = (s) => { const c = (s || "").replace(/[^a-z0-9]/g, "") || "line", has = (x) => (s || "").includes(x), solid = has("#"); return { c, ink: solid ? undefined : "ink", fill: solid ? "solid" : c === "line" ? "pane" : "tint", on: has("!"), dim: has("-"), dash: has("~") }; };
    const note = (k, words, o = {}) => { const size = o.size || 14, most = (o.w || W - 10) / size / .53, lines = [""]; for (const w of String(g.t(words)).split(" ")) if ((lines.at(-1) + w).length + 1 > most) lines.push(w); else lines[lines.length - 1] += (lines.at(-1) && " ") + w; lines.forEach((s, j) => g.text(k + "." + j, o.x || W / 2, y + size * .7 + j * size * 1.35, s, { size, c: o.c, bold: o.bold })); y += lines.length * size * 1.35 + 5; };
    const ans = (words) => { const len = String(g.t(words)).length; g.box("ans", W / 2, y + 18, Math.min(W - 8, len * 9.2 + 30), 32, { t: words, size: Math.min(16, (W - 20) / len * 1.75), bold: true, r: 8, c: "g2", fill: "solid" }); y += 40; };
    if (!toy) note("b", ["(đường dài, không vẽ)", "(path too long to draw)"]); else {
      const c0 = Math.min(34, (W - 10) / s.length); [...s].forEach((ch, i) => g.box("m" + i, W / 2 + (i - (s.length - 1) / 2) * c0, y + 16, c0 - 5, 28, { t: ch, size: Math.min(16, c0 * .5), bold: true, r: 5, ...look(i === st.k - 1 && !st.done ? "g1#" : i < st.k ? "g0" : "line") })); y += 44;
      const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), H = 168, u = Math.min(52, (W - 60) / Math.max(1, x1 - x0), (H - 36) / Math.max(1, y1 - y0)), mx = W / 2 - ((x0 + x1) / 2) * u, my = y + H / 2 + ((y0 + y1) / 2) * u, X = (p) => mx + p[0] * u, Y = (p) => my - p[1] * u, rr = Math.min(9, u * .24);
      for (let a = x0; a <= x1; a++) for (let b = y0; b <= y1; b++) g.box("g" + a + "," + b, X([a, b]), Y([a, b]), 4, 4, { r: 2, layer: 0, ...look("line") });
      for (let i = 1; i <= st.k; i++) { const a = P[i - 1], b = P[i], dx = Math.sign(X(b) - X(a)), dy = Math.sign(Y(b) - Y(a)); g.line("l" + i, X(a) + dx * rr, Y(a) + dy * rr, X(b) - dx * (rr + 2), Y(b) - dy * (rr + 2), { c: i === st.k && !st.done ? "g1" : "g0", w: 2.6, arrow: true }); }
      for (let i = 0; i <= st.k; i++) { if (i && i === st.k && answer && i === P.length - 1) continue; const at = i === st.k || (st.k === P.length - 1 && i === first); g.box("p" + i, X(P[i]), Y(P[i]), rr * 2, rr * 2, { r: rr, ...look(at && st.k === P.length - 1 && answer ? "red#" : i && i === st.k && !st.done ? "g1#" : i ? "g2" : "g3#") }); }
      y += H + 4; note("k", ["tím: điểm gốc", "purple: the origin"], { size: 13 });
    }
    if (st.done) ans(String(answer));
    g.text("floor", 0, y, "");
  },
};
